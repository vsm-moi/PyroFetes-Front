import { Component } from '@angular/core';
import {StockTable} from "../../compontents/stock-table/stock-table";

@Component({
  selector: 'app-stock',
    imports: [
        StockTable
    ],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})

export class Stock {

}
