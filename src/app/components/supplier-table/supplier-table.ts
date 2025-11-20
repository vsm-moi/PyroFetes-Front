import { Component } from '@angular/core';
import {ModalNav} from "../modal-nav/modal-nav";
import {NzDividerComponent} from "ng-zorro-antd/divider";
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzTableComponent} from "ng-zorro-antd/table";
import {ModalButton} from "../modal-button/modal-button";
import {DatePipe} from "@angular/common";
import {SupplierForm} from "../supplier-form/supplier-form";
import {SupplierInfo} from "../../interfaces/supplier.interface";
import {DelivererForm} from "../deliverer-form/deliverer-form";

@Component({
    selector: 'app-supplier-table',
    imports: [
        ModalNav,
        NzDividerComponent,
        NzIconDirective,
        NzTableComponent,
        ModalButton,
        SupplierForm,
    ],
    templateUrl: './supplier-table.html',
    styleUrl: './supplier-table.css',
})

export class SupplierTable {
    listOfSupplier: SupplierInfo[] = [
        {
            name: "PyroNova",
            email: "contact@pyronova.com",
            phone: "+33 1 45 23 67 89",
            address: "12 Rue des Artisans",
            zipCode: "69003",
            city: "Lyon",
            deliveryDelay: 4,
            products: []
        },
        {
            name: "FX Industries",
            email: "sales@fxindus.com",
            phone: "+33 2 41 22 90 10",
            address: "118 Avenue Lumière",
            zipCode: "49000",
            city: "Angers",
            deliveryDelay: 6,
            products: []
        },
        {
            name: "EuroFire",
            email: "info@eurofire.eu",
            phone: "+33 1 80 22 11 77",
            address: "2 Avenue de l’Europe",
            zipCode: "75012",
            city: "Paris",
            deliveryDelay: 3,
            products: []
        },
        {
            name: "FlashEffect",
            email: "contact@flasheffect.fr",
            phone: "+33 4 72 81 91 22",
            address: "44 Rue Centrale",
            zipCode: "69007",
            city: "Lyon",
            deliveryDelay: 5,
            products: []
        },
        {
            name: "StageLight FX",
            email: "support@stagelightfx.com",
            phone: "+33 5 55 74 99 31",
            address: "99 Boulevard du Progrès",
            zipCode: "31000",
            city: "Toulouse",
            deliveryDelay: 7,
            products: []
        },
        {
            name: "NovaSpark",
            email: "hello@novaspark.fr",
            phone: "+33 3 29 55 11 88",
            address: "7 Rue de la Source",
            zipCode: "54000",
            city: "Nancy",
            deliveryDelay: 4,
            products: []
        },
        {
            name: "FXWare",
            email: "contact@fxware.eu",
            phone: "+33 4 75 55 66 44",
            address: "123 Route du Nord",
            zipCode: "38000",
            city: "Grenoble",
            deliveryDelay: 6,
            products: []
        },
        {
            name: "PyroSet",
            email: "info@pyroset.com",
            phone: "+33 1 61 73 55 00",
            address: "5 Chemin des Prés",
            zipCode: "95000",
            city: "Cergy",
            deliveryDelay: 2,
            products: []
        },
        {
            name: "SkyFX",
            email: "support@skyfx.fr",
            phone: "+33 6 55 88 22 11",
            address: "1 Rue du Ciel",
            zipCode: "33000",
            city: "Bordeaux",
            deliveryDelay: 5,
            products: []
        },
        {
            name: "SparkLab",
            email: "sales@sparklab.eu",
            phone: "+33 2 33 55 77 12",
            address: "33 Rue du Port",
            zipCode: "14000",
            city: "Caen",
            deliveryDelay: 4,
            products: []
        }
    ];

    delete() {
        return
    }
}

