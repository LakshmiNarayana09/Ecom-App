
import { useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";
import  type {Product} from '../types/product'

function useProducts(){

    const[products, setProducts] = useState<Product[]>([]);
    const[loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(()=>{
        const fetchProducts = async () =>{
            try{
                setLoading(true);

                const data = await getProducts();
                setProducts(data);
            }catch(error){
                setError("Failed to fetch products");
            }finally{
                setLoading(false)
            };
        };
        fetchProducts();
    },[]);

    return {products,loading,error};
}

export default useProducts;