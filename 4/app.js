const container = document.querySelector("#container")
console.log(container);


const items = [
    { title: "Telefon", price: "500$", img: "https://mini-io-api.texnomart.uz/catalog/product/3592/359281/213511/9cb6e5fb-e78c-4a2b-b95f-cc2cc2107b2e.png" },
    { title: "IPAD", price: "700$", img: 'https://minapi.beemarket.uz/prod-media/productImages/1780915267Rq284JB2HcNB.webp' },
    { title: "Noutbuk", price: "1000$", img: "https://mini-io-api.texnomart.uz/catalog/product/3567/356752/195421/9ec2e0b7-86d7-48f5-8474-5dbdd620e7c1.webp" }
];


items.forEach((val) => {
    container.innerHTML += `
    
    <div class="div">
       <div>
        <img src="${val.img}" alt=""/>
       </div>
       
       <h2>
          ${val.title}
       </h2>
       
       <p>
          ${val.price}
       </p>
    </div>
    `
})