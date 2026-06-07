const API_URL = "https://script.google.com/macros/s/AKfycbycaebHyw1fimBDWHAPtAXCa2INrwzjQZL7frMU07EHkVvMAIsRaUmxWA_1hG9BN0p3/exec";

async function loadProduk() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const container = document.getElementById("produk-container");

        container.innerHTML = "";

        data.forEach(item => {
            const waLink = `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(item.pesan)}`;

            container.innerHTML += `
                <div class="produk-box">
                    <div class="produk-image">
                        <img src="${item.gambar}" alt="${item.nama_produk}">
                    </div>

                    <div class="produk-info">
                        <span class="produk-tag">
                            Produk Unggulan
                        </span>

                        <h3>${item.nama_produk}</h3>

                        <p>${item.deskripsi}</p>

                        <div class="harga">
                            Rp${Number(item.harga).toLocaleString('id-ID')}
                        </div>

                        <a href="${waLink}" target="_blank">
                            <button>Pesan via WhatsApp</button>
                        </a>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
    }
}

loadProduk();