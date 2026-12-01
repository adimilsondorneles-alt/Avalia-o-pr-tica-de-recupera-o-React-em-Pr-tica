import { useState } from "react";

function ListaDuvidas() {
  const [texto, setTexto] = useState("");
  const [duvidas, setDuvidas] = useState([]);

  function adicionarDuvida() {
    if (texto.trim() === "") {
      alert("Digite uma dúvida!");
      return;
    }

    setDuvidas((anterior) => [
      ...anterior,
      {
        id: crypto.randomUUID(),
        pergunta: texto.trim()
      }
    ]);

    setTexto("");
  }

  return (
    <section id="duvidas">
      <h2>Minhas dúvidas 💡</h2>

      <input
        type="text"
        placeholder="Digite sua dúvida..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button onClick={adicionarDuvida}>
        Adicionar
      </button>

      {duvidas.map((duvida) => (
        <p key={duvida.id}>{duvida.pergunta}</p>
      ))}
    </section>
  );
}

export default ListaDuvidas;