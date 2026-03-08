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

        const data = await response.json();
        // expecting data to contain keys matching box ids
        document.querySelector('#summary p').textContent = data['Conclusion'] || '';
        document.querySelector('#stock-analysis p').textContent = data['Stock Performance'] || '';
        document.querySelector('#revenue p').textContent = data['Revenue'] || '';
        document.querySelector('#ebitda p').textContent = data['EBITDA Margins'] || '';
        document.querySelector('#sector-industry p').textContent = data['Sector and Industry Insights'] || '';
        document.querySelector('#risk-governance p').textContent = data['Risk Metrics'] || '';
        document.querySelector('#investment-recommendations p').textContent = data['Investment Recommendations'] || '';
    } catch (err) {
        console.error(err);
        alert('Error contacting API: ' + err.message);
    }
});
