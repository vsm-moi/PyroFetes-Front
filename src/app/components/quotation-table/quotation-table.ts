import { Component } from '@angular/core';
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalButton} from "../modal-button/modal-button";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {QuotationForm} from "../quotation-form/quotation-form";

interface QuotationInfo {
    quotationId: number;
    quotationMessage?: string;
    quotationConditionsSale?: string;
    quotationProductReference: string;
    quotationProductName: string;
    quotationProductQuantity?: number;
    Supplier?: string;
}

@Component({
    selector: 'app-quotation-table',
    imports: [
        ModalButton,
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        QuotationForm
    ],
    templateUrl: './quotation-table.html',
    styleUrl: './quotation-table.css',
})

export class QuotationTable {
    quotations: QuotationInfo[] = [
        {
            quotationId: 101,
            quotationMessage: 'Livraison urgente demandée',
            quotationConditionsSale: 'Paiement à 30 jours',
            quotationProductReference: 'DLV-1000',
            quotationProductName: 'Produit1',
            quotationProductQuantity: 5,
            Supplier: 'fireworkssupplier&Co'
        },
        {
            quotationId: 102,
            quotationMessage: 'Livraison standard',
            quotationConditionsSale: 'Payé d\'avance',
            quotationProductReference: 'DLV-1001',
            quotationProductName: 'Produit2',
            quotationProductQuantity: 6,
            Supplier: 'fireworkssupplier&Co'
        },
        {
            quotationId: 103,
            quotationMessage: 'Livraison rapide',
            quotationConditionsSale: 'Paiement à 15 jours',
            quotationProductReference: 'DLV-1002',
            quotationProductName: 'Produit3',
            quotationProductQuantity: 7,
            Supplier: 'fireworkssupplier&Co'
        }
    ];
}

