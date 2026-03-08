# AI Finance UI

Simple Flask-based web UI that allows a user to enter up to 25 stock ticker symbols, send them to a backend analysis API, and display the results in six distinct boxes.

## Features

- Add / delete ticker symbols dynamically
- Limit to 25 tickers
- Send button forwards list to remote API (proxied through local server)
- Results displayed in boxes: Summary, Stock Price Analysis, Financial Data, Balance Sheet and Cash Flows, Sector and Industry Analysis, Risk Governance and Analyst Recommendations

## Requirements

- Python 3.8+
- `pip install -r requirements.txt`

## Running

```bash
# from workspace root
python app.py
```

Navigate to `http://localhost:5000` in your browser.

The UI will POST to `/api/process`, which forwards to `http://192.168.0.2:8000/process`.

## Notes

The remote API is expected to accept JSON payload of the form `{ "tickers": ["AAPL", "MSFT"] }` and reply with a JSON object containing keys matching the six boxes. If the remote service returns plain text, it will be displayed as-is.
