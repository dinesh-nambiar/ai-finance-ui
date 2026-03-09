# AI Finance UI

Simple Flask-based web UI that allows a user to enter up to 25 stock ticker symbols, send them to a backend analysis API, and display the results in a set of boxes. The API returns an Azure‑formatted markdown response; the frontend splits that text into eight sections and renders each with a client‑side markdown parser for a clean presentation.

## Features

- Add / delete ticker symbols dynamically
- Limit to 25 tickers
- Send button forwards list to remote API (proxied through local server)
- Results displayed in boxes; eight markdown sections are mapped as follows:
  * **Summary** ("Conclusion")
  * **Stock Performance**
  * **Revenue**
  * **EBITDA Margins**
  * **Sector and Industry Insights**
  * **Risk Governance** (combines "Risk Metrics" and "Risk Considerations for Investors")
  * **Investment Recommendations**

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

The remote API is expected to accept JSON payload of the form `{ "tickers": ["AAPL", "MSFT"] }` and reply with a JSON object containing markdown text under headings such as `"Conclusion"`, `"Stock Performance"`, etc. The local server will parse those headings and forward a JSON object where each value is the raw section markdown. The frontend then uses marked.js to convert markdown to HTML. If the remote service returns plain text instead of markdown, the raw text will still be shown.
