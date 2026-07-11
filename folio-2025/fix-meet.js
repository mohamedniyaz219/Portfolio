import sharp from 'sharp';
import path from 'path';

const dir = './static/lab/images';
const file = 'meet.jpg';
const filepath = path.join(dir, file);
const outPath = path.join(dir, 'meet.png');
const outMiniPath = path.join(dir, 'meet-mini.png');

async function process() {
  await sharp(filepath)
    .resize(960, 540, { fit: 'cover' })
    .ensureAlpha()
    .toFormat('png')
    .toFile(outPath);
    
  await sharp(filepath)
    .resize(240, 136, { fit: 'cover' })
    .ensureAlpha()
    .toFormat('png')
    .toFile(outMiniPath);
    
  console.log('Created meet.png and meet-mini.png with alpha');
}

process();
