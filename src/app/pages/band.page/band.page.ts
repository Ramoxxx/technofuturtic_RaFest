import { Component, inject, input, InputSignal } from '@angular/core';
import { BandService } from '../../services/band.service';
import { HttpResourceRef } from '@angular/common/http';
import { BandDetailDto } from '../../models/band.model';

@Component({
    imports: [],
    // selector: 'app-band',
    styleUrl: './band.page.scss',
    templateUrl: './band.page.html',
})
export class BandPage {
    private readonly _bandService: BandService = inject(BandService);

    id = input.required<string>();
    band = this._bandService.findById(this.id);
}
