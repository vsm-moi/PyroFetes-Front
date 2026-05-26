import {Component} from '@angular/core';
import {PurchaseOrderTable} from "../../components/purchase-order-table/purchase-order-table";

@Component({
    selector: 'app-purchase-order',
    imports: [
        PurchaseOrderTable,
    ],
    templateUrl: './purchase-order.html',
    styleUrl: './purchase-order.css',
})
export class PurchaseOrder {

}
