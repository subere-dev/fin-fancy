// Fin & Fancy shop: click a fish card to check it, buy it, or buy a tank.
// Uses browser popups only, so the page design stays the same.
(function () {
  const tanks = [
    { name: "Small tank (20 L)", price: 450 },
    { name: "Medium tank (60 L)", price: 1200 },
    { name: "Large tank (120 L)", price: 2500 }
  ];
  const KEY = "finFancyCart";

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  function total() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function add(name, price, qty) {
    const found = cart.find(item => item.name === name);
    if (found) found.qty += qty;
    else cart.push({ name, price, qty });
    save();
    alert(`Added ${qty} x ${name}\nCart total: ₱${total()}`);
  }

  function cartText() {
    if (!cart.length) return "Your cart is empty.";
    const lines = cart.map(i => `${i.qty} x ${i.name} = ₱${i.qty * i.price}`);
    return `${lines.join("\n")}\n\nTotal: ₱${total()}`;
  }

  // Returns a whole number from 1 to max, or null if cancelled or invalid
  function ask(message, max) {
    const answer = prompt(message);
    if (answer === null) return null;
    const number = Number(answer);
    if (Number.isInteger(number) && number >= 1 && number <= max) return number;
    alert(`Please enter a whole number from 1 to ${max}.`);
    return null;
  }

  function buyTank() {
    const list = tanks.map((t, i) => `${i + 1}. ${t.name} - ₱${t.price}`).join("\n");
    const choice = ask(`Choose a tank:\n${list}`, tanks.length);
    if (choice) add(tanks[choice - 1].name, tanks[choice - 1].price, 1);
  }

  function checkout() {
    if (!cart.length) return alert("Your cart is empty.");
    if (confirm(`${cartText()}\n\nPlace this order?`)) {
      cart = [];
      save();
      alert("Thank you! Your order has been placed.");
    }
  }

  function showStock(card) {
    if (card.dataset.stock === undefined) return;
    const stock = Number(card.dataset.stock);
    const tag = document.createElement("span");
    tag.className = "stock";
    if (stock === 0) {
      tag.textContent = "Sold out";
      tag.classList.add("out");
      card.classList.add("sold-out");
    } else if (stock <= 5) {
      tag.textContent = `Only ${stock} left`;
      tag.classList.add("low");
    } else {
      tag.textContent = "In stock";
      tag.classList.add("in");
    }
    card.querySelector(".card-img").appendChild(tag);
  }

  function openFish(card) {
    const text = selector => card.querySelector(selector).textContent.trim();
    const name = text(".fish-name");
    const price = Number(text(".price").replace(/[^\d]/g, ""));
    const stock = Number(card.dataset.stock ?? 50);
    if (stock === 0) return alert(`Sorry, ${name} is sold out.`);
    const meta = [...card.querySelectorAll(".fish-meta li")]
      .map(li => li.textContent.trim()).join(", ");

    const choice = ask(
      `${name} - ₱${price}\n${text(".fish-info")}\n${meta}\n\n` +
      "1. Buy this fish\n2. Buy a tank\n3. View cart\n4. Checkout\n5. Empty cart", 5);

    if (choice === 1) {
      const inCart = (cart.find(item => item.name === name) || { qty: 0 }).qty;
      const left = Math.min(50, stock - inCart);
      if (left <= 0) return alert(`You already have all ${stock} of the ${name} in your cart.`);
      const qty = ask(`How many ${name}? (1 to ${left})`, left);
      if (qty) add(name, price, qty);
    } else if (choice === 2) {
      buyTank();
    } else if (choice === 3) {
      alert(cartText());
    } else if (choice === 4) {
      checkout();
    } else if (choice === 5 && confirm("Remove everything from your cart?")) {
      cart = [];
      save();
    }
  }

  document.querySelectorAll(".fish-card").forEach(card => {
    showStock(card);
    card.style.cursor = "pointer";
    card.tabIndex = 0; 
    card.addEventListener("click", () => openFish(card));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter") openFish(card);
    });
  });
})();