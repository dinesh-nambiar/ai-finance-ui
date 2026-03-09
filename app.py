from pydoc import html

from flask import Flask, render_template, request, jsonify
import requests, re, markdown


app = Flask(__name__)

def parse_ai_response(response_text: str):
    #Parse AzureAI respones into html
    return markdown.markdown(response_text)


@app.route('/')
def index():
    # serve the single-page web UI
    return render_template('index.html')


# proxy endpoint so that the browser can call the remote    service
@app.route('/api/process', methods=['POST'])
def proxy_process():
    payload = request.get_json(force=True)
    print(f"tickers: {payload}")
    try:
        r = requests.post('http://192.168.0.2:8000/process', json=payload, timeout=30)
        r.raise_for_status()
    except requests.RequestException as exc:
        print(f"Error occurred while calling remote service: {exc}")
        return jsonify({'error': str(exc)}), 502
    # assume the remote service returns JSON
    try:
        html_response = parse_ai_response(r.text)
        print(f"HTML response size: {len(html_response)}")
        return jsonify({"html": html_response})
    except ValueError:
        # if not JSON just return text
        return r.text, r.status_code, {'Content-Type': 'text/plain'}

if __name__ == '__main__':
    # run the Flask development server on localhost:5000
    app.run(debug=True, host='0.0.0.0', port=5000)
