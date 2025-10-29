'use client';
import React, { useContext } from 'react';
import {AlertOctagon, BadgeCheck, Router, ShoppingCart} from 'lucide-react';
import SkeletonProductInfo from './SkeletonProductInfo';
import {useUser} from '@clerk/nextjs';
import {useRouter} from 'next/navigation';
 import CartApis from '../../../../utils/CartApis';
 import {CartContext} from '../../../../context/CartContext';
const ProductInfo = ({product}) => {
    const {user}=useUser();
   const router= useRouter();
   const {cart, setCart} = useContext(CartContext);
 const handlAddToCart = () => {
if (!user) {
router.push('/sign-in');
}else{
    const data = {
        data: {
        username: user.fullName,
        Email: user.primaryEmailAddress.emailAddress,
        products: [product?.id],
        }
      
    };
    CartApis.addToCart(data).then((res) => {
        
            console.log('Product added to cart:', res);
            
            setCart(prevCart => [...prevCart, 
                {
                    id: res?.data?.data?.id,
                    product,
                   
                }
            ]);
        })
        .catch((err) => {
            console.error('Error adding product to cart:', err);
            alert('Failed to add product to cart');
        });
}
    }
    return (
        <div>
            {product?.id ? (
                <div>
                    <h1 className='text-[20px]'>{product?.attributes?.title}</h1>
                    <h2 className='text-[15px] text-gray-400'>{product?.attributes?.category}</h2>
                    <h2 className='text-[15px] mt-4'>{product?.attributes?.description[0]?.children[0]?.text}</h2>
                    <h2 className='text-[12px] text-gray-500 mt-4 flex gap-2'>{product?.attributes?.instant ? <BadgeCheck className='text-green-400 h-5 w-5'/> : <AlertOctagon/>}Eligible for instant delivery </h2>
                    <h2 className='text-[33px] mt-4 text-[#00968a]'>$ {product?.attributes?.price}</h2>
                    <button onClick={()=>handlAddToCart()} className='flex gap-2 p-3 text-white bg-[#00968a] hover:bg-teal-600 rounded-lg'><ShoppingCart/>Add To Cart</button>
                </div>
            ) : (
                <SkeletonProductInfo />
            )}
        </div>
    );
};
export default ProductInfo;