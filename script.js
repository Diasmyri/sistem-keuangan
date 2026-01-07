const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Mengambil data dari localStorage atau set jadi array kosong jika tidak ada
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Fungsi untuk menambah transaksi
function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Harap isi keterangan dan jumlah');
    return;
  }

  const inputAmount = +amount.value;

  // --- LOGIKA VALIDASI SALDO ---
  // 1. Hitung saldo saat ini
  const currentBalance = transactions.reduce((acc, item) => (acc += item.amount), 0);

  // 2. Cek jika ini pengeluaran (angka negatif) dan melebihi saldo
  if (inputAmount < 0 && Math.abs(inputAmount) > currentBalance) {
    alert(`Transaksi gagal! Saldo tidak mencukupi. \nSaldo saat ini: Rp ${currentBalance.toLocaleString()}`);
    return; // Berhenti di sini, tidak menambah transaksi
  }
  // -----------------------------

  const transaction = {
    id: Math.floor(Math.random() * 100000000),
    text: text.value,
    amount: inputAmount
  };

  transactions.push(transaction);
  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();

  text.value = '';
  amount.value = '';
}


// Tambah transaksi ke daftar tampilan (DOM)
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? '-' : '+';
  const item = document.createElement('li');

  item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
  item.innerHTML = `
    ${transaction.text} <span>${sign}Rp ${Math.abs(transaction.amount).toLocaleString()}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
  `;

  list.appendChild(item);
}

// Update saldo, pemasukan, dan pengeluaran
function updateValues() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1);

  balance.innerText = `Rp ${total.toLocaleString()}`;
  money_plus.innerText = `+Rp ${income.toLocaleString()}`;
  money_minus.innerText = `-Rp ${expense.toLocaleString()}`;
}

// Hapus transaksi berdasarkan ID
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
}

// Simpan data ke LocalStorage
function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Jalankan aplikasi
function init() {
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();
form.addEventListener('submit', addTransaction);