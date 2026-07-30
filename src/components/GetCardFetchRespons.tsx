import type {ICart} from "./ICard.tsx";

export interface GetCardFetchRespons {
    cards:ICart[],
    total:number,
    limit:number,
    skip:number,
}