// =======================
// DATA MENU + GAMBAR ASLI HD
// =======================
const menu = [
    { name: "Espresso", price: 15000, img: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13" },
    { name: "Americano", price: 18000, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
    { name: "Cappuccino", price: 22000, img: "https://cdn.shopify.com/s/files/1/0669/0966/7619/files/americano-coffee-in-white-cup-crema-on-wood-table-wrexham-bean.webp?v=1745258094" },
    { name: "Latte", price: 24000, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
    { name: "Mocha", price: 26000, img: "https://midwestniceblog.com/wp-content/uploads/2024/11/easy-white-mocha.jpg" },
    { name: "Caramel Macchiato", price: 28000, img: "https://copykat.com/wp-content/uploads/2021/08/Starbucks-Caramel-Macchiato-Pin-3.jpg" },
    { name: "Vanilla Latte", price: 25000, img: "https://www.organizedisland.com/wp-content/uploads/2023/08/Easy-Vanilla-Latte-Recipe-Starbucks-Coffee-Copycat.jpg" },
    { name: "Es Kopi Susu", price: 20000, img: "https://media.istockphoto.com/id/916169950/id/foto/es-kopi-susu-di-atas-meja-kayu-minuman-dingin-di-musim-panas.jpg?s=1024x1024&w=is&k=20&c=lVjR1FmNAzinqC_ogCeAl_bCSRAW2cbnkuJ0D0laAVQ=" },
    { name: "Es Kopi Gula Aren", price: 23000, img: "https://market-resized.envatousercontent.com/photodune.net/EVA/TRX/90/b6/9e/d0/39/v1_E11/E11887YX.jpg?auto=format&q=94&mark=https%3A%2F%2Fassets.market-storefront.envato-static.com%2Fwatermarks%2Fphoto-260724.png&opacity=0.2&cf_fit=contain&w=590&h=885&s=e2f1ba71f99ff866413a8be19b69e68b849b9daf5cbe85e5183d89f6c5c4ba90" },
    { name: "Cold Brew", price: 27000, img: "https://www.simplyrecipes.com/thmb/7zYXgL4vpOhXfa04v7_vPO4Dv84=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Cold-Brew-Coffee-LEAD-6-896c6872ac3e421ca4d88f29b528b349.jpg" }
];

let cart = [];
const menuContainer = document.getElementById("menuContainer");


// =======================
// GENERATE MENU
// =======================
menu.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("menu-item");

    card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>Rp ${item.price.toLocaleString()}</p>
        <button onclick="addToCart(${index})">Tambah ke Keranjang</button>
    `;

    menuContainer.appendChild(card);
});


// =======================
// TAMBAH KE KERANJANG
// =======================
function addToCart(i) {
    cart.push(menu[i]);
    updateCart();
}


// =======================
// UPDATE KERANJANG
// =======================
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        const row = document.createElement("p");
        row.innerHTML = `
            ${item.name} — Rp ${item.price.toLocaleString()}
            <span class="delete-item" onclick="removeItem(${index})">Hapus</span>
        `;
        cartItems.appendChild(row);
        total += item.price;
    });

    document.getElementById("totalPrice").textContent = total.toLocaleString();

    // WA LINK
    const waNumber = "083856302510"; // Ganti nomor Anda
    let waText = "Halo, saya ingin memesan:%0A";

    cart.forEach(p => {
        waText += `• ${p.name} (Rp ${p.price.toLocaleString()})%0A`;
    });

    waText += `%0ATotal: Rp ${total.toLocaleString()}`;

    document.getElementById("waLink").href =
        `https://wa.me/${waNumber}?text=${waText}`;
}


// =======================
// HAPUS ITEM SATU PER SATU
// =======================
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


// =======================
// HAPUS SEMUA PESANAN
// =======================
document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
});


// =======================
// DARK MODE TOGGLE
// =======================
document.getElementById("themeSwitch").addEventListener("change", () => {
    document.body.classList.toggle("dark");
});
