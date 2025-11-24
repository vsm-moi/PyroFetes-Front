import { Component } from '@angular/core';

interface PurchaseOrder {
    id: number;
    name: string;
}

@Component({
    selector: 'app-info-table',
    templateUrl: './info-table.html',
    styleUrls: ['./info-table.css'],
})
export class InfoTable {
    docs: PurchaseOrder[] = [
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
        { id: 1, name: 'Bon de commande'},
        { id: 2, name: 'Bon de commande'},
        { id: 3, name: 'Bon de commande'},
    ];

    purchaseOrder(): PurchaseOrder[] {
        return this.docs;
    }
}
