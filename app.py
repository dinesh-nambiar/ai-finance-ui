from flask import Flask, render_template, request, jsonify
import requests, re

app = Flask(__name__)

def parse_ai_response(response_text: str) -> dict:
    """
    Parse an AI response into a dictionary keyed by headings (#).
    Example:
    # Intro
    Some text
    # Market Trends
    More text
    """
    # Split by headings starting with #
    sections = re.split(r'(^### )', response_text, flags=re.MULTILINE)
    sections = [s.strip() for s in sections if s.strip()]

    structured = {}
    for section in sections:
        lines = section.split("\n", 1)
        heading = lines[0].lstrip("#").strip()
        content = lines[1:] if len(lines) > 1 else ""
        _content = []
        if heading != "":
            for line in content:
                line = line.replace("**", "")
                line = line.replace("####", "\n")
                line = line.replace("---", "")
                line = line.strip()
                if line != "":
                    _content.append(line)
            structured[heading] = "\n".join(_content)
    return structured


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
        print(f"Received response from remote service:{len(r.text)} characters")
        structured_response = parse_ai_response(r.text)
        return jsonify(structured_response)
    except ValueError:
        # if not JSON just return text
        return r.text, r.status_code, {'Content-Type': 'text/plain'}

if __name__ == '__main__':
    # run the Flask development server on localhost:5000
    app.run(debug=True, host='0.0.0.0', port=5000)
