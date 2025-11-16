import { Component } from '@angular/core';
import {Search} from "../../components/search/search";
import {ModalButton} from "../../components/modal-button/modal-button";

@Component({
  selector: 'app-purchase-order',
    imports: [
        Search,
        ModalButton
    ],
  templateUrl: './purchase-order.html',
  styleUrl: './purchase-order.css',
})
export class PurchaseOrder {

}
