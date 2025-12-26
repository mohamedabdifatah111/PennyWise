// --- State Management (LocalStorage) ---
let transactions = JSON.parse(localStorage.getItem('transactions')) || [
    { id: 1, vendor: 'Netflix', amount: 15.99, status: 'completed' },
    { id: 2, vendor: 'Apple Store', amount: 120.00, status: 'pending' }
];

// --- Selectors ---
const list = document.getElementById('transaction-list');
const form = document.getElementById('transactionForm');
const modal = document.getElementById('modalOverlay');

// --- Functions ---
function updateUI() {
    list.innerHTML = '';
    let total = 0;

    transactions.forEach(t => {
        total += parseFloat(t.amount);
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div>
                <p><strong>${t.vendor}</strong></p>
                <span class="status ${t.status}">${t.status}</span>
            </div>
            <span class="amount" style="color: #ef4444">-$${t.amount}</span>
        `;
        list.appendChild(item);
    });

    document.getElementById('total-expenses').innerText = `$${total.toFixed(2)}`;
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// --- Event Listeners ---
form.onsubmit = (e) => {
    e.preventDefault();
    const newTx = {
        id: Date.now(),
        vendor: document.getElementById('vendorInput').value,
        amount: document.getElementById('amountInput').value,
        status: document.getElementById('statusInput').value
    };
    transactions.unshift(newTx);
    updateUI();
    modal.classList.remove('active');
    form.reset();
};

// Nav Click Handling
document.querySelectorAll('.nav-links li').forEach(li => {
    li.onclick = () => {
        document.querySelectorAll('.nav-links li').forEach(n => n.classList.remove('active'));
        li.classList.add('active');
        document.getElementById('page-title').innerText = li.getAttribute('data-page').toUpperCase();
    };
});

// Modal Toggles
document.getElementById('openModal').onclick = () => modal.classList.add('active');
document.getElementById('closeModal').onclick = () => modal.classList.remove('active');

// Initialize
updateUI();