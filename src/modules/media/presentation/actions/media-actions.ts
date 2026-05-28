'use server';

import { CloudinaryAdapter } from '../../infrastructure/cloudinary-adapter';

export async function handleUploadImage(formData: FormData) {
  const file = formData.get('file') as File | null;
  const eventId = formData.get('eventId') as string | null;

  if (!file || !eventId) {
    return { success: false, error: 'File and eventId are required' };
  }

  // In a real implementation:
  // const buffer = Buffer.from(await file.arrayBuffer());
  // const repo = new PrismaMediaRepository();
  // const uploader = new CloudinaryAdapter();
  // const asset = await uploadImage(uploader, repo, buffer, eventId);
  // return { success: true, url: asset.url };

  return { success: false, error: 'Cloudinary not configured' };
}

export async function handleDeleteImage(assetId: string) {
  if (!assetId) return { success: false, error: 'assetId is required' };
  // Real implementation calls deleteImage use case
  return { success: false, error: 'Cloudinary not configured' };
}
