
export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  notes: string[];
}

export interface ScentRecommendation {
  fragranceName: string;
  scentProfile: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  poeticDescription: string;
}
