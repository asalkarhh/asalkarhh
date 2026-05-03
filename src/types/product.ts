export type ProductSize = {
  label: string;
  price: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  marathiName: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  usage: string[];
  whyThisOil: string[];
  sizes: ProductSize[];
  image: string;
  galleryImages: string[];
  detailHeroImage: string;
  badge: string;
  category: string;
};
