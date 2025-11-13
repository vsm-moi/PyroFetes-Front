import { Component } from '@angular/core';
import {ModalNav} from "../../components/modalNav/modalNav";
import {NzIconDirective} from "ng-zorro-antd/icon";

@Component({
  selector: 'app-welcome',
    imports: [
        ModalNav,
        NzIconDirective
    ],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome {}
