import {Component} from '@angular/core';
import {Search} from "../../components/search/search";
import {PurchaseOrderTable} from "../../components/purchase-order-table/purchase-order-table";

@Component({
    selector: 'app-purchase-order',
    imports: [
        Search,
        PurchaseOrderTable,
    ],
    templateUrl: './purchase-order.html',
    styleUrl: './purchase-order.css',
})
export class PurchaseOrder {

}
