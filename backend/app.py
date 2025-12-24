from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():

    """
    Função para demonstração da arquitetura client-servidor.

    A request HTTP (POST) para o server 127.0... chega com uma mensagem (parametro) .JSON.
    O conteúdo da mensagem é processado e uma mensagem é enviada devolta ao cliente
    O cliente recebe a mensagem requirida pelo POST.ok

    Comando para teste:
    curl -X POST http://127.0.0.1:5000/chat -H "Content-Type: application/json" -d "{\"message\":\"teste\"}"



    :return: .JSON com o dado da mensagem (ele será printado pelo curl no cmd)
    """
    if not request.is_json:
        return jsonify({"error": "JSON esperado"}), 415

    data = request.get_json()
    user_message = data.get("message", "")

    bot_message = f"Você disse: {user_message}"

    return jsonify({
        "response": bot_message
    })

if __name__ == '__main__':
    app.run(debug=True)

