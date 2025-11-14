import {ProductOrderInfo} from "./product-order.interface";
import {SupplierInfo} from "./supplier.interface";

export interface PurchaseOrderInfo {
    purchaseCondition: string;
    productOrder: ProductOrderInfo[];
    supplier: SupplierInfo[]
}