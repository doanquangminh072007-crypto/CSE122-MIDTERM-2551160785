// Bài thi CSE122: viết JavaScript tại đây.
let cart = [];

function formatVND(money) {
  return money.toLocaleString("vi-VN") + " đ";
}

function showCart() {
  let html = "";
  let totalQty = 0;
  let totalMoney = 0;
  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    let money = item.price * item.qty;
    totalQty = totalQty + item.qty;
    totalMoney = totalMoney + money;
    html += `
      <tr>
        <td><img src="${item.img}" alt="${item.name}" width="56" height="40"> ${item.name}</td>
        <td>${formatVND(item.price)}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${i}, -1)">−</button>
          ${item.qty}
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${i}, 1)">+</button>
        </td>
        <td class="fw-bold text-orange">${formatVND(money)}</td>
        <td><button class="btn btn-sm btn-link text-danger" onclick="removeItem(${i})">Xóa</button></td>
      </tr>`;
  }
  if (cart.length === 0) {
    html = `<tr><td colspan="5" class="text-center">Giỏ hàng đang trống.</td></tr>`;
  }
  document.getElementById("cartBody").innerHTML = html;
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotal").textContent = formatVND(totalMoney);
}

function changeQty(i, number) {
  cart[i].qty = cart[i].qty + number;
  if (cart[i].qty === 0) {
    cart.splice(i, 1);
  }
  showCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  showCart();
}

function addItem(button) {
  let card = button.closest(".card");
  let name = card.querySelector("h3").textContent;
  let priceText = card.querySelector(".text-orange").textContent;
  let price = Number(priceText.replace(/\D/g, "")); 
  let img = card.querySelector("img").getAttribute("src");

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      changeQty(i, 1);
      return;
    }
  }
  cart.push({ name: name, price: price, img: img, qty: 1 });
  showCart();
}

let addButtons = document.querySelectorAll(".add-tour");
for (let i = 0; i < addButtons.length; i++) {
  addButtons[i].onclick = function () {
    addItem(addButtons[i]);
  };
}

document.getElementById("clearCart").onclick = function () {
  cart = [];
  showCart();
};

const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.checkValidity()) {
    formStatus.textContent = "Vui lòng kiểm tra lại thông tin.";
    formStatus.className = "mt-2 small fw-semibold text-danger";
    bookingForm.classList.add("was-validated");
  } else if (cart.length === 0) {
    formStatus.textContent = "Vui lòng chọn ít nhất 1 món trước khi đặt hàng.";
    formStatus.className = "mt-2 small fw-semibold text-danger";
  } else {
    formStatus.textContent = "Đặt hàng thành công. Cảm ơn bạn!";
    formStatus.className = "mt-2 small fw-semibold text-success";
    cart = [];
    showCart();
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
  }
});
showCart(); 