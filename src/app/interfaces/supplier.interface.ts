import {ProductInfo} from "./product.interface";

export interface SupplierInfo {
    name: string;
    email: string;
    phone: string;
    address: string;
    zipCode: string;
    city: string;
    deliveryDelay: number;
    products: ProductInfo[];
}