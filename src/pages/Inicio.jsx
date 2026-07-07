import "./Inicio.css";

function Inicio() {
  return (
    <div className="inicio">

      <h2>Bem-vindo!</h2>

      <p className="descricao">
        Este sistema foi desenvolvido para auxiliar no gerenciamento das
        informações da mineradora, permitindo o cadastro e a consulta de
        equipamentos, cidades, funcionários e serviços.
      </p>

      <div className="cards">

        <div className="card">
          <h3>Equipamentos</h3>
          <p>
            Cadastre os equipamentos utilizados na mineração e informe o setor
            responsável.
          </p>
        </div>

        <div className="card">
          <h3>Cidades</h3>
          <p>
            Registre os estados e as cidades onde a empresa possui operações.
          </p>
        </div>

        <div className="card">
          <h3>Funcionários</h3>
          <p>
            Gerencie as informações dos colaboradores da empresa.
          </p>
        </div>

        <div className="card">
          <h3>Serviços</h3>
          <p>
            Cadastre os serviços realizados, incluindo descrição e período de
            execução.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Inicio;