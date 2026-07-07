import { useState } from "react";

function Servicos({ servicos, setServicos }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");

  function cadastrarServico() {
    if (!nome || !descricao || !dataInicio || !dataFim) {
      alert("Preencha todos os campos.");
      return;
    }

    if (dataFim < dataInicio) {
      alert("A data de término não pode ser anterior à data de início.");
      return;
    }

    const novoServico = {
      id: Date.now(),
      nome,
      descricao,
      dataInicio,
      dataFim,
    };

    setServicos((listaAnterior) => [
      ...listaAnterior,
      novoServico,
    ]);

    setNome("");
    setDescricao("");
    setDataInicio("");
    setDataFim("");
  }

  function excluirServico(id) {
    if (window.confirm("Deseja realmente excluir este serviço?")) {
      setServicos((listaAnterior) =>
        listaAnterior.filter(
          (servico) => servico.id !== id
        )
      );
    }
  }

  return (
    <div>

      <h2>Gestão de Serviços</h2>

      <div className="formulario">

        <label>Nome do Serviço</label>

        <input
          type="text"
          placeholder="Ex: Manutenção da Escavadeira"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Descrição</label>

        <textarea
          placeholder="Descreva o serviço..."
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <label>Data de Início</label>

        <input
          type="date"
          value={dataInicio}
          onChange={(e) => setDataInicio(e.target.value)}
        />

        <label>Data de Término</label>

        <input
          type="date"
          value={dataFim}
          onChange={(e) => setDataFim(e.target.value)}
        />

        <button onClick={cadastrarServico}>
          Cadastrar Serviço
        </button>

      </div>

      <hr />

      <h3>Serviços Cadastrados</h3>

      {servicos.length === 0 ? (
        <p>Nenhum serviço cadastrado.</p>
      ) : (

        <table className="tabela">

          <thead>
            <tr>
              <th>Serviço</th>
              <th>Descrição</th>
              <th>Início</th>
              <th>Término</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            {servicos.map((servico) => (
              <tr key={servico.id}>

                <td>{servico.nome}</td>
                <td>{servico.descricao}</td>
                <td>{servico.dataInicio}</td>
                <td>{servico.dataFim}</td>

                <td>
                  <button
                    onClick={() =>
                      excluirServico(servico.id)
                    }
                  >
                    Excluir
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default Servicos;