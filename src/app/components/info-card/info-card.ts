import {Component, input} from '@angular/core';
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NgStyle} from "@angular/common";

@Component({
    selector: 'app-info-card',
    imports: [
        NzIconDirective,
        NgStyle
    ],
    templateUrl: './info-card.html',
    styleUrl: './info-card.css',
})
export class InfoCard {
    icon = input.required<string>()
    value = input.required<number>()
    description = input.required<string>()
    color = input.required<string>()
}
