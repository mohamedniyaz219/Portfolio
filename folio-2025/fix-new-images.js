import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const dir = './static/lab/images';
const basenames = [
  'ec3', 'ec2025_2', 'ec2025', 'hackathon', 'ifelse', 
  'iitpals', 'iitpals2', 'team2', 'techevo', 'techevo2'
];

async function processFiles() {
  for (const basename of basenames) {
    const jpgPath = path.join(dir, `${basename}.jpg`);
    const pngPath = path.join(dir, `${basename}.png`);
    const miniPngPath = path.join(dir, `${basename}-mini.png`);
    
    // Check if jpg exists
    if (!fs.existsSync(jpgPath)) {
        console.log(`Skipping ${basename}, jpg not found`);
        continue;
    }
    
    console.log(`Processing ${basename}...`);
    
    // 1. Generate main 960x540 png
    await sharp(jpgPath)
      .resize(960, 540, { fit: 'cover' })
      .ensureAlpha()
      .toFormat('png')
      .toFile(pngPath);
      
    // 2. Generate mini 240x136 png
    await sharp(jpgPath)
      .resize(240, 136, { fit: 'cover' })
      .ensureAlpha()
      .toFormat('png')
      .toFile(miniPngPath);
      
    console.log(`Generated ${basename}.png and ${basename}-mini.png`);
  }
}

processFiles().then(() => console.log('Done'));
