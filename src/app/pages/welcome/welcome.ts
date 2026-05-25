import {Component} from '@angular/core';
import {InfoCard} from "../../components/info-card/info-card";
import {DeliveryValidator} from "../../components/delivery-validator/delivery-validator";
import {InfoTable} from "../../components/info-table/info-table";

@Component({
    selector: 'app-welcome',
    imports: [
        InfoCard,
        DeliveryValidator,
        InfoTable,
    ],
    templateUrl: './welcome.html',
    styleUrl: './welcome.css'
})

export class Welcome {

}
