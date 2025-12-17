const navbarLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
  // Toggle mobile menu visibility
  document.body.classList.toggle("show-mobile-menu");
});

// Close menu when the close button is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());

// Close menu when nav link is clicked
navbarLinks.forEach((link) => {
  link.addEventListener("click", () => menuOpenButton.click());
});

/* Initializing Swiper */
let swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // Pagination bullets
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  /* Responsive breakpoints */
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
let cart = [];
let total = 0;

function addToCart(name, price) {
  const item = { id: Date.now(), name, price };
  cart.push(item);
  total += price;
  updateCart();
}

function removeFromCart(id) {
  const itemIndex = cart.findIndex(item => item.id === id);
  if (itemIndex > -1) {
    total -= cart[itemIndex].price;
    cart.splice(itemIndex, 1);
    updateCart();
  }
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} - ₹${item.price}</span>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">❌</button>
    `;
    cartList.appendChild(li);
  });

  document.getElementById("total-price").innerText = total;
}
document.getElementById("placeOrderBtn").addEventListener("click", function () {

  if (cart.length === 0) {
    alert("❌ Your cart is empty!");
    return;
  }

  let orderItems = "";
  cart.forEach(item => {
    orderItems += `${item.name} - ₹${item.price}\n`;
  });

  let orderId = "ANS" + Math.floor(Math.random() * 100000);
  let customerEmail = prompt("Enter your email for order confirmation:");

  if (!customerEmail) {
    alert("Email is required!");
    return;
  }

  let templateParams = {
    to_email: customerEmail,
    customer_name: "Valued Customer",
    order_items: orderItems,
    total_price: total,
    order_id: orderId
  };

  emailjs.send(
    "service_shfas0e",   
    "template_b7excmr",  
    templateParams
  ).then(
    function () {
      alert("✅ Order placed successfully!\nConfirmation email sent.");

      // Clear cart
      cart = [];
      total = 0;
      updateCart();

      // Redirect
      window.location.href = "thankyou.html";
    },
    function (error) {
      alert("❌ Failed to place order");
      console.error(error);
    }
  );
});