import { Component } from '@angular/core';
import {DelivereryNoteTable} from "../../components/deliverery-note-table/deliverery-note-table";
import {ModalButton} from "../../components/modal-button/modal-button";
import {DelivereryNoteForm} from "../../components/deliverery-note-form/deliverery-note-form";
import {Search} from "../../components/search/search";

@Component({
  selector: 'app-delivery-note',
    imports: [
        DelivereryNoteTable,
        ModalButton,
        DelivereryNoteForm,
        Search
    ],
  templateUrl: './delivery-note.html',
  styleUrl: './delivery-note.css',
})
export class DeliveryNote {

}
