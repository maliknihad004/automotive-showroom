export const resource = "vehicles";
export const statuses: string[] = ["Available", "Reserved", "Sold"];
export const seed = [
  {
    "id": 1,
    "brand": "Chery",
    "model": "Tiggo 7",
    "year": 2025,
    "price": 95000,
    "color": "White",
    "specs": {
      "transmission": "Automatic",
      "fuelType": "Petrol"
    },
    "status": "Available",
    "image": "/placeholder.svg"
  },
  {
    "id": 2,
    "brand": "OMODA",
    "model": "C5",
    "year": 2025,
    "price": 105000,
    "color": "Grey",
    "specs": {
      "transmission": "Automatic",
      "fuelType": "Petrol"
    },
    "status": "Reserved",
    "image": "/placeholder.svg"
  },
  {
    "id": 3,
    "brand": "JAECOO",
    "model": "J7",
    "year": 2025,
    "price": 125000,
    "color": "Black",
    "specs": {
      "transmission": "Automatic",
      "fuelType": "Petrol"
    },
    "status": "Sold",
    "image": "/placeholder.svg"
  }
];

const text = (value: unknown): boolean => typeof value === 'string' && value.trim().length > 0;
const number = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const date = (value: unknown): boolean => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
export function validate(data: Record<string, unknown>): string | undefined {
 const specs=data.specs;
 if (!['Chery','OMODA','JAECOO'].includes(String(data.brand)) || !text(data.model) || !number(data.year) || !Number.isInteger(data.year) || data.year<1900 || data.year>2100 || !number(data.price) || !text(data.color) || !statuses.includes(String(data.status)) || typeof specs!=='object' || specs===null || !('transmission' in specs) || !('fuelType' in specs) || !['Automatic','Manual'].includes(String(specs.transmission)) || !['Petrol','Diesel','Hybrid','Electric'].includes(String(specs.fuelType)) || (data.image!==undefined && (typeof data.image!=='string' || !/^(https?:\/\/|\/placeholder\.svg$)/.test(data.image)))) return 'Enter valid vehicle details and image URL.';
}
