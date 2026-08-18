// Navegação do Menu
function showTab(tabId, event) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => {
      link.className = 'nav-link px-4 py-2 uppercase border-2 border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-500 transition-colors';
    });
    
    document.getElementById(tabId).classList.add('active');
    if (event) {
      event.target.className = 'nav-link px-4 py-2 uppercase border-2 border-purple-500 bg-purple-500/10 text-purple-400';
    }
  }
  
  const showStatus = (id, msg) => {
    const el = document.getElementById(id);
    el.textContent = `> ${msg}`;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 3500);
  }
  
  // ==========================================
  // EXERCÍCIO 1: FRETE
  // ==========================================
  let dbFrete = [];
  let codsFrete = [];
  
  function adicionarPedidoFrete() {
    const precoComb = parseFloat(document.getElementById('ex1-comb').value);
    const cod = document.getElementById('ex1-cod').value.trim().toUpperCase();
    let regiao = parseInt(document.getElementById('ex1-regiao').value);
    const dist = parseFloat(document.getElementById('ex1-dist').value);
    const pecas = parseInt(document.getElementById('ex1-pecas').value);
    const rastreio = document.getElementById('ex1-rastreio').checked;
  
    if (!cod || isNaN(precoComb) || isNaN(dist) || isNaN(pecas)) {
      return alert("Preencha todos os campos obrigatórios corretamente.");
    }
    if (codsFrete.includes(cod)) {
      return alert("Erro: O código do pedido deve ser único!");
    }
  
    // Validação estrita de região usando loop while simulado/validado
    while (regiao !== 1 && regiao !== 2 && regiao !== 3) {
      let novaReg = prompt("Região inválida! Digite 1 (Sudeste), 2 (Sul) ou 3 (Centro-Oeste):");
      if (novaReg === null) return;
      regiao = parseInt(novaReg);
    }
  
    // Switch-case para definir custo por peça
    let custoPecaBase = 0;
    switch (regiao) {
      case 1: custoPecaBase = 1.20; break;
      case 2: custoPecaBase = 1.30; break;
      case 3: custoPecaBase = 1.50; break;
    }
  
    // Desconto de 12% nas peças excedentes acima de 1000
    let valorPecasTotal = 0;
    if (pecas > 1000) {
      let pecasNormais = 1000;
      let pecasExcedentes = pecas - 1000;
      let custoExcedente = custoPecaBase * (1 - 0.12);
      valorPecasTotal = (pecasNormais * custoPecaBase) + (pecasExcedentes * custoExcedente);
    } else {
      valorPecasTotal = pecas * custoPecaBase;
    }
  
    // Cada km custa 1 litro de combustível
    let valorDistancia = dist * precoComb;
    let valorRastreio = rastreio ? 200 : 0;
    let valorTotalPedido = valorPecasTotal + valorDistancia + valorRastreio;
  
    dbFrete.push({ cod, regiao, valorTotal: valorTotalPedido });
    codsFrete.push(cod);
    showStatus('ex1-status', `Pedido ${cod} registrado com sucesso!`);
  }
  
  function gerarRelatorioFrete() {
    if (dbFrete.length === 0) return alert("Nenhum pedido cadastrado.");
    
    let totalPedidos = dbFrete.length;
    let somaValores = 0;
    let acumuladoRegiao = { 1: 0, 2: 0, 3: 0 };
    let maisCaro = dbFrete[0];
    let maisBarato = dbFrete[0];
  
    for (let i = 0; i < dbFrete.length; i++) {
      let p = dbFrete[i];
      somaValores += p.valorTotal;
      acumuladoRegiao[p.regiao] += p.valorTotal;
  
      if (p.valorTotal > maisCaro.valorTotal) maisCaro = p;
      if (p.valorTotal < maisBarato.valorTotal) maisBarato = p;
    }
  
    let mediaPedido = somaValores / totalPedidos;
  
    document.getElementById('relatorio-ex1').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-4">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE LOGÍSTICA & FRETE</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <p><strong>Total de Pedidos:</strong> ${totalPedidos}</p>
          <p><strong>Valor Médio por Pedido:</strong> R$ ${mediaPedido.toFixed(2)}</p>
          <p><strong>Acumulado Região 1 (Sudeste):</strong> R$ ${acumuladoRegiao[1].toFixed(2)}</p>
          <p><strong>Acumulado Região 2 (Sul):</strong> R$ ${acumuladoRegiao[2].toFixed(2)}</p>
          <p><strong>Acumulado Região 3 (Centro-Oeste):</strong> R$ ${acumuladoRegiao[3].toFixed(2)}</p>
          <p><strong>Pedido Mais Caro:</strong> ${maisCaro.cod} (R$ ${maisCaro.valorTotal.toFixed(2)})</p>
          <p><strong>Pedido Mais Barato:</strong> ${maisBarato.cod} (R$ ${maisBarato.valorTotal.toFixed(2)})</p>
        </div>
      </div>`;
  }
  
  // ==========================================
  // EXERCÍCIO 2: FOLHA DE PAGAMENTO
  // ==========================================
  let dbRh = [];
  let codsRh = [];
  let faixaBonusCount = { '10': 0, '5': 0, '2': 0, '0': 0 };
  
  function adicionarFuncionarioRh() {
    const salarioMinimo = parseFloat(document.getElementById('ex2-salmin').value);
    const cod = document.getElementById('ex2-cod.value') || document.getElementById('ex2-cod').value.trim().toUpperCase();
    const horas = parseFloat(document.getElementById('ex2-horas').value);
    const cat = document.getElementById('ex2-cat').value;
    const turno = document.getElementById('ex2-turno').value;
    let nota = parseFloat(document.getElementById('ex2-nota').value);
  
    if (!cod || isNaN(salarioMinimo) || isNaN(horas) || isNaN(nota)) {
      return alert("Preencha todos os campos do RH.");
    }
    if (codsRh.includes(cod)) {
      return alert("Erro: Código de funcionário já cadastrado!");
    }
    if (nota < 0 || nota > 10) {
      return alert("Nota de desempenho deve ser entre 0 e 10!");
    }
  
    // Valor da hora trabalhada em % do salário mínimo
    let percentualHora = 0;
    if (cat === 'F') {
      if (turno === 'M') percentualHora = 0.10;
      else if (turno === 'V') percentualHora = 0.15;
      else if (turno === 'N') percentualHora = 0.20;
    } else if (cat === 'G') {
      if (turno === 'M') percentualHora = 0.30;
      else if (turno === 'V') percentualHora = 0.35;
      else if (turno === 'N') percentualHora = 0.40;
    }
  
    let valorHora = salarioMinimo * percentualHora;
    let salarioInicial = horas * valorHora;
  
    // Auxílio-alimentação
    let auxAlimentacao = 0;
    if (salarioInicial <= 800) {
      auxAlimentacao = salarioInicial * 0.25;
    } else if (salarioInicial <= 1200) {
      auxAlimentacao = salarioInicial * 0.20;
    } else {
      auxAlimentacao = salarioInicial * 0.15;
    }
  
    // Bônus por desempenho
    let percentualBonus = 0;
    let faixaStr = '0';
    if (nota >= 9 && nota <= 10) { percentualBonus = 0.10; faixaStr = '10'; }
    else if (nota >= 7 && nota < 9) { percentualBonus = 0.05; faixaStr = '5'; }
    else if (nota >= 5 && nota < 7) { percentualBonus = 0.02; faixaStr = '2'; }
    else { percentualBonus = 0; faixaStr = '0'; }
  
    faixaBonusCount[faixaStr]++;
    let bonusDesempenho = salarioInicial * percentualBonus;
    let salarioFinal = salarioInicial + auxAlimentacao + bonusDesempenho;
  
    dbRh.push({ cod, cat, turno, salarioFinal });
    codsRh.push(cod);
    showStatus('ex2-status', `Funcionário ${cod} cadastrado com sucesso!`);
  }
  
  function gerarRelatorioRh() {
    if (dbRh.length === 0) return alert("Nenhum funcionário cadastrado.");
  
    let totalFunc = dbRh.length;
    let somaSalarios = 0;
    let somaOp = 0, countOp = 0;
    let somaGer = 0, countGer = 0;
    let maiorSal = dbRh[0];
    let menorSal = dbRh[0];
  
    for (let i = 0; i < dbRh.length; i++) {
      let f = dbRh[i];
      somaSalarios += f.salarioFinal;
  
      if (f.cat === 'F') { somaOp += f.salarioFinal; countOp++; }
      else { somaGer += f.salarioFinal; countGer++; }
  
      if (f.salarioFinal > maiorSal.salarioFinal) maiorSal = f;
      if (f.salarioFinal < menorSal.salarioFinal) menorSal = f;
    }
  
    let mediaGeral = somaSalarios / totalFunc;
    let mediaOp = countOp > 0 ? somaOp / countOp : 0;
    let mediaGer = countGer > 0 ? somaGer / countGer : 0;
  
    document.getElementById('relatorio-ex2').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-3 text-sm">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE FOLHA DE PAGAMENTO</h3>
        <p><strong>Total de Funcionários:</strong> ${totalFunc}</p>
        <p><strong>Média Salarial Geral:</strong> R$ ${mediaGeral.toFixed(2)}</p>
        <p><strong>Média Salarial Operacional (F):</strong> R$ ${mediaOp.toFixed(2)}</p>
        <p><strong>Média Salarial Gerentes (G):</strong> R$ ${mediaGer.toFixed(2)}</p>
        <p><strong>Maior Salário:</strong> ${maiorSal.cod} (${maiorSal.cat}, Turno ${maiorSal.turno}) - R$ ${maiorSal.salarioFinal.toFixed(2)}</p>
        <p><strong>Menor Salário:</strong> ${menorSal.cod} (${menorSal.cat}, Turno ${menorSal.turno}) - R$ ${menorSal.salarioFinal.toFixed(2)}</p>
        <p class="pt-2 text-purple-300 font-bold">Contagem por Bônus:</p>
        <p>• Bônus 10%: ${faixaBonusCount['10']} | Bônus 5%: ${faixaBonusCount['5']} | Bônus 2%: ${faixaBonusCount['2']} | Sem Bônus: ${faixaBonusCount['0']}</p>
      </div>`;
  }
  
  // ==========================================
  // EXERCÍCIO 3: CONTROLE DE PRODUÇÃO
  // ==========================================
  let dbProd = [];
  let codsProd = [];
  
  function adicionarOrdemProd() {
    const cod = document.getElementById('ex3-cod').value.trim().toUpperCase();
    const prodCod = document.getElementById('ex3-prod').value.trim().toUpperCase();
    let tipo = parseInt(document.getElementById('ex3-tipo').value);
    const qtd = parseInt(document.getElementById('ex3-qtd').value);
    const custoBase = parseFloat(document.getElementById('ex3-custo').value);
    const estqIni = parseInt(document.getElementById('ex3-estq').value);
  
    if (!cod || !prodCod || isNaN(qtd) || isNaN(custoBase) || isNaN(estqIni)) {
      return alert("Preencha todos os campos da produção.");
    }
    if (codsProd.includes(cod)) {
      return alert("Erro: Código da ordem de produção já existe!");
    }
  
    while (tipo !== 1 && tipo !== 2 && tipo !== 3) {
      let tVal = prompt("Tipo inválido! Digite 1 (Padrão), 2 (Premium) ou 3 (Sob Encomenda):");
      if (tVal === null) return;
      tipo = parseInt(tVal);
    }
  
    let custoUnitAjustado = custoBase;
    switch (tipo) {
      case 1: custoUnitAjustado = custoBase; break;
      case 2: custoUnitAjustado = custoBase * 1.10; break;
      case 3: custoUnitAjustado = custoBase * 1.20; break;
    }
  
    let custoTotal = qtd * custoUnitAjustado;
    let estoqueFinal = estqIni + qtd;
  
    let alerta = "Normal";
    let altoCount = 0, criticoCount = 0;
    if (estoqueFinal > 5000) { alerta = "Alto"; }
    else if (estoqueFinal < 500) { alerta = "Crítico"; }
  
    dbProd.push({ cod, prodCod, tipo, qtd, custoTotal, estoqueFinal, alerta });
    codsProd.push(cod);
    showStatus('ex3-status', `Ordem ${cod} cadastrada com sucesso!`);
  }
  
  function gerarRelatorioProd() {
    if (dbProd.length === 0) return alert("Nenhuma ordem cadastrada.");
  
    let totalOrdens = dbProd.length;
    let somaCustoTotal = 0;
    let maiorCusto = dbProd[0];
    let menorCusto = dbProd[0];
    let altoCount = 0, criticoCount = 0;
    let produtosConsolidados = {};
  
    for (let i = 0; i < dbProd.length; i++) {
      let o = dbProd[i];
      somaCustoTotal += o.custoTotal;
  
      if (o.custoTotal > maiorCusto.custoTotal) maiorCusto = o;
      if (o.custoTotal < menorCusto.custoTotal) menorCusto = o;
  
      if (o.alerta === "Alto") altoCount++;
      if (o.alerta === "Crítico") criticoCount++;
  
      if (!produtosConsolidados[o.prodCod]) {
        produtosConsolidados[o.prodCod] = { estoque: o.estoqueFinal, investido: o.custoTotal };
      } else {
        produtosConsolidados[o.prodCod].estoque = o.estoqueFinal; // Atualiza com o mais recente acumulado
        produtosConsolidados[o.prodCod].investido += o.custoTotal;
      }
    }
  
    let mediaCustoOrdem = somaCustoTotal / totalOrdens;
  
    let prodHtml = "";
    for (let pCod in produtosConsolidados) {
      prodHtml += `<br>• Produto <strong>${pCod}</strong>: Estoque Final = ${produtosConsolidados[pCod].estoque}, Investido = R$ ${produtosConsolidados[pCod].investido.toFixed(2)}`;
    }
  
    document.getElementById('relatorio-ex3').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-3 text-sm">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE CONTROLE DE PRODUÇÃO</h3>
        <p><strong>Total de Ordens:</strong> ${totalOrdens}</p>
        <p><strong>Média de Custo Total por Ordem:</strong> R$ ${mediaCustoOrdem.toFixed(2)}</p>
        <p><strong>Ordem Maior Custo:</strong> ${maiorCusto.cod} (R$ ${maiorCusto.custoTotal.toFixed(2)})</p>
        <p><strong>Ordem Menor Custo:</strong> ${menorCusto.cod} (R$ ${menorCusto.custoTotal.toFixed(2)})</p>
        <p><strong>Alertas:</strong> Estoque Alto (>5000): ${altoCount} | Estoque Crítico (<500): ${criticoCount}</p>
        <p class="pt-2 text-purple-300 font-bold">Consolidado por Produto:</p>
        <div>${prodHtml}</div>
      </div>`;
  }
  
  // ==========================================
  // EXERCÍCIO 4: RESERVAS DE HOTEL
  // ==========================================
  let dbHotel = [];
  let codsHotel = [];
  
  function adicionarReservaHotel() {
    const baseDiaria = parseFloat(document.getElementById('ex4-base').value);
    const valorCafe = parseFloat(document.getElementById('ex4-cafe').value);
    const cod = document.getElementById('ex4-cod').value.trim().toUpperCase();
    const quarto = document.getElementById('ex4-quarto').value;
    const temporada = document.getElementById('ex4-temp').value;
    const dias = parseInt(document.getElementById('ex4-dias').value);
    const hospedes = parseInt(document.getElementById('ex4-hosp').value);
    const temCafe = document.getElementById('ex4-temcafe').value;
  
    if (!cod || isNaN(baseDiaria) || isNaN(valorCafe) || isNaN(dias) || isNaN(hospedes)) {
      return alert("Preencha todos os campos da reserva.");
    }
    if (codsHotel.includes(cod)) {
      return alert("Erro: Código de reserva já cadastrado!");
    }
  
    // Multiplicador do quarto
    let multQuarto = 1.0;
    switch (quarto) {
      case 'S': multQuarto = 1.0; break;
      case 'L': multQuarto = 1.5; break;
      case 'P': multQuarto = 2.0; break;
    }
  
    let diariaAjustada = baseDiaria * multQuarto;
  
    // Ajuste por temporada
    let multTemp = 0;
    switch (temporada) {
      case 'B': multTemp = 0; break;
      case 'A': multTemp = 0.25; break;
      case 'F': multTemp = 0.40; break;
    }
  
    let valorDiariaFinal = diariaAjustada * (1 + multTemp);
    let cafeTotal = temCafe === 'S' ? (valorCafe * hospedes * dias) : 0;
    let valorTotalReserva = (valorDiariaFinal * dias) + cafeTotal;
    let ocupacao = dias * hospedes;
  
    dbHotel.push({ cod, quarto, temporada, hospedes, valorTotal: valorTotalReserva, temCafe, ocupacao });
    codsHotel.push(cod);
    showStatus('ex4-status', `Reserva ${cod} efetuada com sucesso!`);
  }
  
  function gerarRelatorioHotel() {
    if (dbHotel.length === 0) return alert("Nenhuma reserva cadastrada.");
  
    let totalReservas = dbHotel.length;
    let somaValor = 0;
    let totalPorQuarto = { S: 0, L: 0, P: 0 };
    let totalPorTemp = { B: 0, A: 0, F: 0 };
    let maisCara = dbHotel[0];
    let maisBarata = dbHotel[0];
    let cafeSim = 0, cafeNao = 0;
    let ocupacaoTotal = 0;
  
    for (let i = 0; i < dbHotel.length; i++) {
      let r = dbHotel[i];
      somaValor += r.valorTotal;
      totalPorQuarto[r.quarto] += r.valorTotal;
      totalPorTemp[r.temporada] += r.valorTotal;
      ocupacaoTotal += r.ocupacao;
  
      if (r.valorTotal > maisCara.valorTotal) maisCara = r;
      if (r.valorTotal < maisBarata.valorTotal) maisBarata = r;
  
      if (r.temCafe === 'S') cafeSim++;
      else cafeNao++;
    }
  
    let valorMedioReserva = somaValor / totalReservas;
    let valorMedioHospede = ocupacaoTotal > 0 ? somaValor / ocupacaoTotal : 0;
  
    document.getElementById('relatorio-ex4').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-3 text-sm">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE RESERVAS DE HOTEL</h3>
        <p><strong>Total de Reservas:</strong> ${totalReservas}</p>
        <p><strong>Valor Médio por Reserva:</strong> R$ ${valorMedioReserva.toFixed(2)}</p>
        <p><strong>Valor Total - Standard (S):</strong> R$ ${totalPorQuarto['S'].toFixed(2)}</p>
        <p><strong>Valor Total - Luxo (L):</strong> R$ ${totalPorQuarto['L'].toFixed(2)}</p>
        <p><strong>Valor Total - Premium (P):</strong> R$ ${totalPorQuarto['P'].toFixed(2)}</p>
        <p><strong>Valor Total - Baixa Temp (B):</strong> R$ ${totalPorTemp['B'].toFixed(2)} | <strong>Alta (A):</strong> R$ ${totalPorTemp['A'].toFixed(2)} | <strong>Feriado (F):</strong> R$ ${totalPorTemp['F'].toFixed(2)}</p>
        <p><strong>Reserva Mais Cara:</strong> ${maisCara.cod} (Quarto ${maisCara.quarto}, Temp ${maisCara.temporada}, ${maisCara.hospedes} hóspedes) - R$ ${maisCara.valorTotal.toFixed(2)}</p>
        <p><strong>Reserva Mais Barata:</strong> ${maisBarata.cod} (Quarto ${maisBarata.quarto}, Temp ${maisBarata.temporada}, ${maisBarata.hospedes} hóspedes) - R$ ${maisBarata.valorTotal.toFixed(2)}</p>
        <p><strong>Café da Manhã:</strong> Com Café: ${cafeSim} | Sem Café: ${cafeNao}</p>
        <p><strong>Ocupação Total (Diárias × Hóspedes):</strong> ${ocupacaoTotal} | <strong>Valor Médio por Hóspede:</strong> R$ ${valorMedioHospede.toFixed(2)}</p>
      </div>`;
  }
  
  // ==========================================
  // EXERCÍCIO 5: TREINOS ESPORTIVOS
  // ==========================================
  let dbTreino = [];
  let codsTreino = [];
  
  function adicionarTreinoEsporte() {
    const cargaMaxSemanal = parseFloat(document.getElementById('ex5-cargamax').value);
    const cod = document.getElementById('ex5-cod').value.trim().toUpperCase();
    const nome = document.getElementById('ex5-nome').value.trim();
    const pos = document.getElementById('ex5-pos').value;
    const tipo = document.getElementById('ex5-tipo').value;
    const duracao = parseFloat(document.getElementById('ex5-dur').value);
    let intensidade = parseInt(document.getElementById('ex5-int').value);
  
    if (!cod || !nome || isNaN(cargaMaxSemanal) || isNaN(duracao) || isNaN(intensidade)) {
      return alert("Preencha todos os campos do treino.");
    }
    if (codsTreino.includes(cod)) {
      return alert("Erro: Código de treino já cadastrado!");
    }
  
    while (intensidade < 1 || intensidade > 10) {
      let intVal = prompt("Intensidade inválida! Digite um valor de 1 a 10:");
      if (intVal === null) return;
      intensidade = parseInt(intVal);
    }
  
    let multTipo = 1.0;
    switch (tipo) {
      case 'F': multTipo = 1.5; break;
      case 'T': multTipo = 1.2; break;
      case 'E': multTipo = 1.0; break;
    }
  
    let cargaCalculada = (duracao / 10) * intensidade * multTipo;
  
    dbTreino.push({ cod, nome, pos, tipo, carga: cargaCalculada });
    codsTreino.push(cod);
    showStatus('ex5-status', `Treino ${cod} gravado para ${nome}!`);
  }
  
  function gerarRelatorioEsporte() {
    if (dbTreino.length === 0) return alert("Nenhum treino cadastrado.");
  
    let totalTreinos = dbTreino.length;
    let jogadoresMap = {};
    let somaCargaTipo = { F: 0, T: 0, E: 0 };
    let countTipo = { F: 0, T: 0, E: 0 };
    let posMap = { G: { count: 0, carga: 0 }, Z: { count: 0, carga: 0 }, M: { count: 0, carga: 0 }, A: { count: 0, carga: 0 } };
  
    for (let i = 0; i < dbTreino.length; i++) {
      let t = dbTreino[i];
      somaCargaTipo[t.tipo] += t.carga;
      countTipo[t.tipo]++;
  
      posMap[t.pos].count++;
      posMap[t.pos].carga += t.carga;
  
      if (!jogadoresMap[t.nome]) {
        jogadoresMap[t.nome] = { nome: t.nome, pos: t.pos, cargaTotal: t.carga, treinosCount: 1 };
      } else {
        jogadoresMap[t.nome].cargaTotal += t.carga;
        jogadoresMap[t.nome].treinosCount++;
      }
    }
  
    let maiorJogador = null;
    let menorJogador = null;
    let riscoLesaoCount = 0;
    let cargaMaxLimite = parseFloat(document.getElementById('ex5-cargamax').value);
  
    for (let jNome in jogadoresMap) {
      let jog = jogadoresMap[jNome];
      if (jog.cargaTotal > cargaMaxLimite) riscoLesaoCount++;
  
      if (!maiorJogador || jog.cargaTotal > maiorJogador.cargaTotal) maiorJogador = jog;
      if (!menorJogador || jog.cargaTotal < menorJogador.cargaTotal) menorJogador = jog;
    }
  
    document.getElementById('relatorio-ex5').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-3 text-sm">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE TREINOS & RISCO DE LESÃO</h3>
        <p><strong>Total de Treinos:</strong> ${totalTreinos}</p>
        <p><strong>Jogador com Maior Carga:</strong> ${maiorJogador.nome} (Posição: ${maiorJogador.pos}, Treinos: ${maiorJogador.treinosCount}) - ${maiorJogador.cargaTotal.toFixed(2)} pts</p>
        <p><strong>Jogador com Menor Carga:</strong> ${menorJogador.nome} (Posição: ${menorJogador.pos}, Treinos: ${menorJogador.treinosCount}) - ${menorJogador.cargaTotal.toFixed(2)} pts</p>
        <p><strong>Jogadores com Risco de Lesão (> ${cargaMaxLimite} pts):</strong> ${riscoLesaoCount}</p>
        <p class="pt-2 text-purple-300 font-bold">Carga Média por Tipo:</p>
        <p>• Físico (F): ${(countTipo['F'] > 0 ? somaCargaTipo['F']/countTipo['F'] : 0).toFixed(2)} | Técnico (T): ${(countTipo['T'] > 0 ? somaCargaTipo['T']/countTipo['T'] : 0).toFixed(2)} | Estratégico (E): ${(countTipo['E'] > 0 ? somaCargaTipo['E']/countTipo['E'] : 0).toFixed(2)}</p>
        <p class="pt-2 text-purple-300 font-bold">Estatísticas por Posição:</p>
        <p>• Goleiro: Treinos ${posMap['G'].count}, Carga Média ${(posMap['G'].count > 0 ? posMap['G'].carga/posMap['G'].count : 0).toFixed(2)}</p>
        <p>• Zagueiro: Treinos ${posMap['Z'].count}, Carga Média ${(posMap['Z'].count > 0 ? posMap['Z'].carga/posMap['Z'].count : 0).toFixed(2)}</p>
        <p>• Meio-campo: Treinos ${posMap['M'].count}, Carga Média ${(posMap['M'].count > 0 ? posMap['M'].carga/posMap['M'].count : 0).toFixed(2)}</p>
        <p>• Atacante: Treinos ${posMap['A'].count}, Carga Média ${(posMap['A'].count > 0 ? posMap['A'].carga/posMap['A'].count : 0).toFixed(2)}</p>
      </div>`;
  }
  
  // ==========================================
  // EXERCÍCIO 6: VENDAS & COMISSÕES
  // ==========================================
  let dbVendas = [];
  let codsVendas = [];
  
  function adicionarVendaLoja() {
    const metaMensal = parseFloat(document.getElementById('ex6-meta').value);
    const percentBaseInput = parseFloat(document.getElementById('ex6-comissbase').value);
    const cod = document.getElementById('ex6-cod').value.trim().toUpperCase();
    const vendedor = document.getElementById('ex6-vend').value.trim().toUpperCase();
    const regiao = parseInt(document.getElementById('ex6-reg').value);
    const valorVenda = parseFloat(document.getElementById('ex6-valor').value);
    const tipoCliente = document.getElementById('ex6-cliente').value;
  
    if (!cod || !vendedor || isNaN(metaMensal) || isNaN(percentBaseInput) || isNaN(valorVenda)) {
      return alert("Preencha todos os campos da venda.");
    }
    if (codsVendas.includes(cod)) {
      return alert("Erro: Código de venda já cadastrado!");
    }
  
    let percentBase = percentBaseInput / 100;
    let comissaoBase = valorVenda * percentBase;
  
    // Bônus por tipo de cliente
    let bonusCliente = tipoCliente === 'PF' ? (valorVenda * 0.02) : (valorVenda * 0.03);
  
    // Bônus por região (1: Norte, 2: Nordeste, 3: Sudeste, 4: Sul)
    let bonusRegiao = 0;
    switch (regiao) {
      case 1:
      case 2: bonusRegiao = valorVenda * 0.01; break;
      case 3: bonusRegiao = 0; break;
      case 4: bonusRegiao = valorVenda * 0.005; break;
    }
  
    let comissaoTotalVenda = comissaoBase + bonusCliente + bonusRegiao;
  
    dbVendas.push({ cod, vendedor, regiao, valorVenda, tipoCliente, comissaoTotal: comissaoTotalVenda });
    codsVendas.push(cod);
    showStatus('ex6-status', `Venda ${cod} registrada com sucesso!`);
  }
  
  function gerarRelatorioLoja() {
    if (dbVendas.length === 0) return alert("Nenhuma venda cadastrada.");
  
    let totalVendas = dbVendas.length;
    let totalPorRegiao = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let totalPorCliente = { PF: 0, PJ: 0 };
    let vendedoresMap = {};
    let somaComissaoGeral = 0;
  
    for (let i = 0; i < dbVendas.length; i++) {
      let v = dbVendas[i];
      totalPorRegiao[v.regiao] += v.valorVenda;
      totalPorCliente[v.tipoCliente] += v.valorVenda;
      somaComissaoGeral += v.comissaoTotal;
  
      if (!vendedoresMap[v.vendedor]) {
        vendedoresMap[v.vendedor] = { vendedor: v.vendedor, totalVendido: 0, totalComissao: 0 };
      }
      vendedoresMap[v.vendedor].totalVendido += v.valorVenda;
      vendedoresMap[v.vendedor].totalComissao += v.comissaoTotal;
    }
  
    let maiorVendido = null;
    let maiorComissao = null;
    let metaValor = parseFloat(document.getElementById('ex6-meta').value);
    let metaBatidaCount = 0;
  
    for (let vId in vendedoresMap) {
      let vend = vendedoresMap[vId];
      if (vend.totalVendido >= metaValor) metaBatidaCount++;
  
      if (!maiorVendido || vend.totalVendido > maiorVendido.totalVendido) maiorVendido = vend;
      if (!maiorComissao || vend.totalComissao > maiorComissao.totalComissao) maiorComissao = vend;
    }
  
    let comissaoMediaGeral = somaComissaoGeral / totalVendas;
    
    let comissaoMediaRegiao = {
      1: totalPorRegiao[1] > 0 ? (somaComissaoGeral / totalVendas) : 0,
      2: totalPorRegiao[2] > 0 ? (somaComissaoGeral / totalVendas) : 0,
      3: totalPorRegiao[3] > 0 ? (somaComissaoGeral / totalVendas) : 0,
      4: totalPorRegiao[4] > 0 ? (somaComissaoGeral / totalVendas) : 0,
    };
  
    document.getElementById('relatorio-ex6').innerHTML = `
      <div class="bg-zinc-900 border-2 border-purple-500 p-6 space-y-3 text-sm">
        <h3 class="text-xl font-bold font-street text-purple-400">RELATÓRIO DE VENDAS & COMISSÕES</h3>
        <p><strong>Total de Vendas Registradas:</strong> ${totalVendas}</p>
        <p><strong>Vendido por Região:</strong> Norte: R$ ${totalPorRegiao[1].toFixed(2)} | Nordeste: R$ ${totalPorRegiao[2].toFixed(2)} | Sudeste: R$ ${totalPorRegiao[3].toFixed(2)} | Sul: R$ ${totalPorRegiao[4].toFixed(2)}</p>
        <p><strong>Vendido por Tipo de Cliente:</strong> PF: R$ ${totalPorCliente['PF'].toFixed(2)} | PJ: R$ ${totalPorCliente['PJ'].toFixed(2)}</p>
        <p><strong>Vendedor com Maior Valor Total de Vendas:</strong> ${maiorVendido.vendedor} (R$ ${maiorVendido.totalVendido.toFixed(2)})</p>
        <p><strong>Vendedor com Maior Comissão Total:</strong> ${maiorComissao.vendedor} (R$ ${maiorComissao.totalComissao.toFixed(2)})</p>
        <p><strong>Vendedores que Bateram a Meta:</strong> ${metaBatidaCount}</p>
        <p><strong>Comissão Média Geral:</strong> R$ ${comissaoMediaGeral.toFixed(2)}</p>
      </div>`;
  }

  