import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = './static/lab/images';
// Just fix infinite-world for now, or all pngs.
const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

async function processFiles() {
  for (const file of files) {
    const filepath = path.join(dir, file);
    const tempPath = path.join(dir, 'temp_' + file);
    
    if (file.includes('mini')) {
      await sharp(filepath).resize(240, 136, { fit: 'cover' }).ensureAlpha().toFormat('png').toFile(tempPath);
    } else {
      await sharp(filepath).resize(960, 540, { fit: 'cover' }).ensureAlpha().toFormat('png').toFile(tempPath);
    }
    
    fs.renameSync(tempPath, filepath);
    console.log('Fixed', file);
  }
}

processFiles();
