import {Component, effect, input} from '@angular/core';
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {GetSupplierDto} from "../../services/api";

@Component({
    selector: 'app-supplier-form',
    imports: [
        NzColDirective,
        NzFlexDirective,
        NzFormControlComponent,
        NzFormDirective,
        NzFormItemComponent,
        NzFormLabelComponent,
        NzInputDirective,
        ReactiveFormsModule
    ],
    templateUrl: './supplier-form.html',
    styleUrl: './supplier-form.css',
})
export class SupplierForm {
    supplierForm: FormGroup = new FormGroup({
        name: new FormControl<string>(null, [Validators.required]),
        email: new FormControl<string>(null, [Validators.required]),
        phone: new FormControl<string>(null, [Validators.required]),
        address: new FormControl<string>(null, [Validators.required]),
        zipCode: new FormControl<string>(null, [Validators.required]),
        city: new FormControl<string>(null, [Validators.required]),
        deliveryDelay: new FormControl<string>(null, [Validators.required]),

    })

    supplier = input<GetSupplierDto>();

    constructor() {
        effect(() => {
            if (this.supplier()) {
                this.supplierForm.patchValue({
                    name: this.supplier().name,
                    email: this.supplier().email,
                    phone: this.supplier().phone,
                    address: this.supplier().address,
                    zipCode: this.supplier().zipCode,
                    city: this.supplier().city,
                    deliveryDelay: this.supplier().deliveryDelay,
                });
            }
        });
    }
}
