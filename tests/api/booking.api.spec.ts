import { expect, test } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';

type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
};

type CreatedBooking = {
  bookingid: number;
  booking: Booking;
};

const credentials = {
  username: process.env.RESTFUL_BOOKER_USERNAME ?? 'admin',
  password: process.env.RESTFUL_BOOKER_PASSWORD ?? 'password123'
};

function makeBooking(label: string): Booking {
  return {
    firstname: `Api-${label}`,
    lastname: 'Test',
    totalprice: 250,
    depositpaid: true,
    bookingdates: {
      checkin: '2030-05-10',
      checkout: '2030-05-14'
    },
    additionalneeds: 'Breakfast'
  };
}

async function getAuthToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', { data: credentials });
  expect(response.status(), 'auth should succeed').toBe(200);

  const body: unknown = await response.json();
  expect(body).toMatchObject({ token: expect.any(String) });
  const token = (body as { token: string }).token;
  expect(token.length).toBeGreaterThan(0);
  return token;
}

async function deleteCreatedBooking(
  request: APIRequestContext,
  bookingId: number
): Promise<void> {
  try {
    const token = await getAuthToken(request);
    await request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` }
    });
  } catch {
    // Cleanup is best effort so it does not replace the original test failure.
  }
}

async function expectClientError(responseStatus: number): Promise<void> {
  expect(responseStatus, 'malformed input should return a 4xx response').toBeGreaterThanOrEqual(400);
  expect(responseStatus, 'malformed input should return a 4xx response').toBeLessThan(500);
}

test.describe('Restful Booker booking lifecycle', () => {
  test('authorizes, creates, reads, replaces with PUT, patches, deletes, and verifies deletion', async ({ request }) => {
    const token = await getAuthToken(request);
    const uniqueLabel = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const originalBooking = makeBooking(uniqueLabel);

    const createResponse = await request.post('/booking', { data: originalBooking });
    expect(createResponse.status(), 'booking should be created').toBe(200);

    const created: CreatedBooking = await createResponse.json();
    expect(created.bookingid).toEqual(expect.any(Number));
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking).toEqual(originalBooking);

    let deleted = false;
    try {
      const getCreatedResponse = await request.get(`/booking/${created.bookingid}`);
      expect(getCreatedResponse.status()).toBe(200);
      expect(await getCreatedResponse.json()).toEqual(originalBooking);

      const replacementBooking: Booking = {
        ...makeBooking(`${uniqueLabel}-put`),
        firstname: `Put-${uniqueLabel}`,
        lastname: 'Replaced',
        totalprice: 400,
        depositpaid: false,
        bookingdates: {
          checkin: '2030-06-01',
          checkout: '2030-06-07'
        },
        additionalneeds: 'Late checkout'
      };
      const putResponse = await request.put(`/booking/${created.bookingid}`, {
        headers: {
          Cookie: `token=${token}`,
          Accept: 'application/json'
        },
        data: replacementBooking
      });
      expect(putResponse.status()).toBe(200);
      expect(await putResponse.json()).toEqual(replacementBooking);

      const getAfterPutResponse = await request.get(`/booking/${created.bookingid}`);
      expect(getAfterPutResponse.status()).toBe(200);
      expect(await getAfterPutResponse.json()).toEqual(replacementBooking);

      const patch = { firstname: `Patch-${uniqueLabel}` };
      const patchResponse = await request.patch(`/booking/${created.bookingid}`, {
        headers: {
          Cookie: `token=${token}`,
          Accept: 'application/json'
        },
        data: patch
      });
      expect(patchResponse.status()).toBe(200);
      expect(await patchResponse.json()).toEqual({ ...replacementBooking, ...patch });

      const getAfterPatchResponse = await request.get(`/booking/${created.bookingid}`);
      expect(getAfterPatchResponse.status()).toBe(200);
      expect(await getAfterPatchResponse.json()).toEqual({ ...replacementBooking, ...patch });

      const deleteResponse = await request.delete(`/booking/${created.bookingid}`, {
        headers: { Cookie: `token=${token}` }
      });
      expect(deleteResponse.status(), 'delete should succeed').toBe(201);
      deleted = true;

      const getDeletedResponse = await request.get(`/booking/${created.bookingid}`);
      expect(getDeletedResponse.status(), 'deleted booking should not be found').toBe(404);
    } finally {
      if (!deleted) {
        await deleteCreatedBooking(request, created.bookingid);
      }
    }
  });
});

test.describe('Restful Booker rejects invalid booking payloads', () => {
  const validBooking = makeBooking('invalid-payload');
  const invalidPayloads: Array<{ name: string; payload: unknown }> = [
    {
      name: 'missing required lastname',
      payload: (({ lastname: _lastname, ...booking }) => booking)(validBooking)
    },
    {
      name: 'bookingdates has the wrong shape',
      payload: { ...validBooking, bookingdates: '2030-05-10/2030-05-14' }
    },
    {
      name: 'missing required checkout date',
      payload: {
        ...validBooking,
        bookingdates: { checkin: validBooking.bookingdates.checkin }
      }
    },
    {
      name: 'totalprice is a numeric-looking string',
      payload: { ...validBooking, totalprice: '250' }
    },
    {
      name: 'firstname is a number instead of a string',
      payload: { ...validBooking, firstname: 123 }
    },
    {
      name: 'depositpaid is a string instead of a boolean',
      payload: { ...validBooking, depositpaid: 'true' }
    }
  ];

  for (const { name, payload } of invalidPayloads) {
    test(`returns 4xx for ${name}`, async ({ request }) => {
      const response = await request.post('/booking', { data: payload });
      let createdBookingId: number | undefined;

      try {
        if (response.status() < 400) {
          const body: unknown = await response.json().catch(() => undefined);
          if (
            body &&
            typeof body === 'object' &&
            'bookingid' in body &&
            typeof body.bookingid === 'number'
          ) {
            createdBookingId = body.bookingid;
          }
        }
        await expectClientError(response.status());
      } finally {
        if (createdBookingId !== undefined) {
          await deleteCreatedBooking(request, createdBookingId);
        }
      }
    });
  }

  test('returns 4xx when checkout is earlier than checkin', async ({ request }) => {
    const reversedDatesBooking: Booking = {
      ...makeBooking('reversed-dates'),
      bookingdates: {
        checkin: '2030-05-14',
        checkout: '2030-05-10'
      }
    };
    const response = await request.post('/booking', { data: reversedDatesBooking });
    let createdBookingId: number | undefined;

    try {
      if (response.status() < 400) {
        const body: unknown = await response.json().catch(() => undefined);
        if (
          body &&
          typeof body === 'object' &&
          'bookingid' in body &&
          typeof body.bookingid === 'number'
        ) {
          createdBookingId = body.bookingid;
        }
      }
      await expectClientError(response.status());
    } finally {
      if (createdBookingId !== undefined) {
        await deleteCreatedBooking(request, createdBookingId);
      }
    }
  });
});
