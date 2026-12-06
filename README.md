# Aplikasi Pemesanan PizzaHut

## Tentang Aplikasi

### Fitur utama

Aplikasi ini merupakan aplikasi Command-Line Interface (CLI) pemesanan PizzaHut, di mana *User* mampu melihat menu yang tersedia berdasarkan katalog, melakukan pemesanan, melakukan checkout, dan melihat daftar transaksi yang sudah pernah dilakukan.

### Teknologi yang digunakan

Aplikasi ini menggunakan JavaScript dengan Built-in Functions/Methods/Objects, serta penggunaan library ***ReadLine*** dari Node.js. Fitur utama aplikasi ini disimpan di dalam objeck ***app*** yang memiliki fitur-fitur pendukung berupa methods *synchronous* dan *asynchronous*.

## Cara Penggunaan

Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/en) di sistem Anda. Setelah itu, buka terminal dan gunakan kode berikut untuk masuk ke dalam aplikasi CLI.

```sh
node index
```

### Melihat katalog dan memesan makanan

User dapat memilih opsi [1] di daftar menu utama untuk melihat katalog makanan dan minuman yang disediakan PizzaHut. User juga mampu memesan item dengan jumlah yang berbeda-beda, serta menentukan apakah ingin langsung melakukan pembayaran atau memilih menu lainnya. Jika menu yang dipilih sudah pernah dipilih sebelumnya, sistem akan secara otomatis menambah jumlah keduanya.

### Melihat keranjang dan melakukan checkout

Jika User sudah yakin dengan pemesanan yang dilakukan, User mampu melihat daftar pesanan tersebut di menu Keranjang Belanja dengan memilih opsi [2]. Di menu ini User dapat melihat nama menu yang dipilih, jumlahnya, harga satuan, serta harga total per menu setelah dikalkulasi dengan jumlah pembelian. Jika sudah pas, User dapat melakukan checkout. Data checkout akan tersimpan di menu Histori Transaksi.

### Melihat histori transaksi 

User dapat melihat transaksi apa saja yang pernah dilakukan dengan menekan opsi [3]. Di dalamnya User dapat melihat menu apa saja yang dibeli di setiap transaksi bersamaan dengan waktu transaksi terjadi dan total harga yang sudah dikeluarkan.

### Keluar sistem

User dapat keluar dari sistem dengan menekan opsi [4]. Seluruh riwayat transaksi dan keranjang belanja akan secara otomatis terhapus.