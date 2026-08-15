import {useLocation} from "react-router";
import {GetProductAuth} from "../../api/axios.tsx";
import {useState} from "react";
import type {IProduct} from "../Interface/IProduct.tsx";

export const CompProductAuth = () => {
    const location: string = useLocation().state.id
    const [Product, SetProduct] = useState<IProduct>();
    GetProductAuth(location).then((res) => {
        SetProduct(res)
    })
    return (
        <div>
          <p>  {Product && Product.id}</p>
          <p>  {Product && Product.price}</p>
          <p>  {Product && Product.title}</p>

        </div>
    );
};