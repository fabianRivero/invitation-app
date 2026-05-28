import { MediaAsset } from '../entities/media-asset';

export interface MediaRepository {
  findByEventId(eventId: string): Promise<MediaAsset[]>;
  save(asset: MediaAsset): Promise<MediaAsset>;
  delete(id: string): Promise<void>;
}

export interface MediaUploader {
  upload(file: Buffer, eventId: string): Promise<{ url: string; publicId: string }>;
  delete(publicId: string): Promise<void>;
}
