import {Component, input, OnInit, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormControl} from '@angular/forms';
import {GetProductDto, GetSupplierDto} from '../../services/api';
import {NzTableComponent} from "ng-zorro-antd/table";
import {NzInputNumberComponent} from "ng-zorro-antd/input-number";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFlexDirective} from "ng-zorro-antd/flex";
import {NzFormControlComponent, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzOptionComponent, NzSelectComponent} from "ng-zorro-antd/select";
import {min} from "rxjs";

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
    products = input.required<GetProductDto[]>();

    getBestSupplier() {
        let bestSupplier: GetSupplierDto = this.suppliers()[0];
        let maxProducts = 0;

        const selectedProducts = this.products().map(x => x.id);

        this.suppliers().forEach(x => {
            const supplierProductsCount = x.prices.filter(p => selectedProducts.includes(p.productId)).length ?? 0;

            if (supplierProductsCount > maxProducts) {
                maxProducts = supplierProductsCount;
                bestSupplier = x;
            }
        })
        return bestSupplier;
    }

    getProductsOfSupplier() {
        const supplier = this.suppliers().find(x => x.id === this.createPurchaseOrderForm.value.supplierId);
        if (!supplier) return [];

        const supplierProductIds = supplier.prices.map(x => x.productId);

        return this.products().filter(product => supplierProductIds.includes(product.id));
    }

    createPurchaseOrderForm: FormGroup = new FormGroup({
        purchaseConditions: new FormControl<string | null>(null, Validators.required),
        lines: new FormArray([], Validators.required),
        supplierId: new FormControl<number>(null, Validators.required),
    })

    get lines(): FormArray {
        return this.createPurchaseOrderForm.get('lines') as FormArray;
    }

    addProductToForm() {
        const supplierId = this.createPurchaseOrderForm.value.supplierId ?? this.getBestSupplier().id;
        this.createPurchaseOrderForm.patchValue({
            supplierId
        });

        this.refresh();
    }

    refresh() {
        this.lines.clear();

        this.getProductsOfSupplier().forEach(x => {
            this.lines.push(
                new FormGroup({
                    productId: new FormControl(x.id),
                    name: new FormControl(x.name),
                    quantity: new FormControl(1, [Validators.required, Validators.min(1)])
                })
            );
        });
    }
}
