import {ProductOrderInfo} from "./product-order.interface";
import {SupplierInfo} from "./supplier.interface";

export interface QuotationInfo {
    saleCondition: string;
    message: string;
    productOrder: ProductOrderInfo[];
    supplier: SupplierInfo[]
}