export enum FagylaltFajta {
    Vanilia = "Vanília", Csokolade = "Csokoládé", Pisztacia = "Pisztácia"
}

export interface Jegkrem {
    fajta: FagylaltFajta;
    ar: number;
    mennyiseg: number;
}