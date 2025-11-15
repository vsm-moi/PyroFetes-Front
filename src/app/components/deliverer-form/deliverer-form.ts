import { Component } from '@angular/core';
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";

@Component({
  selector: 'app-deliverer-form',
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
  templateUrl: './deliverer-form.html',
  styleUrl: './deliverer-form.css',
})
export class DelivererForm {
    delivererForm: FormGroup = new FormGroup({
        transporter: new FormControl<string>(null, [Validators.required])
    })

    submitForm() {
        // Pour annuler si le formulaire est invalide
        if (this.delivererForm.invalid) return;

        // Pour obtenir la valeur du formulaire
        console.log(this.delivererForm.getRawValue())

        // Pour vider le formulaire
        this.delivererForm.reset()
    }
}
