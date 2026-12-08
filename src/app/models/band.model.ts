export interface BandIndexDto {
    id: string;
    name: string;
    country_code: string;
    imageUrl: string;
    time: string;
}

export interface BandDetailDto {
    id: string;
    name: string;
    country_code: string;
    imageUrl: string;
    time: string;
    description: string;
}

export type BandCreateDto = Omit<BandDetailDto, 'id'>;
