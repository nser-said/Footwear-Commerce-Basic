import React from 'react';
import Image from 'next/image';
const ProductBanner = ({product}) => {
    return (
        <div>
            {product?.attributes?.images?.data[0]?.attributes?.url?
     <Image  
        src={product?.attributes?.images?.data[0]?.attributes?.url}
         alt='ProductBanner'
         width={400} 
         height={400} 
        className="rounded-lg shadow-lg "
         property 
         />
            :
            

            <div className='h-[400px] w-[400px] bg-slate-200 rounded-lg animate-pulse '>

            </div>
            
            }
   
        </div>
    );
}

export default ProductBanner;