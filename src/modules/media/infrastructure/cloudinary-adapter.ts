import { MediaUploader } from '../domain/ports/media-repository';

// Cloudinary adapter stub — replace with real implementation when env vars are available
export class CloudinaryAdapter implements MediaUploader {
  async upload(file: Buffer, eventId: string): Promise<{ url: string; publicId: string }> {
    // Real implementation: v2.uploader.upload_stream(options, callback)
    // with format: 'webp', width: 1200, crop: 'limit'
    throw new Error('CloudinaryAdapter: configure CLOUDINARY_URL env var');
  }

  async delete(publicId: string): Promise<void> {
    // Real implementation: v2.uploader.destroy(publicId)
    throw new Error('CloudinaryAdapter: configure CLOUDINARY_URL env var');
  }
}
