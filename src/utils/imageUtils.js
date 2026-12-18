/**
 * Compress a user-selected gallery image into a small square JPEG data URL
 * (max 240x240, ~12-25 KB) so localStorage stays well under quota.
 */
export function compressGalleryAvatarImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No image file selected.'));
      return;
    }
    if (!file.type || !file.type.startsWith('image/')) {
      reject(new Error('Please choose a valid image file (PNG, JPG, WEBP, or GIF).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file could not be decoded as an image.'));
      img.onload = () => {
        try {
          const targetSize = 240;
          const canvas = document.createElement('canvas');
          canvas.width = targetSize;
          canvas.height = targetSize;
          const ctx = canvas.getContext('2d');
          const minDim = Math.min(img.width, img.height);
          const sx = Math.max(0, Math.floor((img.width - minDim) / 2));
          const sy = Math.max(0, Math.floor((img.height - minDim) / 2));
          ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, targetSize, targetSize);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        } catch (err) {
          reject(err);
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}
