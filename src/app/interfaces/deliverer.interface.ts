import {DeliveryNoteInfo} from "./delivery-note.interface";

export interface DelivererInfo {
    transporter: string;
    deliveryNote: DeliveryNoteInfo[];
}