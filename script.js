const nomorWhatsApp = "6287823241079"
const linkShopeeToko = "https://s.shopee.co.id/80ElTWvBhV?share_channel_code=1"
const linkInstagram = "https://www.instagram.com/kavera_crochet"

const produk = [
    {
        id: 101,
        nama: "Bucket Hat Curly",
        kategori: "aksesoris",
        harga: 171500,
        deskripsi: "Topi rajut bermotif warna-warni dengan tepi bergelombang.",
        gambar: "images/bucket-hat.jpg",
        shopee: "https://id.shp.ee/DsqWXmMt"
    },
    {
        id: 102,
        nama: "Peci Habib",
        kategori: "aksesoris",
        harga: 85000,
        deskripsi: "Peci rajut dengan motif belah ketupat yang rapi.",
        gambar: "images/peci-habib.jpg",
        shopee: "https://id.shp.ee/aywsvQHG"
    },
    {
        id: 103,
        nama: "Boneka Goofy",
        kategori: "boneka",
        harga: 624000,
        deskripsi: "Boneka rajut dengan detail pakaian berwarna cerah.",
        gambar: "images/boneka-goofy.jpg",
        shopee: "https://id.shp.ee/darnJxR1"
    },
    {
        id: 104,
        nama: "Tas HP Kodok",
        kategori: "tas",
        harga: 336000,
        deskripsi: "Tempat ponsel berbentuk kodok yang lucu.",
        gambar: "images/tas-kodok.jpg",
        shopee: "https://id.shp.ee/ExokUTXd"
    },
    {
        id: 105,
        nama: "Tempat Parfum Rajut",
        kategori: "aksesoris",
        harga: 50000,
        deskripsi: "Wadah parfum mungil berhias bunga.",
        gambar: "images/tempat-parfum.jpg",
        shopee: "https://id.shp.ee/wjkGBvwG"
    },
    {
        id: 106,
        nama: "Sleeper Rajut",
        kategori: "fashion",
        harga: 147000,
        deskripsi: "Alas kaki rajut yang hangat.",
        gambar: "images/sleeper.jpg",
        shopee: "https://id.shp.ee/ASS2MsWA"
    },
    {
        id: 107,
        nama: "Blossom Bag Rajut",
        kategori: "tas",
        harga: 245000,
        deskripsi: "Tas rajut mungil dengan motif bunga.",
        gambar: "images/blossom-bag.jpg",
        shopee: "https://id.shp.ee/v47QTFxw"
    },
    {
        id: 108,
        nama: "Owl Bag",
        kategori: "tas",
        harga: 98000,
        deskripsi: "Tas selempang berbentuk burung hantu.",
        gambar: "images/owl-bag.jpg",
        shopee: "https://id.shp.ee/nDyobWRV"
    },
    {
        id: 109,
        nama: "Cardigan Cantik Rajut",
        kategori: "fashion",
        harga: 816000,
        deskripsi: "Cardigan rajut bernuansa ungu dan kuning.",
        gambar: "images/cardigan.jpg",
        shopee: "https://id.shp.ee/wh8q14LP"
    },
    {
        id: 110,
        nama: "Tas Kavera",
        kategori: "tas",
        harga: 315000,
        deskripsi: "Tas rajut berhias rumbai yang elegan.",
        gambar: "images/tas-kavera.jpg",
        shopee: "https://id.shp.ee/ABHgCMoC"
    },
    {
        id: 111,
        nama: "Tas Rajut Granny",
        kategori: "tas",
        harga: 405000,
        deskripsi: "Tas motif granny square hitam dan putih.",
        gambar: "images/tas-granny.jpg",
        shopee: "https://id.shp.ee/taNzFjja"
    }
];

let keranjang = JSON.parse(localStorage.getItem("kaferaKeranjang")) || [];
// Buang isi keranjang dari data produk lama
keranjang = keranjang.filter(x => produk.some(p => p.id === x.id));

function rupiah(n) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(n);
}

function wa(pesan) {
    return "https://wa.me/" + nomorWhatsApp + "?text=" + encodeURIComponent(pesan);
}

