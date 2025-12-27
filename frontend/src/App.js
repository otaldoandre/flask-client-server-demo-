import { useState } from "react";

//Essa função App é um compenente React. Ela meio que é uma função que retorna HTML.
function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  // Função chamada quando o botão é clicado.
  function send() {// Essa função fetch faz uma request equivalente ao curl
      // A função Fetch retorna uma Promise, ou seja, a função 'promete' que no futuro vai retornar um valor
    fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
        //Aqui, diferente do curl, a mensagem vem do estado do React.
        // Observe o setMessage sendo usado no html (quando o botão é usado - evemtp)
      body: JSON.stringify({ message })
    })
        //
        // Aqui, lemos a resposta recebida do fetch. O .then significa uma ação depois da resposta do Promise.
        // Equivalente a "data = request.get_json()" só que do lado do cliente
        // Rest é uma função anônima (arrow function)! É equivalente a :
        /*
        function(res) {
            return res.json();
        }
         */
      .then(res => res.json())// Res aqui é o objeto de resposta da chamada HTTP de cima. Contém status,
        // headers e body.
        // Depois disso 'rodado' uma Promise é retornada (com os dados do .JSON da chamada HTTP) e
        // será usado no próximo .then abaixo
      .then(data => {
        setResponse(JSON.stringify(data, null, 2));
      });
      // Data aqui é resultado de res.json (o JSON convertido)
      // Atualiza o estado e o  React redesenha a tela.
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Chat React</h1>

      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Digite algo"
      />

      <button onClick={send}>Enviar</button>

      <pre>{response}</pre>
    </div>
  );
}

export default App;
