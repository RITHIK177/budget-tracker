const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');
const category = document.getElementById('category');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

form.addEventListener('submit', addTransaction);

function addTransaction(e){
    e.preventDefault();
    if(text.value.trim() === '' || amount.value.trim() === '') return;
    const transaction = {id:Date.now(), text:text.value, amount:+amount.value, type:type.value, category:category.value};
    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();
    form.reset();
}

function renderTransactions(filter='all'){
    list.innerHTML = '';
    let income=0, expense=0;
    let filtered = transactions.filter(t => filter==='all' ? true : t.type===filter);
    filtered.forEach(t=>{
        const li = document.createElement('li');
        li.className = t.type==='income'?'income-item':'expense-item';
        li.innerHTML = `${t.text} <span class="badge">${t.category}</span> <span>${t.type==='income'?'+':'-'}$${t.amount.toFixed(2)}</span> <button class="delete-btn" onclick="removeTransaction(${t.id})">x</button>`;
        list.appendChild(li);
        t.type==='income'?income+=t.amount:expense+=t.amount;
    });
    balance.innerText = `$${(income-expense).toFixed(2)}`;
    money_plus.innerText = `+$${income.toFixed(2)}`;
    money_minus.innerText = `-$${expense.toFixed(2)}`;
    renderChart(income,expense);
}

function removeTransaction(id){
    transactions = transactions.filter(t=>t.id!==id);
    updateLocalStorage();
    renderTransactions();
}

function updateLocalStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function filterTransactions(type){
    renderTransactions(type);
}

function renderChart(income, expense){
    const ctx = document.getElementById('myChart').getContext('2d');
    if(window.myChart) window.myChart.destroy();
    window.myChart = new Chart(ctx,{
        type:'bar',
        data:{
            labels:['Income','Expense'],
            datasets:[{label:'Amount', data:[income,expense], backgroundColor:['green','red']}]
        },
        options:{responsive:true, plugins:{legend:{display:false}}}
    });
}

renderTransactions();
