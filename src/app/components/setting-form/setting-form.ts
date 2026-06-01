import {Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NzColDirective} from "ng-zorro-antd/grid";
import {NzFormControlComponent, NzFormDirective, NzFormItemComponent, NzFormLabelComponent} from "ng-zorro-antd/form";
import {NzInputDirective} from "ng-zorro-antd/input";
import {SettingInfo} from "../../interfaces/setting.interface";
import {firstValueFrom} from "rxjs";
import {GetSettingDto, SettingsService} from "../../services/api";
import {NzNotificationService} from "ng-zorro-antd/notification";
import imageCompression from "browser-image-compression";
import {AuthService} from "../../services/auth.service";

@Component({
    selector: 'app-setting-form',
    imports: [
        FormsModule,
        NzColDirective,
        NzFormControlComponent,
        NzFormDirective,
        NzFormItemComponent,
        NzFormLabelComponent,
        NzInputDirective,
        ReactiveFormsModule,
    ],
    templateUrl: './setting-form.html',
    styleUrl: './setting-form.css',
})
export class SettingForm implements OnInit {
    private settingsService = inject(SettingsService);
    private notificationService = inject(NzNotificationService);
    private authService = inject(AuthService);

    settings = signal<GetSettingDto>({});
    admin = signal<boolean>(false);

    setting: SettingInfo = {
        logo: 'https://www.pyro-fetes.com/wp-content/themes/pcptheme/img/logo-pyro-fetes-OR-top.png',
        electronicSignature: 'https://www.pyro-fetes.com/wp-content/themes/pcptheme/img/logo-pyro-fetes-OR-top.png'
    }

    settingForm: FormGroup = new FormGroup({
        logo: new FormControl<string>(null),
        electronicSignature: new FormControl<string>(null)
    })

    async ngOnInit() {
        await this.fetchSettings();
        this.admin.set(this.authService.isAdmin());
    }

    async fetchSettings() {
        try {
            const settingsPicture = await firstValueFrom(this.settingsService.getSettingEndpoint());
            this.settings.set(settingsPicture);
        } catch {
            this.notificationService.error('Erreur', 'Aucun paramètre défini')
        }
    }

    async onFileChange(control: string, files?: FileList | null) {
        if (!files?.length) return;

        const file = files[0];

        const options = {
            maxSizeMB: 1,
            maxWidthOrHeight: 1080,
            useWebWorker: true,
            fileType: 'image/jpeg'
        }

        const compressed = await imageCompression(file, options);

        try {
            if (control === 'logo') {
                await firstValueFrom(this.settingsService.patchSettingLogoEndpoint(compressed));
            } else {
                await firstValueFrom(this.settingsService.patchSettingElectronicSignatureEndpoint(compressed));
            }
            await this.fetchSettings();
        } catch {
            this.notificationService.error('Erreur', 'Impossible de changer les paramètres actuellement');
        }

        this.settingForm.reset();
    }
}
