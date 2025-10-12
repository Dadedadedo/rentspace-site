// Tiny demo data for "Collections"
const items = [
  { id: 1, name: "Ivory Satin Dress", pricePerDay: 120, img: "https://picsum.photos/seed/dress/400/300" },
  { id: 2, name: "Pearl Clutch", pricePerDay: 60, img: "https://picsum.photos/seed/bag/400/300" },
  { id: 3, name: "Black Heels 39", pricePerDay: 80, img: "https://picsum.photos/seed/heels/400/300" },
  { id: 4, name: "Silk Scarf", pricePerDay: 40, img: "https://picsum.photos/seed/scarf/400/300" }
];

const grid = document.getElementById("collectionGrid");
grid.innerHTML = items.map(x => `
  <article class="item">
    <img alt="${x.name}" src="${x.img}">
    <div class="pad">
      <div>
        <div>${x.name}</div>
        <div class="muted">฿${x.pricePerDay}/day</div>
      </div>
      <button onclick="selectItem(${x.id})">Rent</button>
    </div>
  </article>
`).join("");

let selectedItemId = null;
window.selectItem = (id) => {
  selectedItemId = id;
  alert("Selected: " + items.find(i => i.id === id).name);
};

// Simple booking + local profile storage
const start = document.getElementById("startDate");
const end = document.getElementById("endDate");
const result = document.getElementById("bookResult");
document.getElementById("bookBtn").onclick = () => {
  if (!selectedItemId) return alert("Pick an item first.");
  if (!start.value || !end.value) return alert("Select dates.");
  const days = (new Date(end.value) - new Date(start.value)) / (1000*60*60*24) || 0;
  if (days <= 0) return alert("Return date must be after pick-up date.");
  const item = items.find(i => i.id === selectedItemId);
  const cost = item.pricePerDay * days;
  result.textContent = `Booked ${item.name} for ${days} day(s). Estimated cost: ฿${cost}.`;
};

// Profile (saved to browser only)
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const saved = document.getElementById("profileSaved");

const loadProfile = () => {
  const p = JSON.parse(localStorage.getItem("rs_profile") || "{}");
  if (p.email) email.value = p.email;
  if (p.phone) phone.value = p.phone;
};
loadProfile();

document.getElementById("saveProfile").onclick = () => {
  localStorage.setItem("rs_profile", JSON.stringify({ email: email.value, phone: phone.value }));
  saved.textContent = "Saved locally.";
};

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("ctaOpenShop").onclick = () => location.href = "#open-a-shop";
