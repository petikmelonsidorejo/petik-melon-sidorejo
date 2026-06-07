function pesanProduk(produk){

const nomor = "895341280505";

const pesan =
`Halo, saya ingin memesan:

Produk : ${produk}

Nama :
Jumlah :
Alamat :

Mohon informasi ketersediaan dan harga.`;

const url =
`https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

window.open(url, "_blank");

}