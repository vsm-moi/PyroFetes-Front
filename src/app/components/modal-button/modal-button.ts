import {Component, input, Input} from '@angular/core';
import {NzIconDirective} from "ng-zorro-antd/icon";
import {NzModalComponent} from "ng-zorro-antd/modal";
import {NzButtonComponent} from "ng-zorro-antd/button";

@Component({
  selector: 'app-modal-button',
    imports: [
        NzModalComponent,
        NzButtonComponent,
    ],
  templateUrl: './modal-button.html',
  styleUrl: './modal-button.css',
})

export class ModalButton {
    name = input.required<string>()

    isVisible = false;
    isOkLoading = false;

    showModal(): void {
        this.isVisible = true;
    }

    handleOk(): void {
        this.isOkLoading = true;
        setTimeout(() => {
            this.isVisible = false;
            this.isOkLoading = false;
        }, 1000);
    }

    handleCancel(): void {
        this.isVisible = false;
    }
}