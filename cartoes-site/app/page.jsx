
"use client";

import { useState } from "react";

export default function Page() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  function processarCartoes(texto) {
    const blocos = texto.split(/\n\s*\n/);

    const resultados = blocos.map((bloco) => {
      const get = (pattern) => {
        const m = bloco.match(pattern);
        return m ? m[1].trim() : "";
      };

      const numero = get(/Número:\s*([0-9]+)/i);
      const mes = get(/M[êe]s:\s*([0-9]+)/i);
      const ano = get(/Ano:\s*([0-9]+)/i);
      const csc = get(/CSC:\s*([0-9]+)/i);
      const cpf = get(/CPF:\s*([0-9\.\-]+)/i);
      const nomeCartao = get(/Nome:\s*([A-Za-zÀ-ÿ\s\.]+)/i).toUpperCase();

      const nome = get(/NOME:\s*(.*)/i);
      const data = get(/DATA(?:\s+NASCI[\w]*|):\s*(.*)/i);
      const mae = get(/M[ÃA]E:\s*(.*)/i);
      const endereco = get(/ENDERE[ÇC]O[:\s]*([^\n]+)/i);
      const email = get(/EMAIL:\s*(.*)/i);
      const telefone = get(/TELEFONE[:\s]*([^\n]+)/i);
      const limite = get(/LIMITE:\s*([^\n]+)/i);

      const linha1 = `${numero}|${mes}|${ano}|${csc}|${cpf}|${nomeCartao}`;

      return [
        linha1,
        `NOME: ${nome}`,
        `DATA: ${data}`,
        `MAE: ${mae}`,
        `ENDEREÇO: ${endereco}`,
        `EMAIL: ${email}`,
        `TELEFONE: ${telefone}`,
        `LIMITE: ${limite}`,
        `✅CARTAO NUBANK ATIVO✅`,
        ""
      ].join("\n");
    });

    return resultados.join("\n");
  }

  function gerar() {
    setOutput(processarCartoes(input));
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Organizador de Cartões</h1>

      <textarea
        style={{ width: "100%", height: 200, marginTop: 20 }}
        placeholder="Cole aqui os blocos..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={gerar}
        style={{ marginTop: 20, padding: "10px 20px", fontSize: 16 }}
      >
        Separar Cartões
      </button>

      <textarea
        style={{ width: "100%", height: 300, marginTop: 20 }}
        value={output}
        readOnly
      />
    </div>
  );
}
