export type Product = {
  id: string;
  name: string;
  category: string;
  slug: string;
  imageUrl: string;
  imageHint: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  affiliateLink: string;
  tags?: string[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  imageHint: string;
};

export type Video = {
  id: string;
  title: string;
  youtubeId: string;
};

export type Benefit = {
  icon: React.ElementType;
  title: string;
  description: string;
};
