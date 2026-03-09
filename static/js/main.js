// manage ticker list up to 25 entries
const maxTickers = 25;
const tickerListEl = document.getElementById('ticker-list');
const addTickerBtn = document.getElementById('add-ticker');
const sendBtn = document.getElementById('send-button');

// add initial empty ticker input
window.addEventListener('DOMContentLoaded', () => {
    tickerListEl.appendChild(createTickerItem());
});

function createTickerItem(value = '') {
    const li = document.createElement('li');
    const input = document.createElement('input');
    input.type = 'text';
    input.value = value;
    input.placeholder = 'Ticker symbol';
    input.classList.add('ticker-input');
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(input);
    li.appendChild(deleteBtn);
    return li;
}

addTickerBtn.addEventListener('click', () => {
    const currentCount = tickerListEl.querySelectorAll('li').length;
    if (currentCount >= maxTickers) {
        alert(`Maximum of ${maxTickers} tickers reached`);
        return;
    }
    tickerListEl.appendChild(createTickerItem());
});

sendBtn.addEventListener('click', async () => {
    const inputs = tickerListEl.querySelectorAll('.ticker-input');
    const tickers = Array.from(inputs)
        .map(i => i.value.trim().toUpperCase())
        .filter(t => t);

    if (tickers.length === 0) {
        alert('Please add at least one ticker');
        return;
    }

    try {
        const response = await fetch('/api/process', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ tickers })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const html = await response.json();
        // we now render markdown on the client; marked.js has been loaded
        function render(id, md) {
            const el = document.getElementById("Stock Insights")
            el.innerHTML = marked.parse(md || '');
        }

        render('Stock Insights', html['html']);
        
    } catch (err) {
        console.error(err);
        alert('Error contacting API: ' + err.message);
    }
});
