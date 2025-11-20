import { Component } from '@angular/core';
import {Search} from "../../components/search/search";
import {ModalButton} from "../../components/modal-button/modal-button";
import {SupplierTable} from "../../components/supplier-table/supplier-table";
import {SupplierForm} from "../../components/supplier-form/supplier-form";

@Component({
  selector: 'app-supplier',
    imports: [
        Search,
        SupplierForm,
        SupplierTable,
        ModalButton
    ],
  templateUrl: './supplier.html',
  styleUrl: './supplier.css',
})
export class Supplier {

}
