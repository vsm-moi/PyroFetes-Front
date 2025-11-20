import { Component } from '@angular/core';
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalButton} from "../modal-button/modal-button";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {QuotationForm} from "../quotation-form/quotation-form";
import {ProductTable} from "../product-table/product-table";
import {ProductForm} from "../product-form/product-form";

interface QuotationInfo {
    quotationId: number;
    quotationMessage?: string;
    quotationConditionsSale?: string;
    quotationProduct: [
        { quotationProductReference: string; },
        { quotationProductName: string; },
        { quotationProductQuantity?: number; },
    ],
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
        QuotationForm,
        ProductForm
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
            quotationProduct: [
                { quotationProductReference: 'DLV-1000' },
                { quotationProductName: 'Produit1'},
                { quotationProductQuantity: 5 },
            ],
            quotationProductReference: 'DLV-1000',
            quotationProductName: 'Produit1',
            quotationProductQuantity: 5,
            Supplier: 'Fireworkssupplier&Co'
        },
        {
            quotationId: 102,
            quotationMessage: 'Livraison standard',
            quotationConditionsSale: 'Payé d\'avance',
            quotationProduct: [
                { quotationProductReference: 'DLV-1001' },
                { quotationProductName: 'Produit2'},
                { quotationProductQuantity: 6 },
            ],
            quotationProductReference: 'DLV-1001',
            quotationProductName: 'Produit2',
            quotationProductQuantity: 6,
            Supplier: 'Fireworkssupplier&Co'
        },
        {
            quotationId: 103,
            quotationMessage: 'Livraison rapide',
            quotationConditionsSale: 'Paiement à 15 jours',
            quotationProduct: [
                { quotationProductReference: 'DLV-1003' },
                { quotationProductName: 'Produit3'},
                { quotationProductQuantity: 7 },
            ],
            quotationProductReference: 'DLV-1002',
            quotationProductName: 'Produit3',
            quotationProductQuantity: 7,
            Supplier: 'Fireworkssupplier&Co'
        }
    ];
}

