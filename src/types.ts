export const brands = ['Chery','OMODA','JAECOO'] as const;
export const statuses = ['Available','Reserved','Sold'] as const;
export const transmissions = ['Automatic','Manual'] as const;
export const fuels = ['Petrol','Diesel','Hybrid','Electric'] as const;
export type Brand = typeof brands[number]; export type Status = typeof statuses[number];
export type Transmission = typeof transmissions[number]; export type FuelType = typeof fuels[number];
export interface Specifications { transmission: Transmission; fuelType: FuelType; }
export interface Vehicle { readonly id: number; brand: Brand; model: string; year: number; price: number; color: string; specs: Specifications; status: Status; image?: string; }
export type VehicleInput = Omit<Vehicle,'id'>;
export type VehicleSummary = Pick<Vehicle,'id'|'brand'|'model'|'status'>;
export type Dashboard = Readonly<Record<Status|'Total',number>>;
export type LoadState = {kind:'loading'} | {kind:'success';data:Vehicle[]} | {kind:'error';message:string};
export function isOneOf<T extends string>(value: unknown, choices: readonly T[]): value is T { return typeof value==='string' && choices.some(choice=>choice===value); }
export function sortBy<T,K extends keyof T>(items: readonly T[], key: K, ascending: boolean): T[] { return [...items].sort((a,b)=>{const x=a[key],y=b[key];const result=typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y));return ascending?result:-result;}); }
export function countVehicles(items: readonly VehicleSummary[]): Dashboard { const counts: Record<Status|'Total',number>={Total:items.length,Available:0,Reserved:0,Sold:0}; for(const item of items)counts[item.status]++;return counts; }
function unreachable(value: never): never { throw new Error(`Unknown status: ${value}`); }
export function statusColor(status: Status): string { switch(status){case 'Available':return 'success';case 'Reserved':return 'warning';case 'Sold':return 'secondary';default:return unreachable(status);} }
export function imageUrl(image?: string): string { return image && (/^https?:\/\//i.test(image)||image==='/placeholder.svg')?image:'/placeholder.svg'; }
