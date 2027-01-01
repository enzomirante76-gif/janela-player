// Lê uma lista M3U e devolve [{nome, logo, grupo, url}].
function lerM3U(texto, base) {
  const linhas = texto.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/);
  // Um .m3u8 de vídeo (HLS) também começa com #EXTM3U: nesse caso é um canal só, não uma lista.
  if (/^#EXT-X-(TARGETDURATION|STREAM-INF)/m.test(texto)) {
    return base ? [{ nome: nomeDaUrl(base), logo: '', grupo: 'Sem categoria', url: base }] : [];
  }
  const canais = [];
  let info = null, grupoAtual = '';
  for (const bruta of linhas) {
    const l = bruta.trim();
    if (!l) continue;
    if (/^#EXTINF/i.test(l)) {
      info = lerExtinf(l);
    } else if (/^#EXTGRP:/i.test(l)) {
      grupoAtual = l.slice(8).trim();
    } else if (!l.startsWith('#')) {
      const url = completar(l, base);
      if (url) canais.push({
        nome: info?.nome || nomeDaUrl(url), logo: info?.logo || '',
        grupo: info?.grupo || grupoAtual || 'Sem categoria', url,
      });
      info = null;
      grupoAtual = '';
    }
  }
  return canais;
}

function lerExtinf(linha) {
  const attrs = {};
  // Tira os atributos chave="valor" antes de achar o nome, pois os valores podem ter vírgula.
  const resto = linha.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { attrs[k.toLowerCase()] = v.trim(); return ''; });
  const virgula = resto.indexOf(',');
  const logo = attrs['tvg-logo'] || attrs.logo || '';
  return {
    nome: (virgula >= 0 ? resto.slice(virgula + 1).trim() : '') || attrs['tvg-name'] || '',
    logo: /^(https?:|data:image\/)/i.test(logo) ? logo : '',
    grupo: (attrs['group-title'] || '').split(';')[0].trim(),
  };
}

function completar(endereco, base) {
  try {
    const u = new URL(endereco, base || undefined);
    return /^(https?|demo):$/.test(u.protocol) ? u.href : null;
  } catch { return null; }
}

function nomeDaUrl(url) {
  try { return decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() || new URL(url).hostname); }
  catch { return 'Canal'; }
}

if (typeof module !== 'undefined') module.exports = { lerM3U };
