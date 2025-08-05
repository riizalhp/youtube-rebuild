
export interface Ad {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  linkUrl: string;
  placement: 'banner' | 'short';
  startDate?: string;
  endDate?: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  views: string;
  uploadedAt: string;
  videoUrl: string;
  description: string;
  likes: number;
  dislikes: number;
  tags?: string[];
  createdAt: Date;
}

export interface Short extends Video {
  comments: string;
}
