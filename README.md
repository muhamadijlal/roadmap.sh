# roadmap.sh Projects

Repository ini berisi hasil pengerjaan project-project dari [roadmap.sh/projects](https://roadmap.sh/projects).

Repository: https://github.com/muhamadijlal/roadmap.sh

Project URL:

- folder.info: https://roadmap.sh/projects/nodejs-folder-info
- file.counter: https://roadmap.sh/projects/nodejs-file-counter
- github.profile.details: https://roadmap.sh/projects/nodejs-github-profile-details
- json.formatter: https://roadmap.sh/projects/nodejs-json-formatter
- env.checker: https://roadmap.sh/projects/nodejs-env-checker
- task.tracker: https://roadmap.sh/projects/task-tracker
- github.user.activity: https://roadmap.sh/projects/github-user-activity
- expense.tracker: https://roadmap.sh/projects/expense-tracker
- numbering.guessing.game: https://roadmap.sh/projects/number-guessing-game
- unit.converter: https://roadmap.sh/projects/unit-converter
- personal.blog: https://roadmap.sh/projects/personal-blog
- weather.api: https://roadmap.sh/projects/weather-api-wrapper-service
- bloggin.platform.api: https://roadmap.sh/projects/blogging-platform-api
- todo.list.api: https://roadmap.sh/projects/todo-list-api

## Daftar Project

| Project | Deskripsi |
| --- | --- |
| [folder.info](./folder.info) ([project page](https://roadmap.sh/projects/nodejs-folder-info)) | CLI Node.js untuk menampilkan informasi folder: path, jumlah file, dan jumlah sub-folder. |
| [file.counter](./file.counter) ([project page](https://roadmap.sh/projects/nodejs-file-counter)) | CLI Node.js untuk menghitung jumlah baris, kata, dan karakter dari sebuah file teks. |
| [github.profile.details](./github.profile.details) ([project page](https://roadmap.sh/projects/nodejs-github-profile-details)) | CLI Node.js untuk menampilkan detail profil publik pengguna GitHub: nama, username, URL profil, jumlah repo publik, dan followers. |
| [json.formatter](./json.formatter) ([project page](https://roadmap.sh/projects/nodejs-json-formatter)) | CLI Node.js untuk membaca file JSON, memvalidasinya, lalu menampilkannya dalam format rapi (indentasi 2 spasi). |
| [env.checker](./env.checker) ([project page](https://roadmap.sh/projects/nodejs-env-checker)) | CLI Node.js untuk memeriksa apakah environment variable yang disebutkan sudah di-set, dan menampilkan yang belum. |
| [task.tracker](./task.tracker) ([project page](https://roadmap.sh/projects/task-tracker)) | CLI Node.js untuk mengelola daftar task: tambah, ubah, hapus, tandai in-progress/done, dan tampilkan berdasarkan status. Data disimpan di file JSON. |
| [github.user.activity](./github.user.activity) ([project page](https://roadmap.sh/projects/github-user-activity)) | CLI Node.js untuk menampilkan aktivitas publik terbaru seorang pengguna GitHub (push, issue, pull request, star, dll.) dari GitHub API, dengan event yang sama digabung beserta jumlahnya. |
| [expense.tracker](./expense.tracker) ([project page](https://roadmap.sh/projects/expense-tracker)) | CLI Node.js untuk mencatat pengeluaran: tambah, lihat daftar, hapus, dan ringkasan total (keseluruhan atau per bulan). Data disimpan di file JSON. |
| [numbering.guessing.game](./numbering.guessing.game) ([project page](https://roadmap.sh/projects/number-guessing-game)) | CLI Node.js berupa game tebak angka 1-100 dengan tiga level kesulitan (Easy, Medium, Hard), petunjuk lebih besar/kecil di setiap tebakan, dan opsi main lagi. |
| [unit.converter](./unit.converter) ([project page](https://roadmap.sh/projects/unit-converter)) | Aplikasi web untuk konversi satuan panjang, berat, dan suhu. Backend Express menyediakan endpoint `POST /api/convert`, frontend memakai React (Vite + Tailwind CSS). |
| [personal.blog](./personal.blog) ([project page](https://roadmap.sh/projects/personal-blog)) | Aplikasi web blog pribadi (Express + EJS). Pengunjung bisa membaca artikel, sedangkan admin (Basic Auth) bisa menambah, mengubah, dan menghapus artikel. Artikel disimpan sebagai file JSON. |
| [weather.api](./weather.api) ([project page](https://roadmap.sh/projects/weather-api-wrapper-service)) | API cuaca Node.js (Express) yang membungkus Visual Crossing: endpoint `GET /weather/:city` mengembalikan kondisi saat ini dan prakiraan 7 hari. Hasil di-cache di Redis agar permintaan berulang tidak memanggil API asli, dan dilindungi rate limiting. |
| [bloggin.platform.api](./bloggin.platform.api) ([project page](https://roadmap.sh/projects/blogging-platform-api)) | REST API Node.js (Express + MySQL) untuk platform blog pribadi: tambah, lihat, ubah (`PATCH`), dan hapus post, serta pencarian dengan `?term=` pada title, content, dan category. Dilengkapi validasi request, penanganan error terpusat, dan migrasi database lewat `npm run migrate`. |
| [todo.list.api](./todo.list.api) ([project page](https://roadmap.sh/projects/todo-list-api)) | REST API Node.js (Express + MySQL + Knex) untuk daftar todo dengan autentikasi: registrasi dan login (bcrypt + JWT), serta CRUD todo yang hanya bisa diakses pemiliknya, dengan pagination dan filter status. Dilengkapi validasi request (zod), penanganan error terpusat, dan migrasi database lewat `npm run migrate`. |

Setiap project berada di foldernya masing-masing dan memiliki `README.md` sendiri yang menjelaskan cara instalasi dan penggunaan.

## Catatan

Project-project ini dikerjakan sebagai latihan mengikuti roadmap dan ide project dari [roadmap.sh](https://roadmap.sh/projects).
