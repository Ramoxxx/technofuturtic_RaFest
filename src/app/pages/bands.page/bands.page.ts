import { Component, inject } from '@angular/core';
import { BandService } from '../../services/band.service';
import { BandIndexDto } from '../../models/band.model';
import { HttpResourceRef } from '@angular/common/http';
import { BandCardComponent } from '../../components/band-card.component/band-card.component';

@Component({
    imports: [BandCardComponent],
    selector: 'app-bands',
    styleUrl: './bands.page.scss',
    templateUrl: './bands.page.html',
})
export class BandsPage {
    private readonly _bandService: BandService = inject(BandService);
    protected readonly _bands: HttpResourceRef<BandIndexDto[]> = this._bandService.findAll();
}
