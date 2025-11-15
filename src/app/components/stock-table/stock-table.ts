import { Component } from '@angular/core';
import {StockInfo} from "../../interfaces/stock.interface";
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {StockForm} from "../stock-form/stock-form";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {ProductTable} from "../product-table/product-table";

@Component({
  selector: 'app-stock-table',
    imports: [
        NzTableComponent,
        ModalNav,
        NzIconDirective,
        StockForm,
        NzDividerComponent
    ],
  templateUrl: './stock-table.html',
  styleUrl: './stock-table.css',
})
export class StockTable {
    listOfData: StockInfo[] = [
        { product: ProductTable.listOfProducts[0], quantity: 10 },
        { product: ProductTable.listOfProducts[1], quantity: 5 },
        { product: ProductTable.listOfProducts[2], quantity: 8 },
        { product: ProductTable.listOfProducts[3], quantity: 12 },
        { product: ProductTable.listOfProducts[4], quantity: 7 },
        { product: ProductTable.listOfProducts[5], quantity: 15 },
        { product: ProductTable.listOfProducts[6], quantity: 9 },
        { product: ProductTable.listOfProducts[7], quantity: 6 },
        { product: ProductTable.listOfProducts[8], quantity: 11 },
        { product: ProductTable.listOfProducts[9], quantity: 14 },
        { product: ProductTable.listOfProducts[10], quantity: 7 },
        { product: ProductTable.listOfProducts[11], quantity: 13 },
        { product: ProductTable.listOfProducts[12], quantity: 10 },
        { product: ProductTable.listOfProducts[13], quantity: 5 },
        { product: ProductTable.listOfProducts[14], quantity: 8 },
        { product: ProductTable.listOfProducts[15], quantity: 12 },
        { product: ProductTable.listOfProducts[16], quantity: 9 },
        { product: ProductTable.listOfProducts[17], quantity: 6 },
        { product: ProductTable.listOfProducts[18], quantity: 11 },
        { product: ProductTable.listOfProducts[19], quantity: 14 },
        { product: ProductTable.listOfProducts[20], quantity: 7 },
        { product: ProductTable.listOfProducts[21], quantity: 13 },
        { product: ProductTable.listOfProducts[22], quantity: 10 },
        { product: ProductTable.listOfProducts[23], quantity: 5 },
        { product: ProductTable.listOfProducts[24], quantity: 8 },
        { product: ProductTable.listOfProducts[25], quantity: 12 },
        { product: ProductTable.listOfProducts[26], quantity: 9 },
        { product: ProductTable.listOfProducts[27], quantity: 6 },
        { product: ProductTable.listOfProducts[28], quantity: 11 },
        { product: ProductTable.listOfProducts[29], quantity: 14 },
    ];

    delete(){
        return
    }
}
