export type Cabin = {
  id: string;
  name: string;
  maxCapacity: number;
  regularPrice: number; // ✅ FIXED
  discount: number;
  finalPrice: number;
  description: string;
  image: string;
  createdAt: string; // better for now
  updatedAt: string;
};
