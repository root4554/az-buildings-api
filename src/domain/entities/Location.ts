import { MaterialLocation } from "./MaterialLocation";

export interface Location {
  id: string;
  name: string;
  address?: string | null;
  materials?: MaterialLocation[];
  createdAt: Date;
  updatedAt: Date;
}