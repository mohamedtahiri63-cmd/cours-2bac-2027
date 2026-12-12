/**
 * Compresse une photographie de cahier côté client (Canvas JPEG max 1200 px)
 * afin de réduire une photo smartphone de ~5 Mo à ~150-250 Ko avant envoi
 * sur le réseau scolaire.
 */
export async function compressNotebookPhoto(
  file: File,
  maxDimension = 1200,
  quality = 0.72
): Promise<{ dataUrl: string; sizeKb: number }> {
  const imageUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Impossible de lire l'image."));
      el.src = imageUrl;
    });

    let { width, height } = img;
    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Contexte Canvas indisponible.");
    }

    ctx.drawImage(img, 0, 0, width, height);
    const dataUrl = canvas.toDataURL("image/jpeg", quality);
    const sizeKb = Math.round((dataUrl.length * 3) / 4 / 1024);

    return { dataUrl, sizeKb };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

