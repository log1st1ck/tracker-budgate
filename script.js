const i18n = {
    ua: {
        title: "Розумний трекер бюджету",
        placeholderName: "Назва товару",
        placeholderPrice: "Ціна",
        addBtn: "Додати",
        total: "Загальна сума",
        delete: "Видалити",
        alert: "Введіть коректну назву та ціну > 0",
        currency: "₴"
    },
    en: {
        title: "Smart Budget Tracker",
        placeholderName: "Product name",
        placeholderPrice: "Price",
        addBtn: "Add",
        total: "Total amount",
        delete: "Delete",
        alert: "Enter valid name and price > 0",
        currency: "$"
    }
};


let transactions = JSON.parse(localStorage.getItem('budget')) || [];
let currentLang = localStorage.getItem('language') || 'ua';

const btn = document.getElementById('submit-btn');
const historyList = document.getElementById('history-list');

function changeLang(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    document.getElementById('main-title').innerText = i18n[lang].title;
    document.getElementById('product-name').placeholder = i18n[lang].placeholderName;
    document.getElementById('product-price').placeholder = i18n[lang].placeholderPrice;
    document.getElementById('submit-btn').innerText = i18n[lang].addBtn;
    document.getElementById('total-text').innerText = i18n[lang].total;
    document.getElementById('currency-symbol').innerText = i18n[lang].currency;

    render(); 
}
btn.addEventListener('click', () => {
    const nameInput = document.getElementById("product-name");
    const priceInput = document.getElementById("product-price");

    if (nameInput.value.trim() === "" || priceInput.value <= 0) {
        alert(i18n[currentLang].alert);
        return;
    }

    const newTransaction = {
        id: Date.now(),
        name: nameInput.value,
        price: parseFloat(priceInput.value)
    };

    transactions.push(newTransaction);
    saveAndRender();
    
    nameInput.value = "";
    priceInput.value = "";
});

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('budget', JSON.stringify(transactions));
    render();
}

function render() {
    historyList.innerHTML = "";
    let total = 0;

    transactions.forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}: <strong>${item.price.toFixed(2)} ${i18n[currentLang].currency}</strong></span>
            <button class="delete-btn" onclick="deleteTransaction(${item.id})">${i18n[currentLang].delete}</button>
        `;
        historyList.appendChild(li);
        total += item.price;
    });

    document.getElementById('total-amount').innerText = total.toFixed(2);
}


changeLang(currentLang);