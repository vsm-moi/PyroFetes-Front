import {Component, input} from '@angular/core';
import {
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    FormsModule,
    ReactiveFormsModule,
    Validators
} from "@angular/forms";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzInputNumberComponent} from "ng-zorro-antd/input-number";
import {NzTableComponent} from "ng-zorro-antd/table";
import {GetProductDto} from "../../services/api";

@Component({
    selector: 'app-create-quotation-form',
    imports: [
        FormsModule,
        NzColDirective,
        NzFlexDirective,
        NzFormControlComponent,
        NzFormItemComponent,
        NzFormLabelComponent,
        NzInputDirective,
        NzInputNumberComponent,
        NzTableComponent,
        ReactiveFormsModule
    ],
    templateUrl: './create-quotation-form.html',
    styleUrl: './create-quotation-form.css',
})
export class CreateQuotationForm {
    products = input.required<GetProductDto[]>();

    createQuotationForm: FormGroup = new FormGroup({
        message: new FormControl<string>(null, Validators.required),
        purchaseConditions: new FormControl<string>(null, Validators.required),
        lines: new FormArray([], Validators.required),
    })

    get lines(): FormArray {
        return this.createQuotationForm.get('lines') as FormArray;
    }

    addProductToForm() {
        this.lines.clear();
        this.products().forEach(x => {
            this.lines.push(
                new FormGroup({
                    productId: new FormControl(x.id),
                    name: new FormControl(x.name),
                    quantity: new FormControl(0, [Validators.required, Validators.min(0)])
                })
            );
        });
    }
}
