import {productDeliveryInfo} from "./product-delivery.interface";
import {DelivererInfo} from "./deliverer.interface";

export interface DeliveryNoteInfo {
    trackingNumber: string;
    deliverer: string;
    estimateDeliveryDate: Date;
    expeditionDate: Date;
    realDeliveryDate: Date;
    productDelivery: productDeliveryInfo[];
}