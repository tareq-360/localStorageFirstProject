const manageProduct=()=>{
    console.log("Add Button Clicked");
    const productEl=document.getElementById("product");
    const quantityEl=document.getElementById("quantity");
    const product=productEl.value;
    const quantity=parseInt(quantityEl.value);
    
    console.log(`${product} = ${quantity}`);
    displayList(product,quantity);
    addProductToCard(product,quantity);
    productEl.value="";
    quantityEl.value="";
}

const displayList=(pro,qun)=>{
    const ul=document.getElementById("productList");
    const newEl=document.createElement("li");
    newEl.innerHTML=`${pro} : ${qun}`;
    ul.append(newEl);
}

const getCart=()=>{
    let cart={};
    const cartJSON=localStorage.getItem('cart');
    if(cartJSON){
        cart=JSON.parse(cartJSON);
    }
    return cart;
}

const addProductToCard=(product,quantity)=>{
    const cart=getCart();
    if(cart[product]){
        cart[product]=cart[product]+quantity;
    }
    else{
        cart[product]=quantity;
    }
    
    console.log("cart ",cart)
    const cartJSON=JSON.stringify(cart);
    localStorage.setItem('cart',cartJSON);
    
}

const displayProductFromLocalStorage=()=>{
    const cart=getCart();
    for(const product in cart){
        const qunt=cart[product];
        displayList(product,qunt);
    }
}
displayProductFromLocalStorage();