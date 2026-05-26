import {Component, input} from '@angular/core';
import {FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormControl} from '@angular/forms';
import {GetProductDto, GetSupplierDto} from '../../services/api';
import {NzTableComponent} from "ng-zorro-antd/table";
import {NzInputNumberComponent} from "ng-zorro-antd/input-number";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzOptionComponent, NzSelectComponent} from "ng-zorro-antd/select";

@Component({
    selector: 'app-create-purchaseorder-form',
    templateUrl: './create-purchaseorder-form.html',
    styleUrl: './create-purchaseorder-form.css',
    imports: [
        ReactiveFormsModule,
        NzTableComponent,
        NzInputNumberComponent,
        NzColDirective,
        NzFlexDirective,
        NzFormControlComponent,
        NzFormItemComponent,
        NzFormLabelComponent,
        NzInputDirective,
        NzOptionComponent,
        NzSelectComponent,
    ]
})
export class CreatePurchaseorderForm {
    suppliers = input.required<GetSupplierDto[]>();

    createPurchaseOrderForm: FormGroup = new FormGroup({
        purchaseConditions: new FormControl<string | null>(null, Validators.required),
        lines: new FormArray([], Validators.required),
        supplierId: new FormControl<number>(null, Validators.required),
    })

    get lines(): FormArray {
        return this.createPurchaseOrderForm.get('lines') as FormArray;
    }

    addProductToForm(selectedProducts: GetProductDto[]) {
        this.lines.clear();
        selectedProducts.forEach(p => {
            this.lines.push(
                new FormGroup({
                    productId: new FormControl(p.id),
                    name: new FormControl(p.name),
                    quantity: new FormControl(1, [Validators.required,Validators.min(0)])
                })
            );
        });
    }
}
