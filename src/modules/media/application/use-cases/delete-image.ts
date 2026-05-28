import { MediaUploader, MediaRepository } from '../../domain/ports/media-repository';
import { MediaAsset } from '../../domain/entities/media-asset';

export async function deleteImage(
  uploader: MediaUploader,
  repo: MediaRepository,
  asset: MediaAsset
): Promise<void> {
  await uploader.delete(asset.publicId);
  await repo.delete(asset.id);
}
