import * as fs from 'fs';
import * as path from 'path';


export function createReportsFolder(): string {
  const now = new Date();

  // const month = now.toLocaleString('en-US', { month: 'long' });
  const month = now.getMonth() + 1;
  const date = now.getDate();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const time = `${hours}_${minutes}`;

  const folderName = `${month}_${date}_${time}`;
  const folderPath = path.join(process.cwd(), 'test-results', folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  return folderPath;
}

async function globalSetup() {
  const reportsFolder = createReportsFolder();
  process.env.REPORT_FOLDER = reportsFolder;
  console.log(`Screenshots will be saved to: ${reportsFolder}`);
}

export default globalSetup;
