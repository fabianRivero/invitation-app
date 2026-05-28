import { MediaUploader, MediaRepository } from '../../domain/ports/media-repository';
import { MediaAsset } from '../../domain/entities/media-asset';

export async function uploadImage(
  uploader: MediaUploader,
  repo: MediaRepository,
  file: Buffer,
  eventId: string
): Promise<MediaAsset> {
  const { url, publicId } = await uploader.upload(file, eventId);
  const asset = new MediaAsset(crypto.randomUUID(), eventId, url, 'image', publicId);
  return repo.save(asset);
}
