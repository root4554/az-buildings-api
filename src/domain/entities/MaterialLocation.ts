import { Material } from "./Material";
import { Location } from "./Location";

export interface MaterialLocation {
  materialId: string;
  locationId: string;
  quantity: number;
  material: Material;
  location: Location;
  createdAt: Date;
  updatedAt: Date;
}
