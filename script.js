let parent = document.getElementById("parent");

let narxlar = document.getElementById("total");
fetch("https://fakestoreapi.com/products?limit=10")
  .then((response) => {
    return response.json();
  })
  .then((res) => {
    console.log(res);
    renderData(res);
  });
let products = [];
function renderData(data) {
  data.forEach((item) => {
    let div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
                
                <img width="100%" src="${item.image}" alt="${item.title}" />
                <h2>${item.title}</h2>
                <p>${item.description}</p>
               
                <span>$${item.price}</span>
                
            
            `;

    let button = document.createElement("button");
    button.textContent = "Sotib olish";
    button.addEventListener("click", () => addcount(item));
    div.appendChild(button);
    parent.appendChild(div);
  });
}
function addcount(product) {
  narxlar.innerHTML = "";
  alert("Sizning savatchangizga mahsulot qo'shildi");
  products.push(product);

  console.log(products);

  products.map((item) => {
    let p = document.createElement("p");
    p.textContent = item.title;
    narxlar.appendChild(p);
  });

  let total = products.reduce((total, item) => {
    total += item.price;
    return total;
  }, 0);
  let span = document.createElement("span");
  span.textContent = total;
  narxlar.appendChild(span);
}
