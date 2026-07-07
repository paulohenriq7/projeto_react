import { useState } from "react";

function Equipamentos({ equipamentos, setEquipamentos }) {
  const [nome, setNome] = useState("");
  const [codigo, setCodigo] = useState("");
  const [setor, setSetor] = useState("");
  const [status, setStatus] = useState("Em Operação");

  function cadastrarEquipamento() {
    if (!nome || !codigo || !setor) {
      alert("Preencha todos os campos.");
      return;
    }

    const novoEquipamento = {
      id: Date.now(),
      nome,
      codigo,
      setor,
      status,
    };

    setEquipamentos((listaAnterior) => [
      ...listaAnterior,
      novoEquipamento,
    ]);

    setNome("");
    setCodigo("");
    setSetor("");
    setStatus("Em Operação");
  }

  function excluirEquipamento(id) {
    if (window.confirm("Deseja realmente excluir este equipamento?")) {
      setEquipamentos((listaAnterior) =>
        listaAnterior.filter(
          (equipamento) => equipamento.id !== id
        )
      );
    }
  }

  return (
    <div>

      <h2>Gestão de Equipamentos</h2>

      <div className="formulario">

        <label>Nome do Equipamento</label>

        <input
          type="text"
          placeholder="Ex: Escavadeira CAT 320"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Código</label>

        <input
          type="text"
          placeholder="Ex: EQ-001"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
        />

        <label>Setor</label>

        <select
          value={setor}
          onChange={(e) => setSetor(e.target.value)}
        >
          <option value="">Selecione o setor</option>
          <option>Extração</option>
          <option>Britagem</option>
          <option>Transporte</option>
          <option>Manutenção</option>
          <option>Administrativo</option>
        </select>

        <label>Status</label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Em Operação</option>
          <option>Em Manutenção</option>
          <option>Desativado</option>
        </select>

        <button onClick={cadastrarEquipamento}>
          Cadastrar Equipamento
        </button>

      </div>

      <hr />

      <h3>Equipamentos Cadastrados</h3>

      {equipamentos.length === 0 ? (
        <p>Nenhum equipamento cadastrado.</p>
      ) : (
        <table className="tabela">

          <thead>
            <tr>
              <th>Código</th>
              <th>Nome</th>
              <th>Setor</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            {equipamentos.map((equipamento) => (
              <tr key={equipamento.id}>
                <td>{equipamento.codigo}</td>
                <td>{equipamento.nome}</td>
                <td>{equipamento.setor}</td>
                <td>{equipamento.status}</td>

                <td>
                  <button
                    onClick={() =>
                      excluirEquipamento(equipamento.id)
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

export default Equipamentos;