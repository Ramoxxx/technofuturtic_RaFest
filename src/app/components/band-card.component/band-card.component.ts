import { Component, input, Input, InputSignal } from '@angular/core';
import { BandIndexDto } from '../../models/band.model';
import { RouterLink } from '@angular/router';

@Component({
    imports: [RouterLink],
    selector: 'app-band-card',
    styleUrl: './band-card.component.scss',
    templateUrl: './band-card.component.html',
})
export class BandCardComponent {
    band: InputSignal<BandIndexDto> = input.required<BandIndexDto>();
}
