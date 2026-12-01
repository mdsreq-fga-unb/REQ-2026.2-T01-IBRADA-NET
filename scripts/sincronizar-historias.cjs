// O mapa é a fonte vigente. Este comando propaga suas histórias para as páginas.
// Uso: node scripts/sincronizar-historias.cjs [--check]
const fs = require('node:fs');
const path = require('node:path');
const raiz = path.resolve(__dirname, '..');
const ler = arquivo => fs.readFileSync(path.join(raiz, arquivo), 'utf8').replace(/\r\n/g, '\n');
const fonte = ler('docs/planejamento/mapa/dados.js');
const dados = JSON.parse(fonte.slice(fonte.indexOf('{'), fonte.lastIndexOf('}') + 1));
const divergentes = [];
for (const us of dados.us) {
  const arquivo = 'docs/user-stories/' + us.id.toLowerCase() + '.md';
  const anterior = ler(arquivo);
  const itens = us.criterios.map((texto, i) => '- [' + ((us.feitos || []).includes(i) ? 'x' : ' ') + '] ' + texto).join('\n');
  let atualizado = anterior.replace(/^# US\d+ — .+$/m, '# ' + us.id + ' — ' + us.nome)
    .replace(/^> Como .+$/m, '> ' + us.historia)
    .replace(/(## Critérios de aceitação\n)\s*[\s\S]*?(?=\n\*(?:Fonte|Origem))/,
      '$1\n' + itens + '\n')
    .replace(/^\*(?:Fonte|Origem):[^\n]*$/m,
      '*Fonte vigente: [mapa de rastreabilidade](../planejamento/rastreabilidade.md#mapa-interativo). Origem: [issue #' + us.issue + '](' + us.issueUrl + '). ' +
      (us.sincronizacaoIssue === 'pendente' ? 'Atualização da issue preparada, aguardando autorização.' : 'Texto da issue conferido em 30/11/2026.') + '*');
  if (atualizado === anterior && !anterior.includes(itens)) throw new Error('Seção não encontrada: ' + us.id);
  for (const campo of ['Ciclo Planejado', 'Maturidade']) {
    if (anterior.split('\n').filter(linha => linha.startsWith('| ' + campo + ' |')).length !== 1) {
      throw new Error('Metadado ausente ou duplicado: ' + us.id + ' / ' + campo);
    }
  }
  if (atualizado !== anterior) {
    divergentes.push(us.id);
    if (!process.argv.includes('--check')) fs.writeFileSync(path.join(raiz, arquivo), atualizado);
  }
}
if (process.argv.includes('--check') && divergentes.length) {
  console.error('Páginas divergentes do mapa: ' + divergentes.join(', '));
  process.exitCode = 1;
} else console.log(dados.us.length + ' histórias ' + (process.argv.includes('--check') ? 'conferidas.' : 'sincronizadas.'));
