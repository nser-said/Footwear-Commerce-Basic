"use client";

import productApis from "../../../utils/productApis";
import React, { useEffect, useState } from "react";
import { useParams, usePathname } from "next/navigation"; 
import Breadcumb from "../../../components/Breadcumb";
import ProductBanner from "./_components/ProductBanner";
import ProductInfo from "./_components/ProductInfo";
import Productlist from "../../../components/Productlist";
function ProductDetails() {
  const path = usePathname();
   const params = useParams(); 
  const { productid } = params;

  const [productDetails, setProductDetails] = useState({});
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    if (productid) {
      getProductById_();
    }
  }, [productid]);

  const getProductById_ = () => {
    productApis.getProductById(productid).then((res) => {
      console.log("product item ", res.data.data);
      setProductDetails(res.data.data);
      getProductListByCategory(res.data.data);
    });
  };

  const getProductListByCategory = (product) => {
    productApis.getProductByCategory(product.attributes.category).then(
      (res) => {
        console.log(res?.data?.data);
        setProductList(res?.data?.data);
      }
    );
  };

  return (
    <div className="px-10 py-8 md:px-28">
    <Breadcumb path={path}/>
      <div className="grid justify-around grid-cols-1 gap-5 mt-10 sm:gap-8 sm:grid-cols-2">
        <ProductBanner product={productDetails} />
        <ProductInfo product={productDetails} />
      </div>

      <div>
        <h2 className="mt-24 mb-4 text-xl">Similar Products</h2>
          <Productlist productList={productList}/>
      </div>
    </div>
  );
}

export default ProductDetails;
