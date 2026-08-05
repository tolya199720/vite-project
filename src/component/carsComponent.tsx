import {useEffect, useState} from "react";
import type {Icars} from "../component/Icars.ts";
import {GetCars} from "../services/servisAPI.tsx";

export const CarsComponent = () => {
    const [cars, SetCars] = useState<Icars[]>()
    useEffect(() => {
        GetCars().then((data) => {
            SetCars(data.data);
        });
    }, []);

    return (
        <span>{cars && cars.map((cars) => {
            return (<div> {cars.brand} {cars && cars.id}</div>)
        })}</span>
    )
}