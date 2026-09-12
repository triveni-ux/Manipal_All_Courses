import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = 'https://drive.google.com/uc?export=view&id=1lcuXB6Qfak64gPNJsID84IwuW2PGXeB6';
const dest = path.resolve(__dirname, '../public/images/abd-desktop-mba.jpg');
const destAssets = path.resolve(__dirname, '../src/assets/abd-desktop-mba.jpg');

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 303) {
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      } else if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
        file.on('error', (err) => {
          fs.unlink(dest, () => reject(err));
        });
      } else {
        reject(new Error(`Failed to download: ${res.statusCode}`));
      }
    }).on('error', reject);
  });
}

async function run() {
  console.log('Downloading assets...');
  
  const publicDir = path.dirname(dest);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const assetsDir = path.dirname(destAssets);
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  try {
    if (fs.existsSync(destAssets) && fs.statSync(destAssets).size > 1000) {
      console.log('Assets already exist locally, skipping download.');
      if (!fs.existsSync(dest) || fs.statSync(dest).size <= 1000) {
        fs.copyFileSync(destAssets, dest);
      }
      return;
    }
    await downloadFile(url, destAssets);
    // Copy to public as well just in case
    fs.copyFileSync(destAssets, dest);
    console.log('Successfully downloaded assets.');
  } catch (err) {
    console.error('Error downloading assets:', err);
    process.exit(1);
  }
}

run();
