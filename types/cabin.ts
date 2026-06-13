export type Cabin = {
  id: number;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  // discount: number | null;
  discount: number;
  image: string;
  description?: string;
};
