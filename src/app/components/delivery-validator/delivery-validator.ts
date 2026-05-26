import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {
    DeliverynotesService,
    GetDeliveryNoteDto, GetWareHouseDto,
    WarehouseproductsService,
    WarehousesService
} from "../../services/api";
import {firstValueFrom} from "rxjs";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {NzTableComponent} from "ng-zorro-antd/table";
import {format} from "date-fns";
import {ModalNav} from "../modal-nav/modal-nav";
import {NzOptionComponent, NzSelectComponent} from "ng-zorro-antd/select";
import {FormsModule} from "@angular/forms";

@Component({
    selector: 'app-delivery-validator',
    imports: [
        NzTableComponent,
        ModalNav,
        NzSelectComponent,
        NzOptionComponent,
        FormsModule
    ],
    templateUrl: './delivery-validator.html',
    styleUrl: './delivery-validator.css',
})
export class DeliveryValidator implements OnInit {
    private deliveryNotesService = inject(DeliverynotesService);
    private notificationService = inject(NzNotificationService);
    private warehousesService = inject(WarehousesService);
    private warehouseProductsService = inject(WarehouseproductsService);

    search = signal<string>('');
    deliveryNotes = signal<GetDeliveryNoteDto[]>([]);
    wareHouses = signal<GetWareHouseDto[]>([]);

    selectedWarehouseId: number | null = null;

    async ngOnInit() {
        await this.fetchDeliveryNotes();
        try {
            const wareHouses = await firstValueFrom(this.warehousesService.getAllWarehouseEndpoint());
            this.wareHouses.set(wareHouses);
        } catch {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API'
            )
        }
    }

    async fetchDeliveryNotes() {
        try {
            const deliveries = await firstValueFrom(this.deliveryNotesService.getAllDeliveryNotesNotArrivedEndpoint());
            this.deliveryNotes.set(deliveries);
        } catch {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API'
            )
        }
    }

    filteredDeliveries = computed(() => {
        const query = this.search().toLowerCase();
        return this.deliveryNotes().filter(l =>
            l.delivererTransporter.toLowerCase().includes(query) ||
            l.expeditionDate.includes(query)
        );
    });

    async check(id: number) {
        try {
            const PatchRealDate = {
                realDeliveryDate: format(new Date(), 'yyyy-MM-dd')
            };
            await firstValueFrom(this.deliveryNotesService.patchRealDeliveryDateEndpoint(id, PatchRealDate));
        } catch (e) {
            this.notificationService.error(
                'Erreur',
                'Erreur de communication avec l\'API',
            )
        }
    }

    async validate(id: number, warehouseId: number, modal: ModalNav) {
        try {
            const deliveryNote = this.deliveryNotes().find(x => x.id === id);

            for (const product of deliveryNote.products) {
                await firstValueFrom(this.warehouseProductsService.patchWareHouseProductQuantityEndpoint(
                    product.productId,
                    warehouseId,
                    {
                        quantity: product.quantity
                    }
                ));
            }

            this.notificationService.success(
                'Succès',
                'Les produits sont bien ajoutés au stock'
            )

            modal.isVisible = false;
            await this.fetchDeliveryNotes();
        } catch {
            this.notificationService.error(
                'Erreur',
                'Vous devez choisir un entrepôt',
            )
        }
    }

    async reject(modal: ModalNav) {
        modal.isVisible = false;
        await this.fetchDeliveryNotes();
    }
}
