
function CardConceito({
    id,
    titulo,
    explicacao,
    exemplo,
    revisado,
    alternarRevisao
  }) {
    return (
      <article className={`card ${revisado ? "revisado" : ""}`}>
  
        <div className="card-cabecalho">
          <h3>{titulo}</h3>
  
          {revisado && (
            <span className="selo">✓ Revisado</span>
          )}
        </div>
  
        <p>{explicacao}</p>
  
        <div className="exemplo">
          <strong> Exemplo prático</strong>
          <p>{exemplo}</p>
        </div>
  
        <button
          className={revisado ? "btn-revisado" : "btn"}
          onClick={() => alternarRevisao(id)}
        >
          {revisado
            ? "Desmarcar revisão"
            : "Marcar como revisado"}
        </button>
  
      </article>
    );
  }
  
  export default CardConceito;
  