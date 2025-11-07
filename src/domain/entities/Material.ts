import { MaterialLocation } from "./MaterialLocation";

export interface Material {
  id: string;
  name: string;
  type: string;
  description?: string | null;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
  locations?: MaterialLocation[];
}
