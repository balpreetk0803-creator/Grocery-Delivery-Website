// =============================
// PRODUCT DATA
// =============================


const products = [

{
id:1,
name:"Fresh Apples",
category:"fruit",
brand:"FreshFarm",
type:"Veg",
price:80,
image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
description:"Fresh organic apples rich in vitamins."
},


{
id:2,
name:"Amul Milk",
category:"dairy",
brand:"Amul",
type:"Veg",
price:60,
image:"https://images.unsplash.com/photo-1550583724-b2692b85b150",
description:"Pure and fresh dairy milk."
},


{
id:3,
name:"Potato Chips",
category:"snacks",
brand:"Nestle",
type:"Veg",
price:40,
image:"https://images.unsplash.com/photo-1585238342024-78d387f4a707",
description:"Crunchy tasty snacks."
},


{
id:4,
name:"Fresh Juice",
category:"beverage",
brand:"FreshFarm",
type:"Veg",
price:120,
image:"https://images.unsplash.com/photo-1544145945-f90425340c7e",
description:"Healthy natural fruit juice."
},


{
id:5,
name:"Detergent Powder",
category:"household",
brand:"FreshFarm",
type:"NonVeg",
price:180,
image:"https://images.unsplash.com/photo-1583947582886-f40ec95dd752",
description:"Powerful cleaning detergent."
}

];



// =============================
// VARIABLES
// =============================


let cart = [];

let selectedProduct = null;




// =============================
// DISPLAY PRODUCTS
// =============================


function displayProducts(items){


const container =
document.getElementById("productContainer");


container.innerHTML="";



items.forEach(product=>{


container.innerHTML += `


<div class="col-lg-3 col-md-6">


<div class="product-card shadow">


<img src="${product.image}"
class="card-img-top">


<div class="card-body text-center">


<h5>${product.name}</h5>


<p class="price">
₹${product.price}
</p>


<button 
class="btn btn-success"
onclick="openModal(${product.id})">

View Details

</button>


</div>


</div>


</div>


`;


});


}




// first load

displayProducts(products);






// =============================
// SEARCH FUNCTION
// =============================


document
.getElementById("searchInput")
.addEventListener("keyup",function(){



let value=this.value.toLowerCase();



let filtered =
products.filter(product=>

product.name
.toLowerCase()
.includes(value)

);



displayProducts(filtered);



});







// =============================
// FILTER FUNCTION
// =============================


function applyFilters(){



let category =
document.getElementById("categoryFilter").value;



let price =
document.getElementById("priceFilter").value;



let brand =
document.getElementById("brandFilter").value;



let type =
document.getElementById("typeFilter").value;





let filtered =
products.filter(product=>{


return (

(category=="all" ||
product.category==category)


&&


(brand=="all" ||
product.brand==brand)


&&


(type=="all" ||
product.type==type)


&&


(price=="all" ||
product.price<=price)


);



});



displayProducts(filtered);


}






document
.querySelectorAll("select")
.forEach(select=>{


select.addEventListener(
"change",
applyFilters
);


});







// =============================
// PRODUCT MODAL
// =============================


function openModal(id){


selectedProduct =
products.find(
product=>product.id==id
);



document
.getElementById("modalTitle")
.innerHTML =
selectedProduct.name;



document
.getElementById("modalImage")
.src =
selectedProduct.image;



document
.getElementById("modalPrice")
.innerHTML =
"₹"+selectedProduct.price;



document
.getElementById("modalDescription")
.innerHTML =
selectedProduct.description;





let modal =
new bootstrap.Modal(
document.getElementById("productModal")
);



modal.show();



}







// =============================
// ADD TO CART
// =============================


document
.getElementById("modalCartBtn")
.addEventListener(
"click",
function(){



let quantity =
Number(
document.getElementById("modalQuantity").value
);



let item =
cart.find(
product=>
product.id==selectedProduct.id
);



if(item){


item.quantity += quantity;


}

else{


cart.push({

...selectedProduct,

quantity:quantity

});


}




updateCart();


});







// =============================
// UPDATE CART
// =============================


function updateCart(){


let cartBox =
document.getElementById("cartItems");


let total=0;



cartBox.innerHTML="";



if(cart.length==0){


cartBox.innerHTML =
"<p>Your cart is empty</p>";


}



cart.forEach(item=>{


total +=
item.price * item.quantity;



cartBox.innerHTML += `


<div class="cart-item">


<div>

<b>${item.name}</b>

<br>

₹${item.price}


</div>



<div>


<button class="btn btn-sm btn-success"
onclick="changeQuantity(${item.id},-1)">
-
</button>



${item.quantity}



<button class="btn btn-sm btn-success"
onclick="changeQuantity(${item.id},1)">
+
</button>



<button class="btn btn-sm btn-danger"
onclick="removeItem(${item.id})">

X

</button>


</div>


</div>



`;



});





document
.getElementById("totalAmount")
.innerHTML =
total;



document
.getElementById("cartCount")
.innerHTML =
cart.length;



}






// =============================
// CHANGE QUANTITY
// =============================


function changeQuantity(id,value){


let item =
cart.find(
product=>product.id==id
);



item.quantity += value;



if(item.quantity<=0){


cart =
cart.filter(
product=>product.id!=id
);


}



updateCart();



}







// =============================
// REMOVE ITEM
// =============================


function removeItem(id){



cart =
cart.filter(
product=>product.id!=id
);



updateCart();


}