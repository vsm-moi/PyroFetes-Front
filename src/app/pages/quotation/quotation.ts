import {Component} from '@angular/core';
import {QuotationTable} from "../../components/quotation-table/quotation-table";

@Component({
    selector: 'app-quotation',
    imports: [
        QuotationTable
    ],
    templateUrl: './quotation.html',
    styleUrl: './quotation.css',
})
export class Quotation {

}
