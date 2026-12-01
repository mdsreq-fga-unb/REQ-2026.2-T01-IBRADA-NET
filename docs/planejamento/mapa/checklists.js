/* Leitura de checklists por seção e conteúdo; nunca pela posição no corpo da issue. */
(function (global) {
  function normalizar(texto) {
    return String(texto).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
  }

  function lerSecoes(corpo) {
    var secoes = { criterios: [], dor: [], dod: [] }, cabecalhos = {}, atual = null, cerca = null;
    String(corpo || '').split(/\r?\n/).forEach(function (linha) {
      var bloco = linha.match(/^\s*(`{3,}|~{3,})/);
      if (bloco) { cerca = cerca ? (cerca === bloco[1][0] ? null : cerca) : bloco[1][0]; return; }
      if (cerca) return;
      var titulo = linha.match(/^\s*#{1,6}\s+(.+?)\s*#*\s*$/);
      if (titulo) {
        var nome = titulo[1].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        atual = /^criterios de aceitacao(?:\s|$)/.test(nome) ? 'criterios' :
          /^(dor|definition of ready)(?:\s|$)/.test(nome) ? 'dor' :
          /^(dod|definition of done)(?:\s|$)/.test(nome) ? 'dod' : null;
        if (atual) cabecalhos[atual] = (cabecalhos[atual] || 0) + 1;
        return;
      }
      var item = linha.match(/^\s*[-*+]\s+\[([ xX])\]\s+(.+)$/);
      if (atual && item) secoes[atual].push({ texto: normalizar(item[2]), marcado: item[1].toLowerCase() === 'x' });
    });
    // Duas seções com o mesmo título são ambíguas; não transportar suas marcações.
    Object.keys(secoes).forEach(function (chave) { if (cabecalhos[chave] > 1) secoes[chave] = []; });
    return secoes;
  }

  function alinhar(referencia, itens) {
    return referencia.reduce(function (indices, texto, i) {
      var iguais = itens.filter(function (item) { return item.texto === normalizar(texto); });
      if (iguais.length === 1 && iguais[0].marcado) indices.push(i);
      return indices;
    }, []);
  }

  function sincronizar(corpo, criterios, dor, dod) {
    var secoes = lerSecoes(corpo);
    var textos = secoes.criterios.map(function (item) { return item.texto; });
    var esperados = criterios.map(normalizar);
    return {
      criterios: alinhar(criterios, secoes.criterios),
      dor: alinhar(dor, secoes.dor),
      dod: alinhar(dod, secoes.dod),
      divergente: textos.length !== esperados.length || esperados.some(function (texto) {
        return textos.filter(function (outro) { return outro === texto; }).length !== 1;
      })
    };
  }

  var api = { normalizar: normalizar, lerSecoes: lerSecoes, alinhar: alinhar, sincronizar: sincronizar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.MAPA_CHECKLISTS = api;
})(typeof window !== 'undefined' ? window : globalThis);
