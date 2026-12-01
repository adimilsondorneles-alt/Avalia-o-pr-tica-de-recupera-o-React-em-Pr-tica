
import { useState } from "react";
import Header from "./componentes/Header";
import CardConceito from "./componentes/CardConceito";
import ListaDuvidas from "./componentes/ListaDuvidas";
import "./App.css";

const conceitos = [
  {
    id: 1,
    titulo: "Git e GitHub",
    explicacao: "Git controla as versões do código. GitHub armazena projetos online. Commit registra alterações, push envia alterações e branch cria uma linha de desenvolvimento.",
    exemplo: "Enviar um projeto para o GitHub usando git push."
  },
  {
    id: 2,
    titulo: "Node.js e npm",
    explicacao: "Node.js permite executar JavaScript fora do navegador. npm gerencia pacotes e dependências.",
    exemplo: "Usar npm install para instalar as dependências."
  },
  {
    id: 3,
    titulo: "React e JSX",
    explicacao: "React é uma biblioteca JavaScript para criar interfaces. JSX permite escrever estruturas parecidas com HTML dentro do JavaScript.",
    exemplo: "Criar uma página usando elementos JSX."
  },
  {
    id: 4,
    titulo: "Componentes e props",
    explicacao: "Componentes são partes reutilizáveis da interface. Props permitem enviar informações de um componente para outro.",
    exemplo: "Enviar o título de um card por meio de props.",
    erro: "Escrever o nome de um componente com letra minúscula.",
    correcao: "Usar a primeira letra maiúscula, como CardConceito."
  },
  {
    id: 5,
    titulo: "Estado e Hooks",
    explicacao: "useState permite guardar informações e atualizar a interface quando o estado muda.",
    exemplo: "Criar um contador de conteúdos revisados.",
    erro: "Alterar uma variável sem atualizar o estado.",
    correcao: "Usar o setter do useState para atualizar o valor."
  },
  {
    id: 6,
    titulo: "Eventos e validação",
    explicacao: "Eventos permitem executar ações do usuário. trim() remove espaços do início e do final de uma string.",
    exemplo: "Usar onClick para adicionar uma dúvida.",
    erro: "Escrever onClick chamando a função imediatamente.",
    correcao: "Usar onClick={() => minhaFuncao()} para executar no clique."
  },
  {
    id: 7,
    titulo: "Listas e imutabilidade",
    explicacao: "map() percorre arrays e cria elementos. A imutabilidade evita modificar diretamente o estado anterior.",
    exemplo: "Exibir vários cards usando map().",
    erro: "Criar elementos de uma lista sem key.",
    correcao: "Adicionar uma key estável, como o ID de cada elemento."
  },
  {
    id: 8,
    titulo: "Arquitetura web",
    explicacao: "Frontend é a parte visual. Backend cuida da lógica do servidor. API permite comunicação entre sistemas. localStorage guarda dados no navegador. SPA atualiza a interface sem recarregar páginas completas. PWA oferece recursos de aplicação web instalável.",
    exemplo: "Criar um site React que guarda informações no localStorage."
  }
];

function App() {
  const [revisados, setRevisados] = useState([]);

  function alternarRevisao(id) {
    setRevisados((anterior) =>
      anterior.includes(id)
        ? anterior.filter((item) => item !== id)
        : [...anterior, id]
    );
  }

  return (
    <>
      <Header />

      <main className="container">
        <section className="apresentacao">
          <h1>React em Prática</h1>
          <p>
            Seu guia interativo para aprender programação
            e revisar os conteúdos do SENAI.
          </p>

          <h2>
            Progresso: {revisados.length}/8 conteúdos revisados
          </h2>
        </section>

        <section id="conteudos">
          <h2>Guia de estudos</h2>

          <div className="grade">
            {conceitos.map((conceito) => (
              <CardConceito
                key={conceito.id}
                id={conceito.id}
                titulo={conceito.titulo}
                explicacao={conceito.explicacao}
                exemplo={conceito.exemplo}
                erro={conceito.erro}
                correcao={conceito.correcao}
                revisado={revisados.includes(conceito.id)}
                alternarRevisao={alternarRevisao}
              />
            ))}
          </div>
        </section>

        <ListaDuvidas />
      </main>

      <footer>
        <p>React em Prática • SENAI Santa Catarina</p>
      </footer>
    </>
  );
}

export default App;
