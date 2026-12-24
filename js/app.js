// Bài thi CSE122: viết JavaScript tại đây.
let cart = [];
const bookingForm = document.querySelector("#bookingForm");
const formStatus = document.querySelector("#formStatus");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault(); 
  if (!bookingForm.checkValidity()) {
    formStatus.textContent = "Vui lòng kiểm tra lại thông tin.";
    formStatus.className = "mt-2 small fw-semibold text-danger";
    bookingForm.classList.add("was-validated"); 
  } else if (cart.length === 0) {
    formStatus.textContent = "Vui lòng chọn ít nhất 1 tour trước khi đặt.";
    formStatus.className = "mt-2 small fw-semibold text-danger";
  } else {
    formStatus.textContent = "Đặt tour thành công. Cảm ơn bạn!";
    formStatus.className = "mt-2 small fw-semibold text-success";
    cart = [];
    updateCart();
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
  }
});