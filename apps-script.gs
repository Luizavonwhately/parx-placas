/**
 * Placas ParX: deixa o site gravar na planilha das unidades.
 * Vai dentro da planilha: Extensões > Apps Script. Implantar como App da Web,
 * "Executar como: eu" e "Quem pode acessar: qualquer pessoa".
 *
 * O site manda: { unidade: "Nome da unidade", valores: { coluna: "valor", ... }, criar: true|false }
 * - Procura a linha pela coluna "unidade" e grava só as colunas recebidas.
 * - Com criar: true e unidade nova, adiciona uma linha no fim.
 * - Os valores entram como texto, para "15,00" continuar "15,00".
 * Funciona colado tanto dentro da planilha quanto em script.google.com.
 */
var PLANILHA_ID = '1B9ujnAY7kFyqVDOvzl-nl-s7c1r5moM8kTcQjR9mzdM';
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = JSON.parse(e.postData.contents);
    var nome = String(d.unidade || '').trim();
    if (!nome) return saida({ ok: false, erro: 'Falta o nome da unidade.' });

    var aba = SpreadsheetApp.openById(PLANILHA_ID).getSheets()[0];
    var dados = aba.getDataRange().getDisplayValues();
    var cab = dados[0].map(function (h) { return normaliza(h); });
    var colUnidade = cab.indexOf('unidade');
    if (colUnidade < 0) return saida({ ok: false, erro: 'A planilha não tem a coluna "unidade".' });

    var linha = -1;
    for (var i = 1; i < dados.length; i++) {
      if (String(dados[i][colUnidade]).trim().toLowerCase() === nome.toLowerCase()) { linha = i + 1; break; }
    }
    if (linha < 0) {
      if (!d.criar) return saida({ ok: false, erro: 'Unidade não encontrada na planilha.' });
      linha = aba.getLastRow() + 1;
      aba.getRange(linha, colUnidade + 1).setNumberFormat('@').setValue(nome);
    }

    var valores = d.valores || {};
    var gravados = [];
    Object.keys(valores).forEach(function (chave) {
      var c = cab.indexOf(normaliza(chave));
      if (c < 0 || c === colUnidade) return;
      aba.getRange(linha, c + 1).setNumberFormat('@').setValue(String(valores[chave]));
      gravados.push(chave);
    });
    return saida({ ok: true, linha: linha, gravados: gravados });
  } catch (err) {
    return saida({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return saida({ ok: true, info: 'Placas ParX: ligação com a planilha ativa.' });
}

function normaliza(h) {
  return String(h).trim().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function saida(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ======== ligação da planilha com o site ========
   Menu "ParX" na planilha e coluna "abrir_no_site" com um link por unidade.
   Funciona quando este script está dentro da planilha (Extensões > Apps Script). */
var SITE_URL = 'https://luizavonwhately.github.io/parx-placas/';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('ParX')
    .addItem('Abrir o site das placas', 'abrirSite')
    .addItem('Abrir esta unidade no site', 'abrirUnidade')
    .addSeparator()
    .addItem('Criar/atualizar links do site', 'instalarLinks')
    .addToUi();
  try { instalarLinks(); } catch (e) {}
}

function instalarLinks() {
  var aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var ultima = aba.getLastColumn();
  var cab = aba.getRange(1, 1, 1, ultima).getValues()[0].map(function (h) { return normaliza(h); });
  var c = cab.indexOf('abrir_no_site');
  if (c < 0) c = ultima; // nova coluna no fim
  aba.getRange(1, c + 1).setFormula('={"abrir_no_site";ARRAYFORMULA(IF(A2:A="","",HYPERLINK("' + SITE_URL + '?unidade="&ENCODEURL(A2:A),"Abrir no site ↗")))}');
}

function abrirSite() { abrirUrl(SITE_URL, 'Abrindo o site das placas…'); }

function abrirUnidade() {
  var aba = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var linha = aba.getActiveCell().getRow();
  if (linha < 2) { SpreadsheetApp.getUi().alert('Clique numa célula da linha da unidade e tente de novo.'); return; }
  var nome = String(aba.getRange(linha, 1).getValue()).trim();
  if (!nome) { SpreadsheetApp.getUi().alert('Essa linha não tem nome de unidade na coluna A.'); return; }
  abrirUrl(SITE_URL + '?unidade=' + encodeURIComponent(nome), 'Abrindo ' + nome + ' no site…');
}

function abrirUrl(url, msg) {
  var html = HtmlService.createHtmlOutput('<p style="font-family:sans-serif">' + msg + ' <a href="' + url + '" target="_blank">Se não abrir, clique aqui.</a></p><script>window.open(' + JSON.stringify(url) + ',"_blank");setTimeout(function(){google.script.host.close()},1500);</script>').setWidth(360).setHeight(90);
  SpreadsheetApp.getUi().showModalDialog(html, 'Site das placas ParX');
}
