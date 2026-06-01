import {Component, effect, input} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {GetQuotationDto} from "../../services/api";

@Component({
    selector: 'app-quotation-form',
    imports: [
        NzFormItemComponent,
        NzFormLabelComponent,
        NzFormControlComponent,
        NzInputDirective,
        NzColDirective,
        NzFlexDirective,
        NzFormDirective,
        ReactiveFormsModule
    ],
    templateUrl: './quotation-form.html',
    styleUrl: './quotation-form.css',
})
export class QuotationForm {
    quotationForm: FormGroup = new FormGroup({
        message: new FormControl<string>(null, [Validators.required]),
        conditionsSale: new FormControl<string>(null, [Validators.required]),
    })

    quotation = input<GetQuotationDto>();

    constructor() {
        effect(() => {
            if (this.quotation()) {
                this.quotationForm.patchValue({
                    message: this.quotation().message,
                    conditionsSale: this.quotation().conditionsSale,
                });
            }
        });
    }
}
