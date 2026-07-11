import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = './static/projects/images';
// Look for any image that starts with "st" and ends with ".png"
const files = fs.readdirSync(dir).filter(f => f.startsWith('port') && f.endsWith('.png'));

for (const file of files) {
  const filepath = path.join(dir, file);
  const tempPath = path.join(dir, 'temp_' + file);
  
  // Resize to 960x540 (16:9 ratio) and save as proper PNG
  await sharp(filepath)
    .resize(960, 540, { fit: 'cover' })
    .toFormat('png')
    .toFile(tempPath);
    
  fs.renameSync(tempPath, filepath);
  console.log('Fixed', file);
}
