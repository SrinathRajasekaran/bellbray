const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputImg = 'C:/Users/Srinath Rajasekaran/.gemini/antigravity/brain/9c6482f0-0662-4b71-9118-a7529769bdbd/.user_uploaded/media_1793733406550_ddfb8667.jpg';
const publicDir = path.resolve(__dirname, 'public');
const brandDir = path.resolve(publicDir, 'brand');

async function processFavicon() {
  console.log('Reading image:', inputImg);
  const { data, info } = await sharp(inputImg).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // 1. Find exact bounds of the yellow LB monogram
  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // Yellow pixels: high red & green, low blue
      if (b < 185 && r > 180 && g > 130) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  console.log(`Cropping LB mark: x=${minX}, y=${minY}, w=${cropW}, h=${cropH}`);

  // 2. Create high-precision transparent RGBA buffer of the cropped mark
  const croppedRgba = Buffer.alloc(cropW * cropH * 4);

  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcIdx = ((y + minY) * width + (x + minX)) * channels;
      const dstIdx = (y * cropW + x) * 4;

      const r = data[srcIdx];
      const g = data[srcIdx + 1];
      const b = data[srcIdx + 2];

      // Anti-aliased transparency calculation based on blue channel
      // In yellow (#FFC603): B ~ 3-10, R ~ 255, G ~ 198
      // In white background: B ~ 250-255, R ~ 250-255, G ~ 250-255
      let alpha = 0;
      if (b < 240) {
        alpha = Math.max(0, Math.min(255, Math.round(((245 - b) / 240) * 255)));
      }

      if (alpha > 0) {
        // Retain pure brand golden-yellow without white fringe
        croppedRgba[dstIdx] = 255;     // R
        croppedRgba[dstIdx + 1] = 198; // G
        croppedRgba[dstIdx + 2] = 3;   // B
        croppedRgba[dstIdx + 3] = alpha; // A
      } else {
        croppedRgba[dstIdx] = 0;
        croppedRgba[dstIdx + 1] = 0;
        croppedRgba[dstIdx + 2] = 0;
        croppedRgba[dstIdx + 3] = 0;
      }
    }
  }

  // 3. Save tight cropped mark
  const tightBuffer = await sharp(croppedRgba, {
    raw: { width: cropW, height: cropH, channels: 4 }
  }).png().toBuffer();

  fs.writeFileSync(path.join(brandDir, 'bellbray-icon-tight.png'), tightBuffer);

  // 4. Center inside a square canvas with balanced 8% margin for ideal favicon rendering
  const squareDim = Math.round(cropW / 0.86); // ~794px square
  const leftOffset = Math.round((squareDim - cropW) / 2);
  const topOffset = Math.round((squareDim - cropH) / 2);

  const transparentSquare = await sharp({
    create: {
      width: squareDim,
      height: squareDim,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
  .composite([{
    input: tightBuffer,
    top: topOffset,
    left: leftOffset
  }])
  .png()
  .toBuffer();

  // 5. Generate all production favicon sizes
  // 512x512 Master Icon
  await sharp(transparentSquare)
    .resize(512, 512)
    .png()
    .toFile(path.join(brandDir, 'bellbray-icon.png'));

  // 192x192 Android / PWA
  await sharp(transparentSquare)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'android-chrome-192x192.png'));

  // 512x512 Android / PWA
  await sharp(transparentSquare)
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'android-chrome-512x512.png'));

  // 180x180 Apple Touch Icon (clean subtle dark-matte backdrop so on iOS home screen it looks like a luxury app)
  const iosSquare = await sharp({
    create: {
      width: 180,
      height: 180,
      channels: 4,
      background: { r: 10, g: 10, b: 10, alpha: 1 } // Luxury deep black backing for iOS Home Screen
    }
  })
  .composite([{
    input: await sharp(transparentSquare).resize(140, 140).png().toBuffer(),
    top: 20,
    left: 20
  }])
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon.png'));

  // 32x32 Favicon
  await sharp(transparentSquare)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon-32x32.png'));

  // 16x16 Favicon
  await sharp(transparentSquare)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, 'favicon-16x16.png'));

  // Root favicon.ico (using 32x32 PNG buffer, standard in modern browsers)
  await sharp(transparentSquare)
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));

  await sharp(transparentSquare)
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon.png'));

  console.log('Successfully generated all favicons:');
  console.log('- public/favicon.ico (48x48)');
  console.log('- public/favicon.png (48x48)');
  console.log('- public/favicon-32x32.png (32x32)');
  console.log('- public/favicon-16x16.png (16x16)');
  console.log('- public/apple-touch-icon.png (180x180 with executive black base)');
  console.log('- public/brand/bellbray-icon.png (512x512 transparent master)');
}

processFavicon().catch(err => {
  console.error('Error generating favicons:', err);
  process.exit(1);
});

