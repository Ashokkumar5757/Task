import { createContext, use, useState } from "react";

const ProductContext = createContext();

function ProductProvider({children}){
    const [addtocart,setAddtocart] = useState([]);

    return <ProductProvider.Provider value = {{addtocart,setAddtocart}}>
        {children}
    </ProductProvider.Provider>
}

export default {ProductContext,ProductProvider};