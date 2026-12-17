# Aplikasi Pemesanan PizzaHut

## Tentang Aplikasi

### Fitur utama

Aplikasi ini merupakan aplikasi Command-Line Interface (CLI) pemesanan PizzaHut, di mana _User_ mampu melihat menu yang tersedia berdasarkan katalog, melakukan pemesanan, melakukan checkout, dan melihat daftar transaksi yang sudah pernah dilakukan.

### Teknologi yang digunakan

Aplikasi ini menggunakan JavaScript dengan Built-in Functions/Methods/Objects, serta penggunaan library **_ReadLine_** dari Node.js. Fitur utama aplikasi ini disimpan di dalam objeck **_app_** yang memiliki fitur-fitur pendukung berupa methods _synchronous_ dan _asynchronous_.

## Cara Penggunaan

Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/en) di sistem Anda. Setelah itu, buka terminal dan gunakan kode berikut untuk masuk ke dalam aplikasi CLI.

```sh
node index
```

### Melihat katalog dan memesan makanan

User dapat memilih opsi 1 di daftar menu utama untuk melihat katalog makanan dan minuman yang disediakan PizzaHut. User juga mampu memesan item dengan jumlah yang berbeda-beda, serta menentukan apakah ingin langsung melakukan pembayaran atau memilih menu lainnya. Jika menu yang dipilih sudah pernah dipilih sebelumnya, sistem akan secara otomatis menambah jumlah keduanya.

### Melihat keranjang dan melakukan checkout

Jika User sudah yakin dengan pemesanan yang dilakukan, User mampu melihat daftar pesanan tersebut di menu Keranjang Belanja dengan memilih opsi 2. Di menu ini User dapat melihat nama menu yang dipilih, jumlahnya, harga satuan, serta harga total per menu setelah dikalkulasi dengan jumlah pembelian. Jika sudah pas, User dapat melakukan checkout. Data checkout akan tersimpan di menu Histori Transaksi.

### Melihat histori transaksi

User dapat melihat transaksi apa saja yang pernah dilakukan dengan menekan opsi 3. Di dalamnya User dapat melihat menu apa saja yang dibeli di setiap transaksi bersamaan dengan waktu transaksi terjadi dan total harga yang sudah dikeluarkan.

### Keluar sistem

User dapat keluar dari sistem dengan menekan opsi 4. Seluruh riwayat transaksi dan keranjang belanja akan secara otomatis terhapus.

## Algoritma

1. Pengguna memasuki aplikasi.
2. Pengguna memilih aksi dari opsi yang diberikan.
3. Jika pengguna memasukkan angka 1 di menu awal, maka pengguna akan berpindah ke daftar kategori.
4. Jika pengguna memasukkan angka yang tertera di daftar kategori, maka pengguna akan berpindah ke daftar menu makanan/minuman
5. Jika pengguna memasukkan angka yang tertera di daftar menu makanan/minuman, pengguna dapat memasukkan angka jumlah porsi yang dipesan.
6. Pengguna dapat memilih lanjut memesan atau pindah ke menu awal.
7. Jika pengguna memasukkan angka 2 di menu awal, maka pengguna akan berpindah ke keranjang belanja.
8. Pengguna dapat melakukan checkout di keranjang belanja.
9. Pengguna dapat memilih lanjut ke halaman histori transaksi atau pindah ke menu awal.
10. Jika pengguna memasukkan angka 3 di menu awal, maka pengguna akan berpindah ke halaman histori transaksi.
11. Jika pengguna memasukkan angka 4 di menu awal, maka pengguna akan keluar dari aplikasi.

## Flowchart

```mermaid

flowchart TB

start@{ shape: circle }
stop@{ shape: dbl-circ }

%% process
category@{ shape: rect, label: Display the category list }
cart@{ shape: rect, label: Display the cart items menu }
history@{ shape: rect, label: Display the transaction history menu }
checkout@{ shape: rect, label: Checkout the menu }


%% input
inputMenu@{ shape: lean-r, label: Select the menu }
inputCategory@{ shape: lean-r, label: Select the Category }
inputOrder@{ shape: lean-r, label: Select the item to order }
inputOrderAmount@{ shape: lean-r, label: Input the amount of portion }


%% condition
toCategory@{ shape: diam, label: Input == 1}
toCart@{ shape: diam, label: Input == 2}
toHistory@{ shape: diam, label: Input == 3}
toExit@{ shape: diam, label: Input == 4}
validateCategory@{ shape: diam, label: Validate the user input }
validateItem@{ shape: diam, label: Validate the user input }
validateItemAmount@{ shape: diam, label: Validate the user input }
validateToCart@{ shape: diam, label: To the cart? }
validateToHistory@{ shape: diam, label: To the history? }




start ---> menu ---> inputMenu ---> toCategory
toCategory -- true --> category
toCategory -- false --> toCart
toCart -- true --> cart
toCart -- false --> toHistory
toHistory -- true --> history
toHistory -- false --> toExit
toExit -- true --> stop
toExit -- false --> inputMenu

category ---> inputCategory ---> validateCategory
validateCategory -- true --> inputOrder
validateCategory -- false --> inputCategory

inputOrder ---> validateItem
validateItem -- true --> inputOrderAmount
validateItem -- false --> inputOrder

inputOrderAmount ---> validateItemAmount
validateItemAmount -- true --> validateToCart
validateItemAmount -- false --> inputOrderAmount

validateToCart -- true --> cart
validateToCart -- false --> category

cart ---> checkout ---> validateToHistory
validateToHistory -- true --> history
validateToHistory -- false --> inputMenu

history ---> menu

```
