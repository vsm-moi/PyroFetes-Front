import { Component } from '@angular/core';
import {StockTable} from "../../components/stock-table/stock-table";

@Component({
  selector: 'app-stock',
    imports: [
        StockTable,
    ],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})

export class Stock {

}
