import { useState } from "react";

function Funcionarios({ funcionarios, setFuncionarios }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cargo, setCargo] = useState("");

  function formatarCPF(valor) {
    valor = valor.replace(/\D/g, "");
    valor = valor.substring(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    return valor;
  }

  function formatarTelefone(valor) {
    valor = valor.replace(/\D/g, "");
    valor = valor.substring(0, 11);

    valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

    return valor;
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.com$/i.test(email);
  }

  function cadastrarFuncionario() {
    if (!nome || !cpf || !email || !telefone || !cargo) {
      alert("Preencha todos os campos.");
      return;
    }

    if (cpf.replace(/\D/g, "").length !== 11) {
      alert("CPF inválido.");
      return;
    }

    if (telefone.replace(/\D/g, "").length !== 11) {
      alert("Telefone inválido.");
      return;
    }

    if (!validarEmail(email)) {
      alert("Informe um e-mail válido.");
      return;
    }

    const novoFuncionario = {
      id: Date.now(),
      nome,
      cpf,
      email,
      telefone,
      cargo,
    };

    setFuncionarios((listaAnterior) => [
      ...listaAnterior,
      novoFuncionario,
    ]);

    setNome("");
    setCpf("");
    setEmail("");
    setTelefone("");
    setCargo("");
  }

  function excluirFuncionario(id) {
    if (window.confirm("Deseja realmente excluir este funcionário?")) {
      setFuncionarios((listaAnterior) =>
        listaAnterior.filter(
          (funcionario) => funcionario.id !== id
        )
      );
    }
  }

  return (
    <div>

      <h2>Gestão de Funcionários</h2>

      <div className="formulario">

        <label>Nome Completo</label>

        <input
          type="text"
          placeholder="Digite o nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>CPF</label>

        <input
          type="text"
          placeholder="000.000.000-00"
          maxLength={14}
          value={cpf}
          onChange={(e) => setCpf(formatarCPF(e.target.value))}
        />

        <label>E-mail</label>

        <input
          type="email"
          placeholder="email@empresa.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Telefone</label>

        <input
          type="text"
          placeholder="(88) 99999-9999"
          maxLength={15}
          value={telefone}
          onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
        />

        <label>Cargo</label>

        <select
          value={cargo}
          onChange={(e) => setCargo(e.target.value)}
        >
          <option value="">Selecione o cargo</option>
          <option>Engenheiro de Minas</option>
          <option>Geólogo</option>
          <option>Técnico em Mineração</option>
          <option>Operador de Máquinas</option>
          <option>Supervisor</option>
          <option>Motorista</option>
          <option>Auxiliar Administrativo</option>
        </select>

        <button onClick={cadastrarFuncionario}>
          Cadastrar Funcionário
        </button>

      </div>

      <hr />

      <h3>Funcionários Cadastrados</h3>

      {funcionarios.length === 0 ? (
        <p>Nenhum funcionário cadastrado.</p>
      ) : (

        <table className="tabela">

          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>E-mail</th>
              <th>Telefone</th>
              <th>Cargo</th>
              <th>Ações</th>
            </tr>
          </thead>

          <tbody>

            {funcionarios.map((funcionario) => (
              <tr key={funcionario.id}>
                <td>{funcionario.nome}</td>
                <td>{funcionario.cpf}</td>
                <td>{funcionario.email}</td>
                <td>{funcionario.telefone}</td>
                <td>{funcionario.cargo}</td>
                <td>
                  <button
                    onClick={() =>
                      excluirFuncionario(funcionario.id)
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

export default Funcionarios;