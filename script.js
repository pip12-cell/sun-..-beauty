function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("من فضلك املأ كل البيانات");
    } else {
        alert("تم تسجيل الدخول بنجاح (تجريبي)");
    }
}


const container = document.getElementById("productsContainer");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>

    <p class="price">${product.price} جنيه</p>
    <p>القطعة: ${product.quantity}</p>

    <button>أضف للسلة</button>
  `;

  container.appendChild(card);
});