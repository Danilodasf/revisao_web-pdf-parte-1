// Componente principal do app. Aqui mostramos a UI base do Vite/React
// e adicionamos um botão que gera um PDF com título, parágrafo, tabela e um SVG.
// O objetivo é ilustrar como usar jsPDF, jspdf-autotable e svg2pdf.js
// com assets locais processados pelo Vite.

// Hook React para estado simples (contador apenas ilustra a UI existente)
import { useState } from 'react'

// Importa o SVG do React como URL resolvida pelo Vite.
// Isso permite fazer fetch do arquivo e parsear o conteúdo do SVG.
import reactLogo from './assets/react.svg'

// Logo do Vite (apenas decoração da página)
import viteLogo from '/vite.svg'

// Estilos do componente
import './App.css'

// jsPDF é a base para criar documentos PDF no navegador
import { jsPDF } from 'jspdf'

// jspdf-autotable facilita a criação de tabelas em PDFs
import autoTable from 'jspdf-autotable'

// svg2pdf.js converte elementos SVG em desenho no contexto do PDF
import { svg2pdf } from 'svg2pdf.js'

function App() {
  // Estado apenas para demonstrar a UI padrão do template Vite/React
  const [count, setCount] = useState(0)

  // Função principal que cria e baixa o PDF
  const generatePdf = async () => {
    // Cria o documento no formato A4, usando pontos (pt) como unidade
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })

    // Título: aumenta a fonte e escreve no topo da página
    doc.setFontSize(18)
    doc.text('Exemplo de PDF com jsPDF', 40, 40)

    // Parágrafo: define fonte normal e faz wrap automático para largura fixa
    doc.setFontSize(12)
    const paragraph =
      'Este é um exemplo de PDF gerado no navegador usando jsPDF, jspdf-autotable e svg2pdf.js. Abaixo você verá uma tabela simples e um SVG carregado a partir do diretório de assets.'
    // splitTextToSize quebra o texto respeitando a largura máxima (520pt)
    const wrapped = doc.splitTextToSize(paragraph, 520)
    doc.text(wrapped, 40, 70)

    // Tabela: usa jspdf-autotable para cabeçalho e corpo com 3 itens
    autoTable(doc, {
      startY: 110,
      head: [["Item", "Quantidade", "Preço"]],
      body: [
        ["Maçã", "3", "R$ 5,00"],
        ["Banana", "6", "R$ 7,50"],
        ["Laranja", "4", "R$ 6,20"],
      ],
      styles: { fontSize: 11 },
      headStyles: { fillColor: [66, 184, 131] },
    })

    // Calcula a posição Y logo após a tabela para inserir o SVG abaixo
    const afterTableY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 20 : 160

    // SVG dos assets: faz fetch do arquivo usando a URL resolvida pelo Vite
    const svgText = await fetch(reactLogo).then((res) => res.text())
    // Converte o texto do SVG em um documento DOM para o svg2pdf
    const parser = new DOMParser()
    const svgDoc = parser.parseFromString(svgText, 'image/svg+xml')
    const svgEl = svgDoc.documentElement

    // Renderiza o SVG no PDF. O await garante que o desenho termine
    // antes de salvar o documento, evitando PDF sem a figura.
    await svg2pdf(svgEl, doc, {
      // Posição de início (x,y) em pontos
      x: 40,
      y: afterTableY,
      // Tamanho do SVG. Ajuste conforme necessário para visibilidade.
      width: 180,
      height: 180,
    })

    // Baixa o arquivo no navegador
    doc.save('exemplo.pdf')
  }

  return (
    <>
      {/* Área de logos (apenas estética do template) */}
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {/* Card com contador e botão para gerar PDF */}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button style={{ marginLeft: 12 }} onClick={generatePdf}>
          Gerar PDF
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      {/* Texto padrão do template */}
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
