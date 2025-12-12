// Data kata-kata yang akan diketik
const texts = ['Fullstack Developer', 'Web Designer', 'Tech Enthusiast', 'Nature Lover'];

// Mengambil elemen HTML tempat teks akan muncul
const textElement = document.getElementById('typing-text');

let count = 0;      // Indeks kata dalam array texts
let index = 0;      // Indeks huruf dalam kata saat ini
let currentText = ''; 
let letter = '';

// Fungsi utama mengetik
(function type() {
    if (count === texts.length) {
        count = 0; // Reset ke kata pertama jika sudah habis
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    textElement.textContent = letter;

    // Jika satu kata selesai diketik
    if (letter.length === currentText.length) {
        // Tunggu 2 detik sebelum menghapus
        setTimeout(() => {
            deleteText();
        }, 2000); 
    } else {
        // Kecepatan mengetik (semakin kecil semakin cepat)
        setTimeout(type, 100);
    }
})();

// Fungsi untuk menghapus teks
function deleteText() {
    currentText = texts[count];
    letter = currentText.slice(0, --index);
    textElement.textContent = letter;

    // Jika kata sudah terhapus habis
    if (letter.length === 0) {
        count++;
        index = 0;
        // Tunggu 0.5 detik sebelum mengetik kata berikutnya
        setTimeout(type, 500); 
    } else {
        // Kecepatan menghapus
        setTimeout(deleteText, 50);
    }
}