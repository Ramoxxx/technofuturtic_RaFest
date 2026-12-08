import { inject, Service, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { BandDetailDto, BandIndexDto } from '../models/band.model';

@Service()
export class BandService {
    private readonly _url = 'http://localhost:3000/bands';
    private _http: HttpClient = inject(HttpClient);

    findAll() {
        return httpResource<BandIndexDto[]>(() => this._url, { defaultValue: [] });
    }

    findById(id: Signal<string>) {
        return httpResource<BandDetailDto>(() => `${this._url}/${id()}`);
    }
}
