import {Component, effect, input} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {GetPriceDto, GetSupplierDto} from "../../services/api";

@Component({
    selector: 'app-price-form',
    imports: [
        FormsModule,
        NzColDirective,
        NzFlexDirective,
        NzFormControlComponent,
        NzFormDirective,
        NzFormItemComponent,
        NzFormLabelComponent,
        NzInputDirective,
        ReactiveFormsModule
    ],
    templateUrl: './price-form.html',
    styleUrl: './price-form.css',
})
export class PriceForm {
    priceForm: FormGroup = new FormGroup({
        price: new FormControl<string>(null, [Validators.required]),
    })

    price = input<GetPriceDto>();

    constructor() {
        effect(() => {
            if (this.price()) {
                this.priceForm.patchValue({
                    price: this.price().sellingPrice
                });
            }
        });
    }
}
