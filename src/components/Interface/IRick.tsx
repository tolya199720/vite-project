export interface ICharactersResponse {
    info: IInfo;
    results: ICharacter[];
}

export interface IInfo {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

export interface ICharacter {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;

    origin: ICharacterLocation;
    location: ICharacterLocation;

    image: string;
    episode: string[];
    url: string;
    created: string;
}

export interface ICharacterLocation {
    name: string;
    url: string;
}