import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'next/link';
const Cart = () => {
      const { cart,setCart } = useContext(CartContext);
      console.log("Cart contents:", cart);

    return (
      
            <div
  className="h-[300px] w-[320px] bg-gray-100 z-10 rounded-md border shadow-sm absolute mx-10 right-10 top-10 p-5 overflow-auto"
  aria-modal="true"
  role="dialog"
  tabIndex="-1"
>
  <button className="absolute end-4 top-4 text-gray-600 transition hover:scale-110">
    <span className="sr-only">Close cart</span>

    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="size-5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  </button>

  <div className="mt-4 space-y-6">
    <ul className="space-y-4">
{ cart?.map((item) => (
  <li key={item.id}  className="flex items-center gap-4">
        <img
          src={item?.product?.attributes?.images?.data[0]?.attributes?.url}
          alt="image cart"
          className="size-16 rounded-sm object-cover"
        />

        <div>
          <h3 className="text-sm text-gray-900 line-clamp-1">  {item?.product?.attributes?.title || "No title"}</h3>

          <dl className="mt-0.5 space-y-px text-[10px] text-gray-600">
            <div>
              <dt className="inline">category : </dt>
              <dt className="inline">{item?.product?.attributes?.category}</dt>
              
            </div>

            <div>
              <dt className="inline">price : </dt>
              <dt className="inline">{item?.product?.attributes?.price}</dt>
               
            </div>
          </dl>
        </div>
      </li>
))}

    
        


    </ul>

    <div className="space-y-4 text-center">
      <a  href="/cart" className="block rounded-sm border border-gray-600 px-5 py-3 text-sm text-gray-600 transition hover:ring-1 hover:ring-gray-400" >  View my cart ({cart.length})</a>

      <a
        href="/chackout"
        className="block rounded-sm bg-gray-700 px-5 py-3 text-sm text-gray-100 transition hover:bg-gray-600"
      >
        Checkout
      </a>

      <a
        href="#"
        className="inline-block text-sm text-gray-500 underline underline-offset-4 transition hover:text-gray-600"
      >
        Continue shopping
      </a>
    </div>
  </div>
</div>
        
    );
}

export default Cart;
