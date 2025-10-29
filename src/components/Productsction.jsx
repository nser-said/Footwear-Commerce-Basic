'use client'
import React from 'react';
import { useEffect,useState } from 'react';
import Productlist from './Productlist';
import porductApis from '../utils/productApis'

const Productsction = () => {
const [productList, setProductList] = useState([]);

    useEffect(() => {
        getLatesProducts_();

        },[]);
    
    
        const getLatesProducts_ =  () => {
            porductApis.getLatesProducts().then((response) => {
                console.log(response.data.data);
                setProductList(response.data.data);
                
            })
            
        }
    return (
        <div className="px-10 md:px-20 p-5 bg-gray-100">
            <h1 className=' my-4 text-xl'>Our Lastest Products</h1>
           
            <Productlist productList={productList}/>
        </div>
    );
}

export default Productsction;
