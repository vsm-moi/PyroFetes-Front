import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import {NzFlexDirective} from "ng-zorro-antd/flex";

@Component({
  selector: 'app-root',
    imports: [RouterOutlet, NzLayoutModule, NzMenuModule, NzFlexDirective],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
