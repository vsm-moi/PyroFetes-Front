import { Component } from '@angular/core';
import {ModalButton} from "../../components/modal-button/modal-button";
import {DelivererTable} from "../../components/deliverer-table/deliverer-table";
import {DelivererForm} from "../../components/deliverer-form/deliverer-form";
import {Search} from "../../components/search/search";

@Component({
  selector: 'app-deliverer',
    imports: [
        ModalButton,
        DelivererTable,
        DelivererForm,
        Search
    ],
  templateUrl: './deliverer.html',
  styleUrl: './deliverer.css',
})
export class Deliverer {

}
