import {Component} from '@angular/core';
import {DelivereryNoteTable} from "../../components/deliverery-note-table/deliverery-note-table";

@Component({
    selector: 'app-delivery-note',
    imports: [
        DelivereryNoteTable,
    ],
    templateUrl: './delivery-note.html',
    styleUrl: './delivery-note.css',
})
export class DeliveryNote {

}
