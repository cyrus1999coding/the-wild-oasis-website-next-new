// ==================== CABIN TYPE (Recommended) ====================

export type Cabin = {
  id: number;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number | null; // Better to allow null
  image: string;
  description?: string;
  // Add more as needed:
  // created_at?: string;
  // imageCover?: string;
};
