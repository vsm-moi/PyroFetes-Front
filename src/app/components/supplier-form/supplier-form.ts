import { Component } from '@angular/core';
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";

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
        city: new FormControl<string>(null, [Validators.required]),
        deliveryDelay: new FormControl<string>(null, [Validators.required]),
        product: new FormControl<string>(null, [Validators.required]),

    })

    submitForm() {
        // Pour annuler si le formulaire est invalide
        if (this.supplierForm.invalid) return;

        // Pour obtenir la valeur du formulaire
        console.log(this.supplierForm.getRawValue())

        // Pour vider le formulaire
        this.supplierForm.reset()
    }
}
