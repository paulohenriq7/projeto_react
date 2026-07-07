import { useState } from "react";

function Cidades({ cidades, setCidades }) {
  const estados = [
    "AC",
    "AL",
    "AP",
    "AM",
    "BA",
    "CE",
    "DF",
    "ES",
    "GO",
    "MA",
    "MT",
    "MS",
    "MG",
    "PA",
    "PB",
    "PR",
    "PE",
    "PI",
    "RJ",
    "RN",
    "RS",
    "RO",
    "RR",
    "SC",
    "SP",
    "SE",
    "TO",
  ];

  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");

  function cadastrarCidade() {
    if (!estado || !cidade.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    const novaCidade = {
      id: Date.now(),
      estado,
      cidade,
    };

    setCidades((listaAnterior) => [
      ...listaAnterior,
      novaCidade,
    ]);

    setEstado("");
    setCidade("");
  }

  function excluirCidade(id) {
    if (window.confirm("Deseja realmente excluir esta cidade?")) {
      setCidades((listaAnterior) =>
        listaAnterior.filter((cidade) => cidade.id !== id)
      );
    }
  }

  return (
    <div>

      <h2>Gestão de Cidades</h2>

      <div className="formulario">

        <label>Estado (UF)</label>

        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        >
          <option value="">Selecione o estado</option>

          {estados.map((uf) => (
            <option key={uf} value={uf}>
              {uf}
            </option>
          ))}

        </select>

        <label>Cidade / Município</label>

        <input
          type="text"
          placeholder="Digite o nome da cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />

        <button onClick={cadastrarCidade}>
          Cadastrar Cidade
        </button>

      </div>

      <hr />

      <h3>Cidades Cadastradas</h3>

      {cidades.length === 0 ? (
        <p>Nenhuma cidade cadastrada.</p>
      ) : (

        <table className="tabela">

          <thead>
            <tr>
              <th>UF</th>
              <th>Cidade</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            {cidades.map((cidade) => (
              <tr key={cidade.id}>
                <td>{cidade.estado}</td>
                <td>{cidade.cidade}</td>

                <td>
                  <button
                    onClick={() => excluirCidade(cidade.id)}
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

export default Cidades;