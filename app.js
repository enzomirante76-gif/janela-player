// Ícones Lucide (licença ISC)
const ICONES = {
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />",
 "list": "<path d=\"M3 12h.01\" /><path d=\"M3 18h.01\" /><path d=\"M3 6h.01\" /><path d=\"M8 12h13\" /><path d=\"M8 18h13\" /><path d=\"M8 6h13\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "calendar-days": "<path d=\"M8 2v4\" /><path d=\"M16 2v4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M3 10h18\" /><path d=\"M8 14h.01\" /><path d=\"M12 14h.01\" /><path d=\"M16 14h.01\" /><path d=\"M8 18h.01\" /><path d=\"M12 18h.01\" /><path d=\"M16 18h.01\" />",
 "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /><path d=\"M16 2v4\" /><path d=\"M8 2v4\" /><path d=\"M3 10h5\" /><path d=\"M17.5 17.5 16 16.3V14\" /><circle cx=\"16\" cy=\"16\" r=\"6\" />",
 "film": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M7 3v18\" /><path d=\"M3 7.5h4\" /><path d=\"M3 12h18\" /><path d=\"M3 16.5h4\" /><path d=\"M17 3v18\" /><path d=\"M17 7.5h4\" /><path d=\"M17 16.5h4\" />",
 "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /><path d=\"M12 8v13\" /><path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /><path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />",
 "external-link": "<path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />",

 "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />",
 "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
 "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /><path d=\"m21 21-4.3-4.3\" />",
 "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />",
 "play": "<polygon points=\"6 3 20 12 6 21 6 3\" />",
 "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" />",
 "volume-2": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /><path d=\"M16 9a5 5 0 0 1 0 6\" /><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />",
 "volume-x": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /><line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\" /><line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\" />",
 "maximize": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /><path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />",
 "minimize": "<path d=\"M8 3v3a2 2 0 0 1-2 2H3\" /><path d=\"M21 8h-3a2 2 0 0 1-2-2V3\" /><path d=\"M3 16h3a2 2 0 0 1 2 2v3\" /><path d=\"M16 21v-3a2 2 0 0 1 2-2h3\" />",
 "skip-back": "<polygon points=\"19 20 9 12 19 4 19 20\" /><line x1=\"5\" x2=\"5\" y1=\"19\" y2=\"5\" />",
 "skip-forward": "<polygon points=\"5 4 15 12 5 20 5 4\" /><line x1=\"19\" x2=\"19\" y1=\"5\" y2=\"19\" />",
 "list-plus": "<path d=\"M11 12H3\" /><path d=\"M16 6H3\" /><path d=\"M16 18H3\" /><path d=\"M18 9v6\" /><path d=\"M21 12h-6\" />",
 "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><polyline points=\"17 8 12 3 7 8\" /><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\" />",
 "link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\" /><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\" />",
 "trash-2": "<path d=\"M3 6h18\" /><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\" /><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\" /><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\" /><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\" />",
 "tv": "<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\" /><polyline points=\"17 2 12 7 7 2\" />",
 "loader-circle": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />",
 "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
 "layout-grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />",
 "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />",
 "folder": "<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />"
};

