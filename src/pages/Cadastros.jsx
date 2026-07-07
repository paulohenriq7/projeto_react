function Cadastros({
  equipamentos,
  cidades,
  funcionarios,
  servicos,
}) {
  return (
    <div>

      <h2>Registros do Sistema</h2>

      {/* ================= EQUIPAMENTOS ================= */}

      <h3>Equipamentos ({equipamentos.length})</h3>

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
            </tr>
          </thead>

          <tbody>
            {equipamentos.map((equipamento) => (
              <tr key={equipamento.id}>
                <td>{equipamento.codigo}</td>
                <td>{equipamento.nome}</td>
                <td>{equipamento.setor}</td>
                <td>{equipamento.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />

      {/* ================= CIDADES ================= */}

      <h3>Cidades ({cidades.length})</h3>

      {cidades.length === 0 ? (
        <p>Nenhuma cidade cadastrada.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th>UF</th>
              <th>Cidade</th>
            </tr>
          </thead>

          <tbody>
            {cidades.map((cidade) => (
              <tr key={cidade.id}>
                <td>{cidade.estado}</td>
                <td>{cidade.cidade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />

      {/* ================= FUNCIONÁRIOS ================= */}

      <h3>Funcionários ({funcionarios.length})</h3>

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
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />

      {/* ================= SERVIÇOS ================= */}

      <h3>Serviços ({servicos.length})</h3>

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
            </tr>
          </thead>

          <tbody>
            {servicos.map((servico) => (
              <tr key={servico.id}>
                <td>{servico.nome}</td>
                <td>{servico.descricao}</td>
                <td>{servico.dataInicio}</td>
                <td>{servico.dataFim}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default Cadastros;