// Bài thi CSE122: viết JavaScript tại đây.
let cart = [];
const cartBody = document.querySelector("#cartBody");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + " đ";
}

function updateCart() {
  cartBody.innerHTML = "";
  let totalQty = 0;
  let totalMoney = 0;
  if (cart.length === 0) {
    cartBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-secondary py-3">Giỏ hàng đang trống.</td>
      </tr>`;
  } else {
    cart.forEach((item, index) => {
      const lineTotal = item.price * item.qty;
      totalQty += item.qty;
      totalMoney += lineTotal;
    });
  }
}

document.querySelector("#clearCart").addEventListener("click", () => {
  cart = [];
  updateCart();
});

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
    updateCart();
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
  }
});