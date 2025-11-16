import { Component } from '@angular/core';
import {StockTable} from "../../components/stock-table/stock-table";
import {Search} from "../../components/search/search";

@Component({
  selector: 'app-stock',
    imports: [
        StockTable,
        Search,
    ],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})

export class Stock {

}
