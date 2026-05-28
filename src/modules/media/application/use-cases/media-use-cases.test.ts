import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MediaRepository, MediaUploader } from '../../domain/ports/media-repository';
import { uploadImage } from './upload-image';
import { deleteImage } from './delete-image';
import { MediaAsset } from '../../domain/entities/media-asset';

describe('Media Use Cases', () => {
  let mockRepo: MediaRepository;
  let mockUploader: MediaUploader;

  beforeEach(() => {
    mockRepo = {
      findByEventId: vi.fn(),
      save: vi.fn(),
      delete: vi.fn(),
    };
    mockUploader = {
      upload: vi.fn(),
      delete: vi.fn(),
    };
  });

  describe('uploadImage', () => {
    it('should upload a file and persist the asset', async () => {
      vi.mocked(mockUploader.upload).mockResolvedValue({
        url: 'https://res.cloudinary.com/demo/image/upload/sample.webp',
        publicId: 'sample',
      });
      vi.mocked(mockRepo.save).mockImplementation(async (a) => a);

      const asset = await uploadImage(mockUploader, mockRepo, Buffer.from('data'), 'event-1');

      expect(asset.url).toContain('cloudinary');
      expect(asset.eventId).toBe('event-1');
      expect(mockUploader.upload).toHaveBeenCalled();
      expect(mockRepo.save).toHaveBeenCalled();
    });
  });

  describe('deleteImage', () => {
    it('should delete from uploader and repo', async () => {
      const asset = new MediaAsset('a-1', 'event-1', 'https://cdn/img.webp', 'image', 'sample');
      vi.mocked(mockRepo.delete).mockResolvedValue(undefined);
      vi.mocked(mockUploader.delete).mockResolvedValue(undefined);

      await deleteImage(mockUploader, mockRepo, asset);

      expect(mockUploader.delete).toHaveBeenCalledWith('sample');
      expect(mockRepo.delete).toHaveBeenCalledWith('a-1');
    });
  });
});
