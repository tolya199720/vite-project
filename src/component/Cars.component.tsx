import {useEffect, useState} from "react";
import type {ICar} from "./ICar.ts";
import {Car} from "./Car.component.tsx";
import {getCars} from "../services/CarServise.tsx";

export const CarsComponent =() => {

    const [cars,setCars] =useState<ICar[]>([])

        useEffect(()=>{
            getCars().then(value=>setCars(value))

    },[])

    return (
        <div className="flex flex-col items-center justify-center" >
            {cars.map((cars, key) => (<Car props={cars} key={key}/>))}
        </div>


    );
};