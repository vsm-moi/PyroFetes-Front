import {productDeliveryInfo} from "./product-delivery.interface";

export interface DeliveryNoteInfo {
    trackingNumber: string;
    deliverer: string;
    estimateDeliveryDate: Date;
    expeditionDate: Date;
    realDeliveryDate: Date;
    productDelivery: productDeliveryInfo[];
}