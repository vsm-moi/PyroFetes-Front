import {ProductInfo} from "./product.interface";

export interface StockInfo {
    id: number;
    product: ProductInfo;
    quantity: number;
}