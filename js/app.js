const products = [
    {
        name : "T-shirts",
        price : 15000,
        src : "img/product1.jpg"
    },
    {
        name : "blous",
        price : 35000,
        src : "img/product2.jpg"
    },
    {
        name : "black bikini",
        price : 19000,
        src : "img/product3.jpg"
    },
    {
        name : "white bikini",
        price : 26000,
        src : "img/product4.jpg"
    },
    {
        name : "yellow bikini",
        price : 23000,
        src : "img/product5.jpg"
    },
    {
        name : "brown bikini",
        price : 22000,
        src : "img/product6.jpg"
    }
]

const productList = document.getElementById("productList");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const mainImg = document.getElementById("mainImg");

//상품리스트 보여주기
products.forEach((val)=>{
    const productCards = document.createElement("article");
    const productImg = document.createElement("img");
    const productInfo = document.createElement("div");
    const heartBtn = document.createElement("button");
    const productTitle = document.createElement("h4");
    const productPrice = document.createElement("p");

    productImg.setAttribute("src", val.src);
    heartBtn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    productTitle.textContent = val.name;
    productPrice.textContent = val.price.toLocaleString();;

    heartBtn.addEventListener("click", function(){
        saveData(val);
        showBasket();
    });

    productCards.appendChild(productImg);
    productCards.appendChild(productInfo);
    productInfo.classList.add("product-info");

    productInfo.appendChild(productTitle);
    productInfo.appendChild(heartBtn);
    productInfo.appendChild(productPrice);

    productCards.classList.add("product-cards");
    productList.appendChild(productCards);
});

showBasket();

 window.addEventListener("load", () => {
    mainImg.classList.add("show");
});

previousBtn.addEventListener("click", function(){
    changeImg("p");
});

nextBtn.addEventListener("click", function(){
    changeImg("n");
});

//메인 이미지 변경하는 함수
function changeImg(chk){
    mainImg.classList.remove("show");
    const img = mainImg.getAttribute("src");
    let idx = products.findIndex((val)=>val.src===img);
    if(chk==="p"){
        idx = (idx - 1 + products.length) % products.length;
    }else{
        idx = (idx + 1 + products.length) % products.length;
    }
    setTimeout(function() {
        mainImg.setAttribute("src", products[idx].src);
        mainImg.classList.add("show");
    }, 1000);
}

//장바구니에 물건을 담는 함수
function saveData(obj){
    let cart = JSON.parse(sessionStorage.getItem("cartItem")) || [];
    
    const chk = cart.findIndex((val)=>val.name===obj.name);

    //장바구니 동일 물품 담지 못하게
    if(chk!=-1){
        alert("이미 담긴 물품입니다. 다른 물건을 담아주세요");
        return;
    }
    //장바구니 담는 개수 제한
    if(cart.length >= 3){
        alert("장바구니가 다 찼습니다. 담긴 물건을 삭제해주세요");
        return;
    }

    cart.push(obj);
    sessionStorage.setItem("cartItem", JSON.stringify(cart));
}

//장바구니 보여주는 함수
function showBasket(){
    const basketArea = document.getElementById("basketArea");

    let cart = JSON.parse(sessionStorage.getItem("cartItem")) || [];

    basketArea.innerHTML='<p>장바구니</p>';

    let totalPrice = 0;

    //장바구니에 물건이 담겨있을 시
    if(cart.length != 0){
        cart.forEach((val,idx)=>{
            const basketList = document.createElement("div");
            const basketImg = document.createElement("img");
            const deleteBtn = document.createElement("button");
            const productTitle = document.createElement("p");
            const productPrice = document.createElement("p");

            basketImg.setAttribute("src", val.src);
            deleteBtn.innerHTML = '<i class="fa-solid fa-x"></i>';
            productTitle.textContent = val.name;
            productPrice.textContent = val.price.toLocaleString();

            basketList.appendChild(basketImg);
            basketList.appendChild(deleteBtn);
            basketList.appendChild(productTitle);
            basketList.appendChild(productPrice);
            basketList.classList.add("basket-list");
            basketArea.appendChild(basketList);

            //장바구니 삭제 버튼 누를 시
            deleteBtn.addEventListener("click",function(){
                let cart = JSON.parse(sessionStorage.getItem("cartItem")) || [];

                const idToRemove = val.name; // 삭제할 객체 name
                cart = cart.filter(item => item.name !== idToRemove);

                totalPrice -= val.price;
                sessionStorage.setItem("cartItem", JSON.stringify(cart));
                showBasket();
            });

            totalPrice += val.price;
        });
    }

    const totalPriceValue = document.createElement("p");
    totalPriceValue.textContent = `총 합 : ${totalPrice.toLocaleString()} 원`;
    basketArea.appendChild(totalPriceValue);

    //console.log(totalPrice);
}