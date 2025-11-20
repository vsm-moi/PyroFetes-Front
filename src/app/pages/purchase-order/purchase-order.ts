import { Component } from '@angular/core';
import {Search} from "../../components/search/search";
import {DelivereryNoteForm} from "../../components/deliverery-note-form/deliverery-note-form";
import {DelivereryNoteTable} from "../../components/deliverery-note-table/deliverery-note-table";
import {ModalButton} from "../../components/modal-button/modal-button";
import {PurchaseOrderTable} from "../../components/purchase-order-table/purchase-order-table";
import {PurchaseOrderForm} from "../../components/purchase-order-form/purchase-order-form";

@Component({
  selector: 'app-purchase-order',
    imports: [
        Search,
        DelivereryNoteForm,
        DelivereryNoteTable,
        ModalButton,
        PurchaseOrderTable,
        PurchaseOrderForm,
    ],
  templateUrl: './purchase-order.html',
  styleUrl: './purchase-order.css',
})
export class PurchaseOrder {

}
