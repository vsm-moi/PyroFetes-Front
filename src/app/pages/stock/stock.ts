import { Component } from '@angular/core';
import {NzTableComponent} from "ng-zorro-antd/table";
import {StockTable} from "../../compontents/stock-table/stock-table";

@Component({
  selector: 'app-stock',
    imports: [
        NzTableComponent,
        StockTable
    ],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})

export class Stock {

}
