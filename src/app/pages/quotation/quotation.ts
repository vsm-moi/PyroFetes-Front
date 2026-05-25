import {Component} from '@angular/core';
import {Search} from "../../components/search/search";
import {QuotationTable} from "../../components/quotation-table/quotation-table";

@Component({
    selector: 'app-quotation',
    imports: [
        Search,
        QuotationTable
    ],
    templateUrl: './quotation.html',
    styleUrl: './quotation.css',
})
export class Quotation {

}
