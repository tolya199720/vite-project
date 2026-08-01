import type {IProductsResponse} from "../components/IProducts.tsx"
const url = import.meta.env.VITE_MAIN_API;

export const GetProduct = async (pg: string):Promise<IProductsResponse> => {

    return (await fetch(url+"?skip="+pg).then(res => res.json()))
}
