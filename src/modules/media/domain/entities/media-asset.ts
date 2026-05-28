export type MediaAssetType = 'image' | 'video' | 'audio';

export class MediaAsset {
  public createdAt: Date;

  constructor(
    public id: string,
    public eventId: string,
    public url: string,
    public type: MediaAssetType,
    public publicId: string // Cloudinary public_id
  ) {
    this.createdAt = new Date();
  }
}