{
const { useState, useEffect, useMemo, useRef, useCallback } = React;
const html = htm.bind(React.createElement);
const Icone = ({ n, s = 20, cheio, className = '' }) => html`<svg width=${s} height=${s} viewBox="0 0 24 24" aria-hidden="true"
  fill=${cheio ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
  className=${'shrink-0 ' + className} dangerouslySetInnerHTML=${{ __html: ICONES[n] }} />`;

const guardar = (k, v) => { try { localStorage.setItem('jp-' + k, JSON.stringify(v)); return true; } catch { return false; } };
const pegar = (k, padrao) => { try { return JSON.parse(localStorage.getItem('jp-' + k)) ?? padrao; } catch { return padrao; } };
const limpa = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const TODOS = '*', FAVORITOS = '★', PAGINA = 120;

const EXEMPLO = {
  id: 'exemplo', nome: 'Canais abertos', origem: '',
  canais: window.CANAIS.map(c => ({ ...c, app: true })).concat([
    ['Teste: barras', 'Demonstração', 'demo:barras.m3u8'],
    ['Teste: movimento', 'Demonstração', 'demo:relogio.m3u8'],
    ['Teste: cores', 'Demonstração', 'demo:cores.m3u8'],
  ].map(([nome, grupo, url]) => ({ nome, grupo, url, logo: '' }))),
};

const CINEMA = { id: 'cinema', nome: 'Filmes em domínio público', canais: window.FILMES.map(f => ({ ...f, filme: true })) };
const tempo = s => { s = Math.floor(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

// Programação: guia.json é refeito duas vezes por dia no GitHub (veja ferramentas/guia.py).
const GUIA = ['https://raw.githubusercontent.com/enzomirante76-gif/janela-player/main/guia.json', 'guia.json'];
async function baixarGuia() {
  for (const u of GUIA) try { const r = await fetch(u); if (r.ok) return (await r.json()).canais || {}; } catch {}
  return {};
}
const hora = m => new Date(m * 60000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const dia = m => new Date(m * 60000).toLocaleDateString('pt-BR', { weekday: 'long' });

// A prévia do Claude bloqueia endereços de fora; este aviso do navegador permite explicar isso a quem usa.
let bloqueado = false;
document.addEventListener('securitypolicyviolation', e => { if (/^(connect|media)-src/.test(e.effectiveDirective)) bloqueado = true; });
const AVISO_PREVIA = 'Esta prévia dentro do Claude não pode acessar endereços de fora.';

// Entrega ao hls.js os sinais de teste que ficam em demo.js.
class CarregadorDemo {
  constructor() { this.stats = { aborted: false, loaded: 0, total: 0, retry: 0, chunkCount: 0, bwEstimate: 0, loading: { start: 0, first: 0, end: 0 }, parsing: { start: 0, end: 0 }, buffering: { start: 0, first: 0, end: 0 } }; }
  load(ctx, cfg, cb) {
    this.context = ctx;
    const t = performance.now(), nome = ctx.url.split(/[:/]/).pop(), d = window.DEMO[nome];
    this.timer = setTimeout(() => {
      if (!d) return cb.onError({ code: 404, text: 'não encontrado' }, ctx, null, this.stats);
      const data = ctx.responseType === 'arraybuffer' ? Uint8Array.from(atob(d), c => c.charCodeAt(0)).buffer : d;
      const n = data.byteLength || data.length;
      Object.assign(this.stats, { loaded: n, total: n, loading: { start: t, first: t + 1, end: performance.now() + 1 } });
      cb.onSuccess({ url: ctx.url, data, code: 200 }, this.stats, ctx, null);
    }, 0);
  }
  abort() { clearTimeout(this.timer); }
  destroy() { this.abort(); }
}

const botao = 'inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg px-4 font-semibold transition-colors disabled:opacity-50';
const redondo = 'grid place-items-center w-11 h-11 rounded-full text-texto hover:bg-white/15';

function Logo({ c }) {
  const [falhou, setFalhou] = useState(false);
  useEffect(() => setFalhou(false), [c.logo]);
  if (c.filme && !falhou) return html`<span className="block w-full aspect-video bg-black rounded-lg overflow-hidden">
    <img src=${c.logo} alt="" loading="lazy" onError=${() => setFalhou(true)} className="w-full h-full object-cover" /></span>`;
  if (c.logo && !falhou) return html`<span className="grid place-items-center w-full aspect-video bg-papel rounded-lg p-3">
    <img src=${c.logo} alt="" loading="lazy" onError=${() => setFalhou(true)} className="max-w-full max-h-full min-h-0 object-contain" /></span>`;
  const cores = ['#ffb39e', '#f6d06f', '#8fd6c8', '#a9cdf2', '#dcbcf0', '#c5dc8a', '#f2b8c9', '#e5d3b3'];
  let h = 0; for (const x of c.nome) h = (h * 31 + x.charCodeAt(0)) >>> 0;
  const partes = c.nome.replace(/^Teste: /, '').split(/[\s\-_.]+/).filter(Boolean);
  const sigla = (partes.length > 1 ? partes.slice(0, 3).map(p => p[0]).join('') : (partes[0] || '?').slice(0, 3)).toUpperCase();
  return html`<span aria-hidden="true" style=${{ background: cores[h % cores.length] }}
    className="grid place-items-center w-full aspect-video rounded-lg text-fundo text-2xl font-bold">${sigla}</span>`;
}

function Programacao({ proximos, minuto }) {
  const [tudo, setTudo] = useState(false);
  const vistos = tudo ? proximos.slice(0, 40) : proximos.slice(0, 5);
  return html`<section aria-labelledby="t-prog" className="mx-4 sm:mx-0 mt-4 rounded-xl bg-painel p-4">
    <h2 id="t-prog" className="m-0 mb-2 flex items-center gap-2 text-lg font-bold"><${Icone} n="calendar-clock" className="text-coral" />Programação</h2>
    <ol className="list-none m-0 p-0">${vistos.map(([a, b, t], i) => { const agora = a <= minuto && minuto < b;
      const novoDia = i > 0 && dia(a) !== dia(vistos[i - 1][0]);
      return html`<${React.Fragment} key=${a}>${novoDia && html`<li className="pt-3 pb-1 text-sm text-fraco capitalize">${dia(a)}</li>`}
        <li aria-current=${agora ? 'true' : undefined} className=${'flex gap-4 py-1.5 ' + (agora ? 'font-semibold' : '')}>
        <span className=${'shrink-0 w-12 tabular-nums ' + (agora ? 'text-coral' : 'text-fraco')}>${hora(a)}</span>
        <span className="flex-1 min-w-0">${t}${agora && html`<span aria-hidden="true" className="block h-1 mt-1.5 rounded bg-linha overflow-hidden"><span className="block h-full bg-coral" style=${{ width: (minuto - a) / (b - a) * 100 + '%' }} /></span>`}</span></li><//>`; })}</ol>
    ${proximos.length > 5 && html`<button onClick=${() => setTudo(x => !x)} aria-expanded=${tudo} className=${botao + ' mt-2 bg-alto hover:bg-linha'}>${tudo ? 'Mostrar menos' : 'Ver mais horários'}</button>`}
    <p className="m-0 mt-3 text-sm text-fraco">Os horários podem mudar sem aviso da emissora.</p></section>`;
}

function Player({ canal, agora, fila, noAr, aoAbrir, anterior, favorito, aoFavoritar, aoTrocar, aoFechar }) {
  const video = useRef(), caixa = useRef(), timer = useRef();
  const [estado, setEstado] = useState('carregando'); // carregando | tocando | pausado | erro
  const [erro, setErro] = useState('');
  const [volume, setVolume] = useState(() => pegar('volume', 0.8));
  const [mudo, setMudo] = useState(false);
  const [cheia, setCheia] = useState(false);
  const [controles, setControles] = useState(true);
  const [tentativa, setTentativa] = useState(0);
  const [pos, setPos] = useState(0), [dur, setDur] = useState(0);
  const filme = !!canal.filme;
  const [painel, setPainel] = useState(false), atual = useRef();
  const i0 = Math.max(0, fila.indexOf(canal) - 60), vizinhos = painel ? fila.slice(i0, i0 + 150) : [];
  useEffect(() => { if (!painel) return;
    // O Tailwind cria os estilos da lista logo depois que ela aparece; antes disso não há o que rolar.
    const espera = setTimeout(() => { const a = atual.current, ul = a?.closest('ul'); if (!ul) return;
      ul.scrollTop += a.getBoundingClientRect().top - ul.getBoundingClientRect().top - ul.clientHeight / 2 + a.offsetHeight / 2; a.focus({ preventScroll: true }); }, 120);
    return () => clearTimeout(espera);
  }, [painel]);

  useEffect(() => {
    const v = video.current, { url } = canal;
    let hls, vivo = true;
    setEstado('carregando'); setErro(''); setPos(0); setDur(0); bloqueado = false;
    // Filmes continuam de onde a pessoa parou.
    const salvar = () => { if (!filme || !v.duration) return; const p = pegar('posicoes', {}); if (v.currentTime > 30 && v.currentTime < v.duration - 60) p[url] = Math.floor(v.currentTime); else delete p[url]; guardar('posicoes', p); };
    const retomar = () => { setDur(v.duration || 0); const p = pegar('posicoes', {})[url]; if (filme && p) v.currentTime = p; };
    const relogio = setInterval(salvar, 5000);
    v.addEventListener('loadedmetadata', retomar); addEventListener('pagehide', salvar);
    const falhar = msg => { if (vivo) { setErro(msg); setEstado('erro'); hls?.destroy(); hls = null; } };
    const explicar = status => bloqueado ? AVISO_PREVIA + ' Use os sinais de teste aqui; os outros canais tocam na versão para hospedar.'
      : location.protocol === 'https:' && url.startsWith('http:') ? 'Este canal usa endereço http, sem segurança, e o navegador o bloqueia em páginas https.'
      : status ? `O servidor do canal recusou o acesso (erro ${status}).`
      : filme ? 'O filme não abriu. O Internet Archive pode estar lento ou fora do ar; tente de novo daqui a pouco.'
      : 'O canal não respondeu, ou o servidor dele não permite tocar em outros sites.';
    const tocar = () => v.play().catch(e => {
      // Navegadores podem impedir o início com som: toca sem som e a pessoa liga depois.
      if (e.name === 'NotAllowedError' && !v.muted) { v.muted = true; setMudo(true); v.play().catch(() => vivo && setEstado('pausado')); }
    });
    const demo = url.startsWith('demo:'), direto = /\.(mp4|webm|m4v|mov)(\?|$)/i.test(url);
    v.loop = demo;
    if (!direto && Hls.isSupported()) {
      let recuperou = false;
      hls = new Hls({ ...(demo ? { loader: CarregadorDemo } : {}), manifestLoadingMaxRetry: 1, levelLoadingMaxRetry: 2 });
      hls.on(Hls.Events.MANIFEST_PARSED, tocar);
      hls.on(Hls.Events.ERROR, (_, d) => {
        if (!d.fatal) return;
        if (d.type === Hls.ErrorTypes.MEDIA_ERROR && !recuperou) { recuperou = true; hls.recoverMediaError(); return; }
        // O aviso de bloqueio do navegador pode chegar logo depois do erro.
        setTimeout(() => falhar(d.type === Hls.ErrorTypes.NETWORK_ERROR ? explicar(d.response?.code)
          : 'O formato deste canal não é aceito pelo navegador.'), 50);
      });
      hls.loadSource(url); hls.attachMedia(v);
    } else if (direto || v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = url; tocar();
      v.onerror = () => setTimeout(() => falhar(demo ? 'Os sinais de teste não funcionam neste navegador.' : explicar()), 50);
    } else falhar('Este navegador não toca transmissões HLS. Tente o Chrome, Edge ou Firefox.');
    return () => { salvar(); clearInterval(relogio); removeEventListener('pagehide', salvar); v.removeEventListener('loadedmetadata', retomar); vivo = false; v.onerror = null; hls?.destroy(); v.removeAttribute('src'); v.load(); };
  }, [canal.url, tentativa]);

  useEffect(() => { video.current.volume = volume; guardar('volume', volume); }, [volume]);
  useEffect(() => { video.current.muted = mudo; }, [mudo]);
  useEffect(() => {
    const f = () => setCheia(!!(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener('fullscreenchange', f);
    return () => { document.removeEventListener('fullscreenchange', f); clearTimeout(timer.current); };
  }, []);

  const mostrar = () => { setControles(true); clearTimeout(timer.current); timer.current = setTimeout(() => setControles(false), 3500); };
  useEffect(mostrar, [canal.url]);
  const pular = s => { const v = video.current; if (v.duration) { v.currentTime = Math.min(v.duration - 1, Math.max(0, v.currentTime + s)); setPos(v.currentTime); } };
  const alternar = () => { const v = video.current; v.paused ? v.play().catch(() => {}) : v.pause(); };
  const telaCheia = () => {
    const c = caixa.current, v = video.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (c.requestFullscreen) c.requestFullscreen().then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
    else v.webkitEnterFullscreen?.();
  };

  useEffect(() => {
    const t = e => {
      if (painel && ['Escape', 'Backspace'].includes(e.key)) { setPainel(false); e.preventDefault(); return; }
      if (e.target.closest('input,textarea,dialog,button,a') || e.ctrlKey || e.metaKey || e.altKey) return;
      const acao = { ' ': alternar, k: alternar, f: telaCheia, m: () => setMudo(x => !x), ArrowRight: () => filme ? pular(10) : aoTrocar(1), ArrowLeft: () => filme ? pular(-10) : aoTrocar(-1), l: () => setPainel(p => !p), ChannelUp: () => aoTrocar(1), ChannelDown: () => aoTrocar(-1),
        ...(document.fullscreenElement ? { ArrowUp: () => setPainel(true), ArrowDown: () => { mostrar(); setTimeout(() => caixa.current?.querySelector('[data-tocar]')?.focus(), 50); } } : {}) }[e.key];
      if (acao) { e.preventDefault(); acao(); mostrar(); }
    };
    addEventListener('keydown', t); return () => removeEventListener('keydown', t);
  }, [aoTrocar, filme, painel]);

  const visivel = controles || painel || estado !== 'tocando';
  return html`<section aria-label="Player" className="bg-black sm:rounded-xl overflow-hidden">
    <div ref=${caixa} onPointerMove=${mostrar} onPointerDown=${mostrar} onFocus=${mostrar}
      className=${'relative bg-black w-full ' + (cheia ? 'h-full' : 'aspect-video max-h-[62vh]')}>
      <video ref=${video} playsInline className="absolute inset-0 w-full h-full"
        onPlaying=${() => setEstado('tocando')} onPause=${() => setEstado(s => s === 'erro' ? s : 'pausado')}
        onWaiting=${() => setEstado('carregando')} onTimeUpdate=${e => filme && setPos(e.target.currentTime)} onClick=${() => visivel && matchMedia('(hover:hover)').matches && alternar()} onDoubleClick=${telaCheia} />
      ${estado === 'carregando' && html`<div role="status" className="absolute inset-0 grid place-items-center pointer-events-none">
        <span className="flex flex-col items-center gap-2"><${Icone} n="loader-circle" s=${44} className="animate-spin text-coral" /><span>${filme ? 'Carregando filme' : 'Carregando canal'}</span></span></div>`}
      ${estado === 'erro' && html`<div role="alert" className="absolute inset-x-0 top-14 bottom-14 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="m-0 max-w-md text-[15px]">${erro}</p>
        <button id="tentar" onClick=${() => setTentativa(t => t + 1)} className=${botao + ' bg-coral text-fundo'}><${Icone} n="refresh-cw" />Tentar de novo</button></div>`}
      <div className=${'absolute inset-x-0 top-0 flex items-center gap-2 p-2 pl-4 bg-gradient-to-b from-black/80 to-transparent transition-opacity ' + (visivel ? '' : 'opacity-0 pointer-events-none')}>
        <div className="flex-1 min-w-0"><p className="m-0 truncate font-semibold text-lg leading-tight">${canal.nome}</p>
          ${agora && html`<p className="m-0 truncate text-sm">${agora[2]}, até ${hora(agora[1])}</p>`}</div>
        ${anterior && html`<button onClick=${() => aoAbrir(anterior, fila)} aria-label=${'Voltar para ' + anterior.nome} title=${'Voltar para ' + anterior.nome} className=${redondo}><${Icone} n="history" /></button>`}
        <button onClick=${() => setPainel(p => !p)} aria-expanded=${painel} aria-label=${filme ? 'Lista de filmes' : 'Lista de canais'} className=${redondo + (painel ? ' !text-coral' : '')}><${Icone} n="list" s=${22} /></button>
        <button onClick=${aoFavoritar} aria-pressed=${favorito} aria-label="Favoritar canal" className=${redondo + (favorito ? ' !text-coral' : '')}><${Icone} n="star" cheio=${favorito} /></button>
        <button onClick=${aoFechar} aria-label="Fechar player" className=${redondo}><${Icone} n="x" s=${22} /></button>
      </div>
      ${painel && html`<ul aria-label=${filme ? 'Lista de filmes' : 'Lista de canais'} className="absolute z-10 right-0 top-14 bottom-0 w-[78%] max-w-[340px] m-0 p-2 list-none overflow-y-auto bg-fundo">
        ${vizinhos.map((c, i) => { const ar = noAr(c); return html`<li key=${c.url + i}><button ref=${c === canal ? atual : null} onClick=${() => { aoAbrir(c, fila); if (!cheia) setPainel(false); }} aria-current=${c === canal ? 'true' : undefined}
          className=${'w-full text-left rounded-lg px-3 py-2 min-h-[44px] ' + (c === canal ? 'bg-coral text-fundo' : 'hover:bg-alto')}><span className="block truncate font-semibold">${c.nome}</span>
          <span className=${'block truncate text-sm ' + (c === canal ? '' : 'text-fraco')}>${ar ? ar[2] : c.info || c.grupo}</span></button></li>`; })}</ul>`}
      <div className=${'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent transition-opacity ' + (visivel ? '' : 'opacity-0 pointer-events-none')}>
        ${filme && dur > 0 && html`<div className="flex items-center gap-3 px-4 pt-4 text-sm tabular-nums"><span>${tempo(pos)}</span>
          <input id="posicao" type="range" min="0" max=${Math.floor(dur)} step="1" value=${Math.floor(pos)} aria-label="Posição do filme" aria-valuetext=${tempo(pos)} className="flex-1 min-w-0 h-8"
            onChange=${e => { video.current.currentTime = +e.target.value; setPos(+e.target.value); }} /><span>${tempo(dur)}</span></div>`}
        <div className="flex items-center gap-1 p-2">
        <button onClick=${() => aoTrocar(-1)} aria-label=${filme ? 'Filme anterior' : 'Canal anterior'} className=${redondo}><${Icone} n="skip-back" /></button>
        <button data-tocar onClick=${alternar} aria-label=${estado === 'pausado' ? 'Reproduzir' : 'Pausar'} className=${redondo}><${Icone} n=${estado === 'pausado' ? 'play' : 'pause'} s=${26} cheio /></button>
        <button onClick=${() => aoTrocar(1)} aria-label=${filme ? 'Próximo filme' : 'Próximo canal'} className=${redondo}><${Icone} n="skip-forward" /></button>
        <span className="flex-1" />
        <button onClick=${() => setMudo(m => !m)} aria-label=${mudo ? 'Ligar o som' : 'Desligar o som'} className=${redondo}><${Icone} n=${mudo || !volume ? 'volume-x' : 'volume-2'} s=${22} /></button>
        <input id="volume" type="range" min="0" max="1" step="0.05" aria-label="Volume" value=${mudo ? 0 : volume} className="w-20 sm:w-28 h-11"
          onChange=${e => { setVolume(+e.target.value); setMudo(+e.target.value === 0); }} />
        <button onClick=${telaCheia} aria-label=${cheia ? 'Sair da tela cheia' : 'Tela cheia'} className=${redondo}><${Icone} n=${cheia ? 'minimize' : 'maximize'} s=${22} /></button>
      </div></div>
    </div>
  </section>`;
}

function Listas({ listas, ativa, aoUsar, aoAdicionar, aoApagar, aoFechar }) {
  const ref = useRef(), arquivo = useRef();
  const [url, setUrl] = useState(''), [msg, setMsg] = useState(''), [ocupado, setOcupado] = useState(false), [solta, setSolta] = useState(false);
  useEffect(() => { ref.current.showModal(); }, []);
  const receber = (texto, nome, origem) => {
    const canais = lerM3U(texto, origem);
    if (!canais.length) { setMsg('Não encontrei canais nessa lista. Confira se é um arquivo M3U.'); return; }
    const aviso = aoAdicionar({ id: String(Date.now()), nome, origem: origem || '', canais });
    if (aviso) setMsg(aviso); else ref.current.close();
  };
  const baixar = async e => {
    e.preventDefault();
    let u; try { u = new URL(url.trim()); if (!/^https?:$/.test(u.protocol)) throw 0; } catch { setMsg('Cole um endereço completo, começando com https:// ou http://'); return; }
    setOcupado(true); setMsg(''); bloqueado = false;
    try {
      const r = await fetch(u.href);
      if (!r.ok) throw new Error(`O servidor recusou o endereço (erro ${r.status}).`);
      receber(await r.text(), u.hostname, u.href);
    } catch (e) {
      await new Promise(r => setTimeout(r, 50));
      setMsg(bloqueado ? AVISO_PREVIA + ' Baixe a lista e envie o arquivo aqui embaixo.'
        : e instanceof TypeError ? 'O servidor da lista não permite que sites a leiam. Baixe a lista e envie o arquivo aqui embaixo.' : e.message);
    }
    setOcupado(false);
  };
  const ler = async f => { if (f) receber(await f.text(), f.name.replace(/\.m3u8?$/i, '')); };
  return html`<dialog ref=${ref} onClose=${aoFechar} aria-labelledby="t-listas"
    className="m-auto w-[min(560px,calc(100vw-24px))] max-h-[92dvh] overflow-y-auto rounded-2xl bg-painel text-texto p-5 sm:p-7 backdrop:bg-black/70 border-0">
    <div className="flex items-center justify-between"><h2 id="t-listas" className="m-0 text-2xl font-bold">Suas listas</h2>
      <button onClick=${() => ref.current.close()} aria-label="Fechar" className=${redondo + ' -mr-2'}><${Icone} n="x" s=${22} /></button></div>
    <form onSubmit=${baixar} className="mt-4">
      <label htmlFor="url-lista" className="block font-semibold mb-2">Endereço da lista M3U</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input id="url-lista" value=${url} onChange=${e => setUrl(e.target.value)} inputMode="url" autoComplete="off" autoCapitalize="off" placeholder="https://exemplo.com/lista.m3u"
          className="shrink-0 sm:shrink sm:flex-1 min-w-0 h-12 rounded-lg bg-fundo border border-linha px-4 text-base text-texto placeholder:text-fraco" />
        <button disabled=${ocupado} className=${botao + ' h-12 bg-coral text-fundo hover:bg-[#ff9378]'}>${ocupado ? 'Abrindo…' : 'Abrir lista'}</button></div>
    </form>
    <button onClick=${() => arquivo.current.click()} onDragOver=${e => { e.preventDefault(); setSolta(true); }} onDragLeave=${() => setSolta(false)}
      onDrop=${e => { e.preventDefault(); setSolta(false); ler(e.dataTransfer.files[0]); }}
      className=${'mt-4 w-full flex items-center gap-4 text-left rounded-xl border border-dashed p-4 hover:bg-alto ' + (solta ? 'border-coral bg-alto' : 'border-[#6d6d75]')}>
      <${Icone} n="upload" s=${26} className="text-coral" /><span><b className="block">Enviar arquivo .m3u</b><span className="text-fraco text-[15px]">Toque para escolher ou arraste até aqui</span></span></button>
    <input id="arquivo-lista" ref=${arquivo} type="file" accept=".m3u,.m3u8,audio/x-mpegurl,application/x-mpegurl,application/vnd.apple.mpegurl,text/plain,*/*" hidden
      onChange=${e => { ler(e.target.files[0]); e.target.value = ''; }} />
    ${msg && html`<p role="alert" className="flex gap-2 mt-4 mb-0 rounded-lg bg-[#4a2319] text-[#ffe0d6] p-3 text-[15px]"><${Icone} n="circle-alert" />${msg}</p>`}
    <ul className="list-none p-0 mt-5 mb-0 border-t border-linha">${listas.map(l => html`<li key=${l.id} className="flex items-center gap-1 border-b border-linha py-1">
      <button onClick=${() => { aoUsar(l.id); ref.current.close(); }} className="flex-1 min-w-0 flex items-center gap-3 min-h-[52px] text-left rounded-lg px-2 hover:bg-alto">
        <${Icone} n="tv" className=${l.id === ativa ? 'text-coral' : 'text-fraco'} /><span className="min-w-0"><b className="block truncate">${l.nome}</b>
        <span className="text-fraco text-sm">${l.canais.length} canais${l.id === ativa ? ', em uso' : ''}</span></span></button>
      ${l.id !== 'exemplo' && html`<button onClick=${() => aoApagar(l.id)} aria-label=${'Apagar ' + l.nome} className=${redondo}><${Icone} n="trash-2" /></button>`}</li>`)}</ul>
    <p className="text-fraco text-sm mt-4 mb-0">As listas ficam só neste navegador. Use apenas listas que você tem direito de assistir.</p>
  </dialog>`;
}

// Navegação por setas (teclado e controle remoto): leva o foco ao item mais próximo naquela direção.
function mover(dir) {
  const raiz = document.querySelector('dialog[open]') || document.fullscreenElement || document.body;
  const todos = [...raiz.querySelectorAll('button,a[href],input:not([hidden])')].filter(e => !e.disabled && (e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : e.offsetParent));
  const a = document.activeElement;
  if (!a || a === document.body || !raiz.contains(a)) { (raiz.querySelector('main button') || todos[0])?.focus(); return; }
  const p = a.getBoundingClientRect(), vert = dir === 'ArrowUp' || dir === 'ArrowDown';
  let melhor = null, menor = Infinity;
  for (const e of todos) {
    if (e === a) continue;
    const q = e.getBoundingClientRect();
    const longe = { ArrowRight: q.left - p.right, ArrowLeft: p.left - q.right, ArrowDown: q.top - p.bottom, ArrowUp: p.top - q.bottom }[dir];
    if (longe < -6) continue;
    const [a1, a2, b1, b2] = vert ? [p.left, p.right, q.left, q.right] : [p.top, p.bottom, q.top, q.bottom];
    const lado = Math.max(0, b1 - a2, a1 - b2), centro = Math.abs((a1 + a2 - b1 - b2) / 2);
    const custo = Math.max(0, longe) + lado * (vert ? 2 : 6) + centro * 0.15;
    if (custo < menor) { menor = custo; melhor = e; }
  }
  if (melhor) { melhor.focus({ preventScroll: true }); melhor.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
}

function Cartao({ c, ativo, favorito, ar, aoAbrir, aoFavoritar, feito }) {
  return html`<div className=${'relative min-w-0 h-full rounded-xl bg-painel hover:bg-alto ' + (ativo ? 'ring-2 ring-coral' : '')}>
    <button onClick=${aoAbrir} className="block w-full h-full text-left p-2 rounded-xl scroll-my-20"><${Logo} c=${c} />
      ${feito > 0 && html`<span className="block h-1 mt-1 rounded bg-linha overflow-hidden"><span className="block h-full bg-coral" style=${{ width: feito + '%' }} /></span>`}
      <span className="block pl-1 pr-9 pt-2 font-semibold leading-snug truncate">${c.nome}</span>
      <span className=${'block pl-1 pr-9 pb-1 text-sm ' + (ar ? 'text-[#ffb39e] truncate' : c.info ? 'text-fraco min-h-[44px]' : 'text-fraco truncate')}>${ar ? 'Agora: ' + ar[2] : c.info || c.grupo}</span></button>
    <button onClick=${aoFavoritar} aria-pressed=${favorito} aria-label=${'Favoritar ' + c.nome}
      className=${'absolute right-0 bottom-1 grid place-items-center w-11 h-11 rounded-full ' + (favorito ? 'text-coral' : 'text-fraco hover:text-texto')}><${Icone} n="star" cheio=${favorito} /></button></div>`;
}

function Faixa({ titulo, itens, cartao, verTodos }) {
  const ref = useRef();
  const rolar = d => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  if (!itens.length) return null;
  return html`<section className="pt-7" aria-label=${titulo}>
    <div className="flex items-center gap-1 px-4 sm:px-0 pb-1"><h2 className="m-0 flex-1 min-w-0 truncate text-xl font-bold">${titulo}</h2>
      ${verTodos && html`<button onClick=${verTodos} className="min-h-[44px] px-3 rounded-lg text-[#ffb39e] font-semibold hover:bg-alto">Ver todos</button>`}
      <button tabIndex="-1" onClick=${() => rolar(-1)} aria-label=${'Voltar em ' + titulo} className=${redondo + ' !hidden sm:!grid'}><${Icone} n="chevron-left" s=${22} /></button>
      <button tabIndex="-1" onClick=${() => rolar(1)} aria-label=${'Avançar em ' + titulo} className=${redondo + ' !hidden sm:!grid'}><${Icone} n="chevron-right" s=${22} /></button></div>
    <ul ref=${ref} className="list-none m-0 flex gap-3 overflow-x-auto snap-x px-4 sm:px-1 py-1 scroll-px-4 sm:scroll-px-1" style=${{ scrollbarWidth: 'thin', scrollbarColor: '#3a3a40 transparent' }}>
      ${itens.map((c, i) => html`<li key=${c.url + i} className="snap-start shrink-0 w-[164px] sm:w-[190px]">${cartao(c, itens)}</li>`)}</ul></section>`;
}

// Guia em linha do tempo: um canal por linha, 4 pixels por minuto.
function Guia({ canais, proximos, minuto, canal, aoAbrir }) {
  const PX = 4, HORAS = 8, ini = Math.floor(minuto / 30) * 30, fim = ini + HORAS * 60;
  const nome = 'sticky left-0 z-10 shrink-0 w-[104px] sm:w-[170px] bg-fundo';
  return html`<div className="mx-4 sm:mx-0 overflow-x-auto rounded-xl border border-linha" style=${{ scrollPaddingLeft: '180px' }}>
    <div className="relative w-max">
      <div className="flex text-sm text-fraco border-b border-linha"><div className=${nome + ' px-3 py-2'}>Canal</div>
        ${Array.from({ length: HORAS * 2 }, (_, i) => html`<div key=${i} style=${{ width: 30 * PX }} className="shrink-0 py-2 pl-2 tabular-nums border-l border-linha">${hora(ini + i * 30)}</div>`)}</div>
      ${canais.map(c => html`<div key=${c.url} className="flex border-b border-linha last:border-0">
        <div className=${nome + ' flex items-center px-3 text-[15px] font-semibold leading-tight ' + (canal === c ? 'text-coral' : '')}>${c.nome}</div>
        <div className="relative h-[60px]" style=${{ width: HORAS * 60 * PX }}>
          ${proximos(c).filter(p => p[0] < fim).map(([a, b, t]) => { const x = Math.max(a, ini), w = (Math.min(b, fim) - x) * PX, ja = a <= minuto && minuto < b;
            return html`<button key=${a} onClick=${() => aoAbrir(c, canais)} title=${`${t}, ${hora(a)} às ${hora(b)}`} aria-label=${`${t} em ${c.nome}, ${hora(a)} às ${hora(b)}`}
              style=${{ left: (x - ini) * PX + 1, width: Math.max(4, w - 3) }} className=${'absolute top-1 bottom-1 rounded-md px-2 text-left overflow-hidden ' + (ja ? 'bg-[#6b3020] hover:bg-[#85402c]' : 'bg-painel hover:bg-alto')}>
              ${w > 50 && html`<span className="block truncate text-[15px] font-semibold">${t}</span><span className="block truncate text-[13px] text-[#d6d3cc]">${hora(a)} às ${hora(b)}</span>`}</button>`; })}</div></div>`)}
      <div aria-hidden="true" className="absolute top-0 bottom-0 pointer-events-none flex"><div className="w-[104px] sm:w-[170px]" /><div className="w-0.5 bg-coral" style=${{ marginLeft: (minuto - ini) * PX }} /></div>
    </div></div>`;
}

const SECOES = [['inicio', 'Início', 'house'], ['tv', 'TV ao vivo', 'tv'], ['guia', 'Guia de programação', 'calendar-days'], ['filmes', 'Filmes', 'film'], ['servicos', 'Serviços grátis', 'gift']];

function App() {
  const [listas, setListas] = useState(() => [EXEMPLO, ...pegar('listas', [])]);
  const [ativa, setAtiva] = useState(() => pegar('ativa', 'exemplo'));
  const [favs, setFavs] = useState(() => pegar('favoritos', []));
  const [recentes, setRecentes] = useState(() => pegar('recentes', []));
  const [secao, setSecao] = useState('inicio');
  const [grupo, setGrupo] = useState(TODOS), [busca, setBusca] = useState('');
  const [tocando, setTocando] = useState(null); // { canal, fila }
  const [menu, setMenu] = useState(false), [modal, setModal] = useState(false), [limite, setLimite] = useState(PAGINA);
  const topo = useRef();
  const [guia, setGuia] = useState({}), [minuto, setMinuto] = useState(() => Math.floor(Date.now() / 60000));
  useEffect(() => { baixarGuia().then(setGuia);
    const m = setInterval(() => setMinuto(Math.floor(Date.now() / 60000)), 30000), g = setInterval(() => baixarGuia().then(setGuia), 3 * 3600000);
    return () => { clearInterval(m); clearInterval(g); }; }, []);

  const canal = tocando?.canal;
  const inicio = secao === 'inicio', filmes = secao === 'filmes', servicos = secao === 'servicos', naGuia = secao === 'guia';
  const tv = listas.find(l => l.id === ativa) || EXEMPLO;
  const lista = useMemo(() => filmes ? CINEMA : inicio ? { canais: [...tv.canais, ...CINEMA.canais] } : tv, [filmes, inicio, tv]);
  const favSet = useMemo(() => new Set(favs), [favs]);
  const porUrl = useMemo(() => new Map([...CINEMA.canais, ...tv.canais].map(c => [c.url, c])), [tv]);

  // O guia vale só para os canais que vêm no app: em listas da pessoa o mesmo nome pode ser outro canal.
  const proximos = c => c?.app && Object.hasOwn(guia, c.nome) ? guia[c.nome].filter(p => p[1] > minuto) : [];
  const noAr = c => { const p = proximos(c)[0]; return p && p[0] <= minuto ? p : null; };

  const grupos = useMemo(() => { const m = new Map(); lista.canais.forEach(c => m.set(c.grupo, (m.get(c.grupo) || 0) + 1)); return [...m]; }, [lista]);
  const indice = useMemo(() => lista.canais.map(c => limpa(c.nome + ' ' + c.grupo)), [lista]);
  const visiveis = useMemo(() => { const t = limpa(busca.trim());
    return lista.canais.filter((c, i) => (grupo === TODOS || (grupo === FAVORITOS ? favSet.has(c.url) : c.grupo === grupo)) && indice[i].includes(t)); }, [lista, indice, grupo, busca, favSet]);
  useEffect(() => setLimite(PAGINA), [lista, grupo, busca]);

  useEffect(() => {
    const t = e => {
      if (e.key === 'Escape') { setMenu(false); return; }
      if (!/^Arrow/.test(e.key) || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const campo = e.target.closest('input,textarea'), lados = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
      if (campo && lados) return;
      // Sem foco em botão, as setas são do player (trocar canal ou avançar o filme).
      if (canal && !e.target.closest('button,a,input,dialog') && (lados || document.fullscreenElement)) return;
      e.preventDefault(); mover(e.key);
    };
    addEventListener('keydown', t); return () => removeEventListener('keydown', t);
  }, [canal]);

  const irPara = (s, g = TODOS) => { setSecao(s); setGrupo(g); setBusca(''); setMenu(false); if (!canal) topo.current?.scrollTo(0, 0); };
  const usar = id => { setSecao('tv'); setAtiva(id); guardar('ativa', id); setGrupo(TODOS); setBusca(''); setTocando(null); };
  const adicionar = l => {
    const novas = [...listas, l]; setListas(novas); usar(l.id);
    return guardar('listas', novas.slice(1)) ? '' : 'Lista aberta, mas ela é grande demais para ficar salva neste navegador. Será preciso enviá-la de novo na próxima vez.';
  };
  const apagar = id => { const novas = listas.filter(l => l.id !== id); setListas(novas); guardar('listas', novas.slice(1)); if (id === ativa) usar('exemplo'); };
  const favoritar = c => setFavs(f => { const n = f.includes(c.url) ? f.filter(u => u !== c.url) : [...f, c.url]; guardar('favoritos', n); return n; });
  const marcar = c => setRecentes(r => { const n = [c.url, ...r.filter(u => u !== c.url)].slice(0, 20); guardar('recentes', n); return n; });
  const tocar = (c, fila) => { setTocando({ canal: c, fila }); marcar(c); };
  const abrir = (c, fila) => { tocar(c, fila); topo.current?.scrollTo({ top: 0, behavior: 'smooth' }); };
  const trocar = useCallback(p => { if (!tocando) return; const { canal: c, fila } = tocando, i = fila.indexOf(c); tocar(fila[(Math.max(i, 0) + p + fila.length) % fila.length], fila); }, [tocando]);
  const vistos = recentes.map(u => porUrl.get(u)).filter(Boolean);
  const anterior = canal && vistos.find(c => c !== canal && !!c.filme === !!canal.filme);

  const posicoes = useMemo(() => pegar('posicoes', {}), [secao, canal]);
  const feito = c => c.filme && posicoes[c.url] ? Math.min(98, posicoes[c.url] / 60 / (+(c.info.match(/(\d+) min/) || [])[1] || 90) * 100) : 0;
  const cartao = (c, fila) => html`<${Cartao} c=${c} ativo=${canal === c} favorito=${favSet.has(c.url)} ar=${noAr(c)} feito=${feito(c)} aoAbrir=${() => abrir(c, fila)} aoFavoritar=${() => favoritar(c)} />`;

  const item = (id, nome, n, icone) => html`<li key=${id}><button onClick=${() => { setGrupo(id); setMenu(false); }} aria-current=${grupo === id ? 'true' : undefined}
    className=${'w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg text-left ' + (grupo === id ? 'bg-coral text-fundo font-semibold' : 'hover:bg-alto')}>
    <${Icone} n=${icone} /><span className="flex-1 min-w-0 truncate">${nome}</span><span className=${'text-sm tabular-nums ' + (grupo === id ? '' : 'text-fraco')}>${n}</span></button></li>`;

  const servVis = window.SERVICOS.filter(s => limpa(s.nome + ' ' + s.desc).includes(limpa(busca.trim())));
  const comGuia = tv.canais.filter(c => proximos(c).length && limpa(c.nome).includes(limpa(busca.trim())));
  const casa = inicio && !busca.trim();
  const n = servicos ? servVis.length : naGuia ? comGuia.length : visiveis.length;
  const titulo = servicos ? 'Serviços grátis' : naGuia ? 'Guia de programação' : inicio ? 'Resultados' : grupo === TODOS ? (filmes ? 'Todos os filmes' : 'Todos os canais') : grupo === FAVORITOS ? 'Favoritos' : grupo;
  const unidade = (servicos ? ['serviço', 'serviços'] : filmes ? ['filme', 'filmes'] : inicio ? ['resultado', 'resultados'] : ['canal', 'canais'])[n === 1 ? 0 : 1];
  const dica = filmes ? 'Buscar filme' : servicos ? 'Buscar serviço' : inicio ? 'Buscar canal ou filme' : 'Buscar canal';

  const corpo = () => {
    if (casa) return html`<${Casa} ...${{ tv, vistos, favSet, porUrl, favs, posicoes, noAr, canal, cartao, abrir, irPara, minuto }} />`;
    if (servicos) return n ? html`<p className="px-4 sm:px-0 mt-0 mb-4 text-fraco text-[15px] max-w-[65ch]">Abrem no site oficial, fora do player. Alguns pedem cadastro.</p>
      <ul className="list-none m-0 px-4 sm:px-0 grid sm:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">${servVis.map(s => html`<li key=${s.url}><a href=${s.url} target="_blank" rel="noopener" className="flex items-start gap-3 h-full rounded-xl bg-painel hover:bg-alto p-4 text-texto no-underline">
        <span className="flex-1 min-w-0"><b className="block text-lg">${s.nome}</b><span className="block">${s.desc}</span><span className="block text-fraco text-sm mt-1">${s.nota}</span></span><${Icone} n="external-link" className="text-coral mt-1" /></a></li>`)}</ul>`
      : html`<p className="px-4 sm:px-0 text-fraco">Nenhum serviço com esse nome.</p>`;
    if (naGuia) return n ? html`<p className="px-4 sm:px-0 mt-0 mb-4 text-fraco text-[15px] max-w-[65ch]">Toque em um programa para abrir o canal. Os horários podem mudar sem aviso da emissora.</p>
      <${Guia} canais=${comGuia} proximos=${proximos} minuto=${minuto} canal=${canal} aoAbrir=${abrir} />`
      : html`<p className="px-4 sm:px-0 text-fraco">${tv !== EXEMPLO ? 'O guia cobre só os canais abertos que vêm no app. Troque de lista no menu para vê-lo.' : busca ? 'Nenhum canal do guia com esse nome.' : 'A programação não carregou. Confira a internet e abra o player de novo.'}</p>`;
    return html`${filmes && html`<p className="px-4 sm:px-0 mt-0 mb-4 text-fraco text-[15px] max-w-[65ch]">Clássicos em domínio público, até 1956, tocados do Internet Archive. Os legendados estão indicados; os demais têm falas ou cartelas no idioma original.</p>`}
      ${n ? html`<ul className="list-none m-0 px-4 sm:px-0 grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(168px,1fr))] gap-3">${visiveis.slice(0, limite).map((c, i) => html`<li key=${c.url + i} className="min-w-0">${cartao(c, visiveis)}</li>`)}</ul>`
      : html`<p className="px-4 sm:px-0 text-fraco">${grupo === FAVORITOS && !busca ? (filmes ? 'Nenhum filme favorito. Toque na estrela de um filme para guardá-lo aqui.' : 'Nenhum favorito nesta lista. Toque na estrela de um canal para guardá-lo aqui.') : 'Nada encontrado. Tente outro nome ou outra categoria.'}</p>`}
      ${n > limite && html`<div className="text-center pt-6"><button onClick=${() => setLimite(l => l + PAGINA)} className=${botao + ' bg-alto hover:bg-linha'}>Mostrar mais</button></div>`}`;
  };

  return html`<div className="flex h-[100dvh] bg-fundo text-texto text-base">
    ${menu && html`<div onClick=${() => setMenu(false)} className="fixed inset-0 z-20 bg-black/60 md:hidden" />`}
    <nav id="menu" aria-label="Menu" className=${'fixed md:static inset-y-0 left-0 z-30 w-[270px] shrink-0 flex flex-col bg-painel transition-transform md:visible md:translate-x-0 ' + (menu ? '' : 'invisible -translate-x-full')}>
      <div className="flex items-center justify-between h-16 pl-5 pr-2"><p className="m-0 flex items-center gap-2.5 text-xl font-bold"><${Icone} n="tv" s=${24} className="text-coral" />Janela Player</p>
        <button onClick=${() => setMenu(false)} aria-label="Fechar menu" className=${redondo + ' md:hidden'}><${Icone} n="x" s=${22} /></button></div>
      <ul className="flex-1 min-h-0 overflow-y-auto list-none m-0 px-2 py-1 flex flex-col gap-0.5">
        ${SECOES.map(([id, nome, icone]) => html`<li key=${id}><button onClick=${() => irPara(id)} aria-current=${secao === id ? 'page' : undefined}
          className=${'w-full flex items-center gap-3 min-h-[46px] px-3 rounded-lg text-left font-semibold ' + (secao === id ? 'bg-alto' : 'hover:bg-alto')}><${Icone} n=${icone} s=${22} className=${secao === id ? 'text-coral' : 'text-fraco'} />${nome}</button></li>`)}
        ${(filmes || secao === 'tv') && html`<${React.Fragment}><li aria-hidden="true" className="border-t border-linha my-2" />
          ${item(TODOS, filmes ? 'Todos os filmes' : 'Todos os canais', lista.canais.length, 'layout-grid')}
          ${item(FAVORITOS, 'Favoritos', lista.canais.filter(c => favSet.has(c.url)).length, 'star')}
          <li className="px-3 pt-4 pb-1 text-sm text-fraco">Categorias</li>
          ${grupos.map(([g, q]) => item(g, g, q, 'folder'))}<//>`}</ul>
      <div className="p-3 border-t border-linha"><p className="m-0 mb-2 px-1 text-sm text-fraco truncate">Lista de TV: ${tv.nome}</p>
        <button id="abrir-listas" onClick=${() => { setMenu(false); setModal(true); }} className=${botao + ' w-full bg-alto hover:bg-linha'}><${Icone} n="list-plus" />Trocar ou adicionar</button></div>
    </nav>
    <div ref=${topo} className="flex-1 min-w-0 overflow-y-auto scroll-pt-20 scroll-pb-6">
      <header className="sticky top-0 z-20 flex items-center gap-2 h-16 px-3 sm:px-6 bg-fundo">
        <button onClick=${() => setMenu(true)} aria-label="Abrir menu" aria-expanded=${menu} className=${redondo + ' md:hidden -ml-1'}><${Icone} n="menu" s=${24} /></button>
        <label className="flex-1 min-w-0 flex items-center gap-3 h-11 rounded-lg bg-painel px-4 focus-within:outline focus-within:outline-2 focus-within:outline-coral"><${Icone} n="search" className="text-fraco" />
          <input id="busca" type="search" value=${busca} onChange=${e => setBusca(e.target.value)} placeholder=${dica} aria-label=${dica} className="w-full min-w-0 bg-transparent border-0 text-base text-texto placeholder:text-fraco !outline-none" /></label>
        <button onClick=${() => setModal(true)} aria-label="Adicionar lista" className=${botao + ' bg-coral text-fundo hover:bg-[#ff9378] px-3 sm:px-4'}><${Icone} n="list-plus" /><span className="hidden sm:inline">Adicionar lista</span></button>
      </header>
      <main className="sm:px-6 pb-10">
        ${canal && html`<${Player} canal=${canal} agora=${noAr(canal)} fila=${tocando.fila} noAr=${noAr} anterior=${anterior} aoAbrir=${tocar} favorito=${favSet.has(canal.url)} aoFavoritar=${() => favoritar(canal)} aoTrocar=${trocar} aoFechar=${() => setTocando(null)} />`}
        ${canal && !naGuia && proximos(canal).length > 0 && html`<${Programacao} key=${canal.url} proximos=${proximos(canal)} minuto=${minuto} />`}
        ${casa ? html`<h1 className="sr-only">Início</h1>` : html`<div className="flex items-baseline justify-between gap-3 px-4 sm:px-0 pt-5 pb-3"><h1 className="m-0 text-2xl font-bold truncate">${titulo}</h1>
          <span className="shrink-0 text-fraco text-[15px]">${n} ${unidade}</span></div>`}
        ${corpo()}
      </main>
    </div>
    ${modal && html`<${Listas} listas=${listas} ativa=${ativa} aoUsar=${usar} aoAdicionar=${adicionar} aoApagar=${apagar} aoFechar=${() => setModal(false)} />`}
  </div>`;
}

// Tela inicial: destaque do que está no ar e faixas por assunto.
function Casa({ tv, vistos, favs, porUrl, posicoes, noAr, canal, cartao, abrir, irPara, minuto }) {
  const faixas = useMemo(() => { const m = new Map(); tv.canais.forEach(c => { if (c.grupo === 'Demonstração') return; if (!m.has(c.grupo)) { if (m.size >= 12) return; m.set(c.grupo, []); } const a = m.get(c.grupo); if (a.length < 24) a.push(c); }); return [...m]; }, [tv]);
  const cinema = useMemo(() => { const m = new Map(); CINEMA.canais.forEach(c => m.set(c.grupo, [...(m.get(c.grupo) || []), c])); return [...m]; }, []);
  const aoVivo = tv.canais.filter(noAr);
  const destaque = vistos.find(noAr) || aoVivo.find(c => c.nome === 'TV Brasil') || aoVivo[0];
  const ar = destaque && noAr(destaque);
  const continuar = Object.keys(posicoes).map(u => porUrl.get(u)).filter(c => c?.filme);
  const favoritos = favs.map(u => porUrl.get(u)).filter(Boolean);
  const recentes = vistos.filter(c => !c.filme).slice(0, 12);
  return html`<div>
    ${ar && !canal && html`<section aria-label="Em destaque" className="bg-coral text-fundo sm:rounded-2xl p-5 sm:p-8 flex items-center gap-8">
      <div className="flex-1 min-w-0"><p className="m-0 font-semibold">${destaque.nome}, no ar agora</p>
        <p className="m-0 mt-1 text-[34px] sm:text-5xl font-bold leading-[1.05] [text-wrap:balance] line-clamp-3">${ar[2]}</p>
        <div className="mt-4 max-w-sm h-1.5 rounded bg-fundo/25 overflow-hidden"><div className="h-full bg-fundo" style=${{ width: (minuto - ar[0]) / (ar[1] - ar[0]) * 100 + '%' }} /></div>
        <p className="m-0 mt-2">De ${hora(ar[0])} às ${hora(ar[1])}</p>
        <div className="flex flex-wrap gap-2 mt-5"><button onClick=${() => abrir(destaque, tv.canais)} className=${botao + ' bg-fundo text-texto hover:bg-alto px-6'}><${Icone} n="play" cheio />Assistir</button>
          <button onClick=${() => irPara('guia')} className=${botao + ' border border-fundo hover:bg-fundo/10'}><${Icone} n="calendar-days" />Ver o guia</button></div></div>
      <div className="hidden lg:block w-[300px] shrink-0" aria-hidden="true"><${Logo} c=${destaque} /></div></section>`}
    <${Faixa} titulo="Continuar assistindo" itens=${continuar} cartao=${cartao} />
    <${Faixa} titulo="Vistos recentemente" itens=${recentes} cartao=${cartao} />
    <${Faixa} titulo="Favoritos" itens=${favoritos} cartao=${cartao} />
    <${Faixa} titulo="No ar agora" itens=${aoVivo} cartao=${cartao} verTodos=${() => irPara('guia')} />
    ${faixas.map(([g, cs]) => html`<${Faixa} key=${g} titulo=${g} itens=${cs} cartao=${cartao} verTodos=${() => irPara('tv', g)} />`)}
    ${cinema.map(([g, cs]) => html`<${Faixa} key=${'f' + g} titulo=${'Filmes: ' + g.toLowerCase()} itens=${cs} cartao=${cartao} verTodos=${() => irPara('filmes', g)} />`)}
  </div>`;
}
ReactDOM.createRoot(document.getElementById('app')).render(html`<${App} />`);
}