function simpan() {
    localStorage.setItem("kaferaKeranjang", JSON.stringify(keranjang));
    updateCount();

    if (document.getElementById("cartList")) {
        renderCart();
    }
}

function updateCount() {
    const el = document.getElementById("bagCount");

    if (el) {
        el.textContent = keranjang.reduce((s, x) => s + x.jumlah, 0);
    }
}

// Membuat 1 kartu produk (dipakai di halaman produk dan beranda)
function buatKartu(p) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
        <a class="product-photo" href="${p.shopee}" target="_blank" rel="noopener">
            <img src="${p.gambar}" alt="${p.nama}" onerror="this.style.opacity='.15'">
        </a>
        <div class="product-info">
            <span class="category">${p.kategori}</span>
            <h3><a href="${p.shopee}" target="_blank" rel="noopener">${p.nama}</a></h3>
            <p>${p.deskripsi}</p>
            <strong class="price">${rupiah(p.harga)}</strong>
            <div class="product-actions">
                <button class="add-btn" onclick="addToBag(${p.id})">+ Shopping Bag</button>
                <a class="buy-btn" href="${p.shopee}" target="_blank" rel="noopener">Beli di Shopee</a>
            </div>
        </div>
    `;

    return card;
}

// Halaman produk: tampilkan semua / sesuai filter kategori
function renderProducts(filter = "semua") {
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    grid.innerHTML = "";

    produk
        .filter(p => filter === "semua" || p.kategori === filter)
        .forEach(p => grid.appendChild(buatKartu(p)));
}

// Beranda: 3 produk rekomendasi (Tas Kavera, Cardigan Cantik Rajut, Bucket Hat Curly)
const idRekomendasi = [110, 109, 101];

function renderRekomendasi() {
    const grid = document.getElementById("recommendGrid");

    if (!grid) return;

    grid.innerHTML = "";

    idRekomendasi.forEach(id => {
        const p = produk.find(x => x.id === id);
        grid.appendChild(buatKartu(p));
    });
}

// Beranda: kategori produk
const kategoriProduk = [
    { key: "tas", nama: "Tas", gambar: "images/tas-kavera.jpg" },
    { key: "fashion", nama: "Fashion", gambar: "images/cardigan.jpg" },
    { key: "aksesoris", nama: "Aksesoris", gambar: "images/bucket-hat.jpg" },
    { key: "boneka", nama: "Boneka", gambar: "images/boneka-goofy.jpg" }
];

function renderKategori() {
    const grid = document.getElementById("categoryGrid");

    if (!grid) return;

    grid.innerHTML = "";

    kategoriProduk.forEach(k => {
        const jumlah = produk.filter(p => p.kategori === k.key).length;

        const kartu = document.createElement("a");
        kartu.className = "category-card";
        kartu.href = "produk.html?kategori=" + k.key;

        kartu.innerHTML = `
            <div class="category-photo">
                <img src="${k.gambar}" alt="${k.nama}" onerror="this.style.opacity='.15'">
            </div>
            <h3>${k.nama}</h3>
            <p>${jumlah} produk</p>
        `;

        grid.appendChild(kartu);
    });
}

// Cerita Kami: kelas merajut (tombol diarahkan ke WhatsApp)
const kelas = [
    {
        nama: "Kelas Dasar Merajut",
        level: "Pemula",
        icon: "✿",
        deskripsi: "Mengenal alat, jenis benang, dan teknik dasar crochet dari nol."
    },
    {
        nama: "Kelas Aksesoris Mini",
        level: "Pemula",
        icon: "♡",
        deskripsi: "Membuat aksesoris kecil seperti bunga rajut atau gantungan sederhana."
    },
    {
        nama: "Kelas Tas Rajut",
        level: "Menengah",
        icon: "✧",
        deskripsi: "Belajar merangkai pola dan membentuk tas rajut yang rapi."
    }
];

function renderKelas() {
    const grid = document.getElementById("classGrid");

    if (!grid) return;

    grid.innerHTML = "";

    kelas.forEach(k => {
        const pesan = "Halo Kak Vera, saya ingin bertanya tentang " + k.nama + " dan jadwal yang tersedia.";

        const kartu = document.createElement("article");
        kartu.className = "class-card";

        kartu.innerHTML = `
            <span class="class-icon">${k.icon}</span>
            <span class="category">${k.level}</span>
            <h3>${k.nama}</h3>
            <p>${k.deskripsi}</p>
            <a class="btn" href="${wa(pesan)}" target="_blank" rel="noopener">TANYAKAN JADWAL ↗</a>
        `;

        grid.appendChild(kartu);
    });
}

// Banner berjalan ke samping
let slideIndex = 0;
let timerSlide;

function showSlide(n) {
    const slides = document.getElementById("slides");

    if (!slides) return;

    const total = slides.children.length;

    if (n >= total) n = 0;
    if (n < 0) n = total - 1;

    slideIndex = n;
    slides.style.transform = "translateX(-" + (n * 100) + "%)";

    document.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === n);
    });
}

function startSlider() {
    timerSlide = setInterval(() => showSlide(slideIndex + 1), 4000);
}

function initSlider() {
    const slider = document.getElementById("slider");

    if (!slider) return;

    const dots = document.getElementById("dots");
    const total = document.getElementById("slides").children.length;

    for (let i = 0; i < total; i++) {
        const d = document.createElement("button");
        d.className = "dot";
        d.addEventListener("click", () => showSlide(i));
        dots.appendChild(d);
    }

    document.getElementById("prevBtn").addEventListener("click", () => showSlide(slideIndex - 1));
    document.getElementById("nextBtn").addEventListener("click", () => showSlide(slideIndex + 1));

    // berhenti saat kursor di atas banner
    slider.addEventListener("mouseenter", () => clearInterval(timerSlide));
    slider.addEventListener("mouseleave", startSlider);

    showSlide(0);
    startSlider();
}

function addToBag(id) {
    const p = produk.find(x => x.id === id);
    const found = keranjang.find(x => x.id === id);

    if (found) {
        found.jumlah++;
    } else {
        keranjang.push({
            id: p.id,
            nama: p.nama,
            harga: p.harga,
            jumlah: 1
        });
    }

    simpan();
    showToast(p.nama + " berhasil ditambahkan ke shopping bag.");

    // angka di tombol Shopping Bag "membal" sebagai umpan balik
    document.querySelectorAll(".bag-count").forEach(c => {
        c.classList.remove("bump");
        void c.offsetWidth;
        c.classList.add("bump");
    });
}

// Notifikasi mengambang pengganti alert()
function showToast(pesan, tipe) {
    let wrap = document.getElementById("toastWrap");

    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "toastWrap";
        wrap.setAttribute("aria-live", "polite");
        document.body.appendChild(wrap);
    }

    const toast = document.createElement("div");
    toast.className = "toast" + (tipe === "info" ? " toast-info" : "");

    const icon = document.createElement("span");
    icon.className = "toast-icon";
    icon.textContent = tipe === "info" ? "i" : "✓";

    const teks = document.createElement("span");
    teks.textContent = pesan;

    toast.append(icon, teks);
    wrap.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");
        toast.addEventListener("transitionend", () => toast.remove(), { once: true });
    }, 2800);
}

function changeQty(id, delta) {
    const item = keranjang.find(x => x.id === id);

    if (!item) return;

    item.jumlah += delta;

    if (item.jumlah <= 0) {
        keranjang = keranjang.filter(x => x.id !== id);
    }

    simpan();
}

function removeItem(id) {
    keranjang = keranjang.filter(x => x.id !== id);
    simpan();
}

function renderCart() {
    const list = document.getElementById("cartList");

    if (!list) return;

    list.innerHTML = "";

    if (keranjang.length === 0) {
        list.innerHTML = `
            <div class="empty">
                Shopping bag kamu masih kosong.
                <br><br>
                <a class="btn" href="produk.html">JELAJAHI PRODUK</a>
            </div>
        `;
    }

    let total = 0;

    keranjang.forEach(x => {
        total += x.harga * x.jumlah;

        const row = document.createElement("div");
        row.className = "cart-row";

        row.innerHTML = `
            <div>
                <strong>${x.nama}</strong>
                <div class="muted">${rupiah(x.harga)} / produk</div>
            </div>
            <div class="cart-right">
                <div class="qty">
                    <button onclick="changeQty(${x.id},-1)" aria-label="Kurangi jumlah">−</button>
                    <span>${x.jumlah}</span>
                    <button onclick="changeQty(${x.id},1)" aria-label="Tambah jumlah">+</button>
                </div>
                <strong class="line-total">${rupiah(x.harga * x.jumlah)}</strong>
                <button class="remove-btn" onclick="removeItem(${x.id})" aria-label="Hapus ${x.nama}" title="Hapus">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>
                </button>
            </div>
        `;

        list.appendChild(row);
    });

    const totalEl = document.getElementById("cartTotal");

    if (totalEl) {
        totalEl.textContent = rupiah(total);
    }
}

function checkout() {
    if (!keranjang.length) {
        showToast("Shopping bag masih kosong.", "info");
        return;
    }

    let pesan = "Halo Kak Vera, saya ingin menanyakan pesanan Kavera Crochet:\n";
    let total = 0;

    keranjang.forEach(x => {
        pesan += "\n- " + x.nama + " (" + x.jumlah + " x " + rupiah(x.harga) + ")";
        total += x.harga * x.jumlah;
    });

    pesan += "\n\nPerkiraan subtotal: " + rupiah(total) + "\nMohon konfirmasi ketersediaan dan ongkir. Terima kasih.";

    window.open(wa(pesan), "_blank");
}

// Animasi muncul saat di-scroll. Elemen yang dibuat JS belakangan (kartu produk, kategori, kelas)
// ikut terdaftar lewat MutationObserver, jadi tetap muncul setelah filter diganti.
function initReveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const selektor = ".section-head, .product-card, .category-card, .class-card, .type-card, .faq-card, " +
        ".info-card, .contact-card, .form-card, .testimonial-card, .value-card, .benefit, .split-copy, " +
        ".split-photo, .cta-band, .cart-panel, .product-tools, .footer";

    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add("in");
            io.unobserve(e.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    function daftar(root) {
        const list = root.matches && root.matches(selektor) ? [root] : [];
        list.push(...root.querySelectorAll(selektor));

        list.forEach(el => {
            if (el.classList.contains("reveal")) return;

            // jeda bertahap antar saudara (kartu dalam satu grid muncul berurutan)
            const urut = [...el.parentElement.children].filter(c => c.matches(selektor)).indexOf(el);
            el.style.setProperty("--d", Math.min(urut, 5) * 90 + "ms");
            el.classList.add("reveal");

            if (el.classList.contains("split-photo")) el.classList.add("from-left");
            if (el.classList.contains("split-copy")) el.classList.add("from-right");

            io.observe(el);
        });
    }

    daftar(document.body);

    new MutationObserver(muts => muts.forEach(m =>
        m.addedNodes.forEach(n => { if (n.nodeType === 1) daftar(n); })
    )).observe(document.body, { childList: true, subtree: true });
}

// Garis oren di menu meluncur dari posisi halaman sebelumnya (disimpan di sessionStorage)
function initNavIndicator() {
    const nav = document.getElementById("mainNav");
    const aktif = nav && nav.querySelector("a.active");

    if (!aktif) return;

    const garis = document.createElement("span");
    garis.className = "nav-indicator";
    nav.appendChild(garis);

    const taruh = (kiri, lebar) => {
        garis.style.width = lebar + "px";
        garis.style.transform = "translateX(" + kiri + "px)";
    };

    const sekarang = () => ({ kiri: aktif.offsetLeft, lebar: aktif.offsetWidth });
    let dari = null;

    try { dari = JSON.parse(sessionStorage.getItem("navPos")); } catch (e) { /* abaikan */ }

    const tujuan = sekarang();

    // kunjungan pertama atau layar sempit (menu tersembunyi): langsung di tempat
    if (!dari || !dari.lebar || !nav.offsetWidth) {
        taruh(tujuan.kiri, tujuan.lebar);
    } else {
        taruh(dari.kiri, dari.lebar);
        void garis.offsetWidth;
        garis.classList.add("meluncur");
        requestAnimationFrame(() => taruh(tujuan.kiri, tujuan.lebar));
    }

    // posisi 0 berarti menu sedang tersembunyi (layar sempit): jangan disimpan
    const simpanPos = p => { if (p.lebar) sessionStorage.setItem("navPos", JSON.stringify(p)); };

    simpanPos(tujuan);

    window.addEventListener("resize", () => {
        garis.classList.remove("meluncur");
        const p = sekarang();
        taruh(p.kiri, p.lebar);
        simpanPos(p);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    updateCount();
    renderCart();
    renderRekomendasi();
    renderKategori();
    renderKelas();
    initSlider();

    // Kalau dari beranda membawa ?kategori=tas, langsung tampilkan kategori itu
    let kategoriAktif = "semua";

    if (location.search.indexOf("kategori=") !== -1) {
        kategoriAktif = location.search.split("kategori=")[1];
    }

    renderProducts(kategoriAktif);

    document.querySelectorAll(".filter").forEach(b => {
        b.classList.toggle("active", b.dataset.filter === kategoriAktif);
    });

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const menu = document.getElementById("menuBtn");

    if (menu) {
        menu.addEventListener("click", () =>
            document.getElementById("mainNav").classList.toggle("show")
        );
    }

    document.querySelectorAll(".nav a").forEach(a => {
        if (a.dataset.page === location.pathname.split("/").pop()) {
            a.classList.add("active");
        }
    });

    document.querySelectorAll(".filter").forEach(b =>
        b.addEventListener("click", () => {
            document.querySelectorAll(".filter").forEach(x =>
                x.classList.remove("active")
            );

            b.classList.add("active");
            renderProducts(b.dataset.filter);
        })
    );

    initReveal();
    initNavIndicator();

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", checkout);
    }

    const custom = document.getElementById("customLink");

    if (custom) {
        custom.href = wa("Halo Kak Vera, saya ingin berdiskusi tentang custom order Kavera Crochet.");
    }

    const contact = document.getElementById("waContact");

    if (contact) {
        contact.href = wa("Halo Kavera Crochet, saya ingin bertanya.");
    }

    const classLink = document.getElementById("classLink");

    if (classLink) {
        classLink.href = wa("Halo Kak Vera, saya ingin bertanya tentang kesempatan kelas belajar merajut tanpa biaya dan jadwal yang tersedia.");
    }

    const shop = document.getElementById("shopeeContact");

    if (shop) {
        shop.href = linkShopeeToko;
    }

    const ig = document.getElementById("igContact");

    if (ig) {
        ig.href = linkInstagram;
    }

    const formCustom = document.getElementById("customForm");

    if (formCustom) {
        formCustom.addEventListener("submit", e => {
            e.preventDefault();

            const pesan = "Halo Kak Vera, saya ingin custom order Kavera Crochet.\n\n" +
                "Nama: " + document.getElementById("namaCustom").value + "\n" +
                "Jenis produk: " + document.getElementById("jenisCustom").value + "\n" +
                "Warna: " + document.getElementById("warnaCustom").value + "\n" +
                "Ukuran: " + document.getElementById("ukuranCustom").value + "\n" +
                "Ide: " + document.getElementById("ideCustom").value;

            window.open(wa(pesan), "_blank");
        });
    }

    const formKontak = document.getElementById("contactForm");

    if (formKontak) {
        formKontak.addEventListener("submit", e => {
            e.preventDefault();

            const pesan = "Halo Kavera Crochet, saya " + document.getElementById("namaKontak").value +
                ".\nTopik: " + document.getElementById("topikKontak").value +
                "\n\n" + document.getElementById("pesanKontak").value;

            window.open(wa(pesan), "_blank");
        });
    }
});
