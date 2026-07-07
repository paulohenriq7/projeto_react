import { useEffect, useState } from "react";

import "./App.css";

import Menu from "./components/Menu";

import Inicio from "./pages/Inicio";
import Equipamentos from "./pages/Equipamentos";
import Cidades from "./pages/Cidades";
import Funcionarios from "./pages/Funcionarios";
import Servicos from "./pages/Servicos";
import Cadastros from "./pages/Cadastros";

function App() {
  const [pagina, setPagina] = useState("inicio");

  const [equipamentos, setEquipamentos] = useState(() => {
    const dados = localStorage.getItem("equipamentos");
    return dados ? JSON.parse(dados) : [];
  });

  const [cidades, setCidades] = useState(() => {
    const dados = localStorage.getItem("cidades");
    return dados ? JSON.parse(dados) : [];
  });

  const [funcionarios, setFuncionarios] = useState(() => {
    const dados = localStorage.getItem("funcionarios");
    return dados ? JSON.parse(dados) : [];
  });

  const [servicos, setServicos] = useState(() => {
    const dados = localStorage.getItem("servicos");
    return dados ? JSON.parse(dados) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "equipamentos",
      JSON.stringify(equipamentos)
    );
  }, [equipamentos]);

  useEffect(() => {
    localStorage.setItem(
      "cidades",
      JSON.stringify(cidades)
    );
  }, [cidades]);

  useEffect(() => {
    localStorage.setItem(
      "funcionarios",
      JSON.stringify(funcionarios)
    );
  }, [funcionarios]);

  useEffect(() => {
    localStorage.setItem(
      "servicos",
      JSON.stringify(servicos)
    );
  }, [servicos]);

  function renderizarPagina() {
    switch (pagina) {
      case "equipamentos":
        return (
          <Equipamentos
            equipamentos={equipamentos}
            setEquipamentos={setEquipamentos}
          />
        );

      case "cidades":
        return (
          <Cidades
            cidades={cidades}
            setCidades={setCidades}
          />
        );

      case "funcionarios":
        return (
          <Funcionarios
            funcionarios={funcionarios}
            setFuncionarios={setFuncionarios}
          />
        );

      case "servicos":
        return (
          <Servicos
            servicos={servicos}
            setServicos={setServicos}
          />
        );

      case "cadastros":
        return (
          <Cadastros
            equipamentos={equipamentos}
            cidades={cidades}
            funcionarios={funcionarios}
            servicos={servicos}
          />
        );

      default:
        return <Inicio />;
    }
  }

  return (
    <div className="container">

      <header className="cabecalho">
        <h1>Sistema Integrado da Mineradora</h1>

        <p>
          Gerenciamento de Equipamentos,
          Funcionários, Cidades e Serviços
        </p>
      </header>

      <Menu setPagina={setPagina} />

      <main className="conteudo">
        {renderizarPagina()}
      </main>

    </div>
  );
}

export default App;