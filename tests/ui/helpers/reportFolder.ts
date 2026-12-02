import * as fs from 'fs';
import * as path from 'path';

export function createReportFolder(): string {
  const now = new Date();

  // Get month name
  const month = now.toLocaleString('en-US', { month: 'long' });

  // Get date
  const date = now.getDate();

  // Get time in HH_MM format
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const time = `${hours}_${minutes}`;

  // Create folder name: Month_Date_Time
  const folderName = `${month}_${date}_${time}`;
  const folderPath = path.join(process.cwd(), 'screenshots', folderName);

  // Create the folder (including parent 'screenshots' folder if it doesn't exist)
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  return folderPath;
}
