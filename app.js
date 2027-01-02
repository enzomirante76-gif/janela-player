// Ícones Lucide (licença ISC)
const ICONES = {
 "circle-play": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><polygon points=\"10 8 16 12 10 16 10 8\" />",
 "compass": "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />",
 "library": "<path d=\"m16 6 4 14\" /><path d=\"M12 6v14\" /><path d=\"M8 8v12\" /><path d=\"M4 4v16\" />",
 "arrow-left": "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />",
 "picture-in-picture-2": "<path d=\"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4\" /><rect width=\"10\" height=\"7\" x=\"12\" y=\"13\" rx=\"2\" />",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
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
const DADOS = 'https://raw.githubusercontent.com/enzomirante76-gif/janela-player/main/';
async function baixarDados(arquivo) {
  for (const u of [DADOS + arquivo, arquivo]) try { const r = await fetch(u); if (r.ok) return (await r.json()).canais; } catch {}
  return null;
}
const baixarGuia = async () => (await baixarDados('guia.json')) || {};
// Vídeos de canais oficiais do YouTube (ferramentas/youtube.py): do mais novo ao mais antigo.
async function baixarVideos() {
  return ((await baixarDados('youtube.json')) || []).flatMap(c => c.videos.map(([id, nome, data]) =>
    ({ yt: id, url: 'https://www.youtube.com/watch?v=' + id, nome, data, dono: c.nome, grupo: c.grupo, logo: `https://i.ytimg.com/vi/${id}/mqdefault.jpg` })))
    .concat(LIVES).sort((a, b) => b.data - a.data);
}
// Endereço oficial do YouTube que abre a transmissão que o canal estiver fazendo na hora.
const LIVES = [['UCZiYbVptd3PVPf4f6eR6UaQ', 'CazéTV', 'Futebol e esporte'], ['UCgCKagVhzGnZcuP9bSMgMCg', 'ge tv', 'Futebol e esporte'], ['UCuiLR4p6wQ3xLEm15pEn1Xw', 'Record News', 'Notícias']].map(([id, dono, grupo]) =>
  ({ yt: 'live_stream?channel=' + id, live: true, url: `https://www.youtube.com/channel/${id}/live`, nome: dono + ' ao vivo', dono, grupo, data: 1e12, logo: '' }));
const quando = c => c.live ? 'Quando houver transmissão' : `${c.dono}, ${faz(c.data)}`;
const faz = m => { const d = Math.floor((Date.now() / 60000 - m) / 1440); return d < 1 ? 'hoje' : d < 2 ? 'ontem' : d < 30 ? `há ${d} dias` : d < 60 ? 'há 1 mês' : d < 365 ? `há ${Math.floor(d / 30)} meses` : d < 730 ? 'há 1 ano' : `há ${Math.floor(d / 365)} anos`; };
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

function Logo({ c, forma = 'aspect-square rounded-xl', sigla: tam = 'text-3xl' }) {
  const [falhou, setFalhou] = useState(false);
  useEffect(() => setFalhou(false), [c.logo]);
  if (c.filme) return html`<span className=${'relative block w-full overflow-hidden bg-alto ' + forma}>
    ${!falhou && html`<img src=${window.CAPAS?.[c.poster] || c.poster || c.logo} alt="" loading="lazy" onError=${() => setFalhou(true)} className="w-full h-full object-cover" />`}
    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 px-2.5 pb-2.5 pt-14 bg-gradient-to-t from-black/90 to-transparent text-white text-[17px] font-bold leading-tight [text-wrap:balance]">${c.nome}</span></span>`;
  if (c.logo && !falhou) return html`<span className=${'grid place-items-center w-full p-[14%] ' + (c.claro ? 'bg-[#33333a] ' : 'bg-papel ') + forma}>
    <img src=${c.logo} alt="" loading="lazy" onError=${() => setFalhou(true)} className="max-w-full max-h-full min-h-0 object-contain" /></span>`;
  const cores = ['#ffb39e', '#f6d06f', '#8fd6c8', '#a9cdf2', '#dcbcf0', '#c5dc8a', '#f2b8c9', '#e5d3b3'];
  let h = 0; for (const x of c.nome) h = (h * 31 + x.charCodeAt(0)) >>> 0;
  const partes = c.nome.replace(/^Teste: /, '').split(/[\s\-_.]+/).filter(Boolean);
  const sigla = (partes.length > 1 ? partes.slice(0, 3).map(p => p[0]).join('') : (partes[0] || '?').slice(0, 3)).toUpperCase();
  return html`<span aria-hidden="true" style=${{ background: cores[h % cores.length] }} className=${'grid place-items-center w-full text-fundo font-bold ' + tam + ' ' + forma}>${sigla}</span>`;
}

function Programacao({ proximos, minuto }) {
  const [tudo, setTudo] = useState(false);
  const vistos = tudo ? proximos.slice(0, 40) : proximos.slice(0, 5);
  return html`<section aria-labelledby="t-prog" className="p-4">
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

function Player({ canal, agora, fila, noAr, aoAbrir, anterior, proximos, minuto, mini, aoMinimizar, aoExpandir, favorito, aoFavoritar, aoTrocar, aoFechar }) {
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
  const [painel, setPainel] = useState(''), atual = useRef();
  const i0 = Math.max(0, fila.indexOf(canal) - 60), vizinhos = mini ? [] : fila.slice(i0, i0 + 150);
  useEffect(() => { if (mini) setPainel(''); }, [mini]);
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
      if (!mini && ['Escape', 'Backspace', 'GoBack', 'BrowserBack'].includes(e.key) && !e.target.closest('input')) { e.preventDefault(); painel ? setPainel('') : aoMinimizar(); return; }
      if (e.target.closest('input,textarea,dialog,button,a') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (mini && /^Arrow/.test(e.key)) return;
      const acao = { ' ': alternar, k: alternar, f: telaCheia, m: () => setMudo(x => !x), ArrowRight: () => filme ? pular(10) : aoTrocar(1), ArrowLeft: () => filme ? pular(-10) : aoTrocar(-1), l: () => mini ? aoExpandir() : setPainel(p => p === 'lista' ? '' : 'lista'), ChannelUp: () => aoTrocar(1), ChannelDown: () => aoTrocar(-1),
        ...(!mini ? { ArrowUp: () => setPainel('lista'), ArrowDown: () => { mostrar(); setTimeout(() => caixa.current?.querySelector('[data-tocar]')?.focus(), 50); } } : {}) }[e.key];
      if (acao) { e.preventDefault(); acao(); mostrar(); }
    };
    addEventListener('keydown', t); return () => removeEventListener('keydown', t);
  }, [aoTrocar, filme, painel, mini, aoMinimizar, aoExpandir]);

  const visivel = controles || painel || estado !== 'tocando';
  const some = mini || visivel ? '' : ' opacity-0 pointer-events-none';
  const lista = (classe, comRef) => html`<ul aria-label=${filme ? 'Lista de filmes' : 'Lista de canais'} className=${'m-0 p-2 list-none ' + classe}>
    ${vizinhos.map((c, i) => { const ar = noAr(c), este = c === canal; return html`<li key=${c.url + i}><button ref=${este && comRef ? atual : null} onClick=${() => aoAbrir(c, fila)} aria-current=${este ? 'true' : undefined}
      className=${'w-full flex items-center gap-3 text-left rounded-lg p-2 min-h-[52px] ' + (este ? 'bg-coral text-fundo' : 'hover:bg-alto')}>
      <span className=${'shrink-0 overflow-hidden ' + (filme ? 'w-10' : 'w-12')}><${Logo} c=${filme ? { ...c, filme: false, logo: '' } : c} forma="aspect-square rounded-lg" sigla="text-sm" /></span>
      <span className="min-w-0 flex-1"><span className="block truncate font-semibold">${c.nome}</span><span className=${'block truncate text-sm ' + (este ? '' : 'text-fraco')}>${ar ? ar[2] : c.info || c.grupo}</span></span></button></li>`; })}</ul>`;
  const ver = p => setPainel(x => x === p ? '' : p);

  return html`<section aria-label="Player" data-cheio=${mini ? undefined : ''} className=${mini ? 'fixed z-40 right-3 bottom-[84px] md:bottom-4 w-[240px] sm:w-[340px] rounded-xl overflow-hidden bg-black ring-1 ring-linha shadow-2xl' : 'fixed inset-0 z-40 bg-fundo flex flex-col'}>
    <div ref=${caixa} onPointerMove=${mostrar} onPointerDown=${mostrar} onFocus=${mostrar}
      className=${'relative bg-black w-full shrink-0 ' + (mini ? 'aspect-video' : cheia ? 'h-full' : 'portrait:aspect-video landscape:h-full')}>
      <video ref=${video} playsInline className="absolute inset-0 w-full h-full"
        onPlaying=${() => setEstado('tocando')} onPause=${() => setEstado(s => s === 'erro' ? s : 'pausado')}
        onWaiting=${() => setEstado('carregando')} onTimeUpdate=${e => filme && setPos(e.target.currentTime)}
        onClick=${() => mini ? aoExpandir() : painel ? setPainel('') : visivel && matchMedia('(hover:hover)').matches && alternar()} onDoubleClick=${() => !mini && telaCheia()} />
      ${estado === 'carregando' && html`<div role="status" className="absolute inset-0 grid place-items-center pointer-events-none">
        <span className="flex flex-col items-center gap-2"><${Icone} n="loader-circle" s=${mini ? 28 : 48} className="animate-spin text-coral" />${!mini && html`<span>${filme ? 'Carregando filme' : 'Carregando canal'}</span>`}</span></div>`}
      ${estado === 'erro' && (mini ? html`<p role="alert" className="absolute inset-x-3 bottom-3 m-0 text-sm text-center">Não abriu. Toque para ver.</p>` : html`<div role="alert" className="absolute inset-x-0 top-14 bottom-14 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="m-0 max-w-md text-[15px]">${erro}</p>
        <button id="tentar" onClick=${() => setTentativa(t => t + 1)} className=${botao + ' bg-coral text-fundo'}><${Icone} n="refresh-cw" />Tentar de novo</button></div>`)}
      ${mini ? html`<div className=${'absolute inset-x-0 top-0 flex items-center gap-1 pl-3 bg-gradient-to-b from-black/85 to-transparent transition-opacity' + some}>
          <p className="m-0 flex-1 min-w-0 truncate font-semibold text-[15px]">${canal.nome}</p>
          <button onClick=${alternar} aria-label=${estado === 'pausado' ? 'Reproduzir' : 'Pausar'} className=${redondo}><${Icone} n=${estado === 'pausado' ? 'play' : 'pause'} cheio /></button>
          <button onClick=${aoExpandir} aria-label="Ampliar player" className=${redondo}><${Icone} n="maximize" /></button>
          <button onClick=${aoFechar} aria-label="Fechar player" className=${redondo}><${Icone} n="x" /></button></div>`
      : html`<${React.Fragment}>
      <div className=${'absolute inset-x-0 top-0 flex items-center gap-1 p-2 md:p-4 bg-gradient-to-b from-black/85 to-transparent transition-opacity' + some}>
        <button onClick=${aoMinimizar} aria-label="Voltar e deixar em miniatura" className=${redondo}><${Icone} n="arrow-left" s=${24} /></button>
        <div className="flex-1 min-w-0 pl-1"><p className="m-0 truncate font-semibold text-lg md:text-2xl leading-tight">${canal.nome}</p>
          ${(agora || filme) && html`<p className="m-0 truncate text-sm md:text-base">${agora ? `${agora[2]}, até ${hora(agora[1])}` : canal.info}</p>`}</div>
        ${anterior && html`<button onClick=${() => aoAbrir(anterior, fila.includes(anterior) ? fila : [anterior, ...fila])} aria-label=${'Voltar para ' + anterior.nome} title=${'Voltar para ' + anterior.nome} className=${redondo}><${Icone} n="history" /></button>`}
        ${proximos.length > 0 && html`<button onClick=${() => ver('prog')} aria-expanded=${painel === 'prog'} aria-label="Programação" title="Programação" className=${redondo + (cheia ? '' : ' portrait:!hidden') + (painel === 'prog' ? ' !text-coral' : '')}><${Icone} n="calendar-clock" s=${22} /></button>`}
        <button onClick=${() => ver('lista')} aria-expanded=${painel === 'lista'} aria-label=${filme ? 'Lista de filmes' : 'Lista de canais'} title=${filme ? 'Filmes' : 'Canais'} className=${redondo + (cheia ? '' : ' portrait:!hidden') + (painel === 'lista' ? ' !text-coral' : '')}><${Icone} n="list" s=${24} /></button>
        <button onClick=${aoFavoritar} aria-pressed=${favorito} aria-label="Favoritar" className=${redondo + (favorito ? ' !text-coral' : '')}><${Icone} n="star" s=${22} cheio=${favorito} /></button>
        <button onClick=${aoFechar} aria-label="Fechar player" className=${redondo}><${Icone} n="x" s=${24} /></button>
      </div>
      ${painel && html`<div className="absolute z-10 right-0 top-[60px] md:top-[76px] bottom-0 w-[78%] max-w-[380px] overflow-y-auto bg-fundo/95 rounded-tl-2xl">
        ${painel === 'lista' ? lista('', true) : html`<${Programacao} proximos=${proximos} minuto=${minuto} />`}</div>`}
      <div className=${'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent transition-opacity' + some}>
        ${filme && dur > 0 && html`<div className="flex items-center gap-3 px-4 md:px-7 pt-4 text-sm tabular-nums"><span>${tempo(pos)}</span>
          <input id="posicao" type="range" min="0" max=${Math.floor(dur)} step="1" value=${Math.floor(pos)} aria-label="Posição do filme" aria-valuetext=${tempo(pos)} className="flex-1 min-w-0 h-8"
            onChange=${e => { video.current.currentTime = +e.target.value; setPos(+e.target.value); }} /><span>${tempo(dur)}</span></div>`}
        <div className="flex items-center gap-1 p-2 md:p-4">
        <button onClick=${() => aoTrocar(-1)} aria-label=${filme ? 'Filme anterior' : 'Canal anterior'} className=${redondo}><${Icone} n="skip-back" /></button>
        <button data-tocar onClick=${alternar} aria-label=${estado === 'pausado' ? 'Reproduzir' : 'Pausar'} className=${redondo}><${Icone} n=${estado === 'pausado' ? 'play' : 'pause'} s=${28} cheio /></button>
        <button onClick=${() => aoTrocar(1)} aria-label=${filme ? 'Próximo filme' : 'Próximo canal'} className=${redondo}><${Icone} n="skip-forward" /></button>
        <span className="flex-1" />
        <button onClick=${() => setMudo(m => !m)} aria-label=${mudo ? 'Ligar o som' : 'Desligar o som'} className=${redondo}><${Icone} n=${mudo || !volume ? 'volume-x' : 'volume-2'} s=${22} /></button>
        <input id="volume" type="range" min="0" max="1" step="0.05" aria-label="Volume" value=${mudo ? 0 : volume} className="w-20 sm:w-28 h-11"
          onChange=${e => { setVolume(+e.target.value); setMudo(+e.target.value === 0); }} />
        <button onClick=${telaCheia} aria-label=${cheia ? 'Sair da tela cheia' : 'Tela cheia'} className=${redondo}><${Icone} n=${cheia ? 'minimize' : 'maximize'} s=${22} /></button>
        </div></div><//>`}
    </div>
    ${!mini && html`<div className="landscape:hidden flex-1 min-h-0 overflow-y-auto pb-6">
      ${proximos.length > 0 && html`<${Programacao} key=${canal.url} proximos=${proximos} minuto=${minuto} />`}
      <h2 className="m-0 px-4 pt-3 text-lg font-bold">${filme ? 'Mais filmes' : 'Outros canais'}</h2>${lista('', false)}</div>`}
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
  const raiz = document.querySelector('dialog[open]') || document.fullscreenElement || document.querySelector('[data-cheio]') || document.body;
  const todos = [...raiz.querySelectorAll('button,a[href],input:not([hidden])')].filter(e => !e.disabled && !e.matches('[data-estrela]') && (e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : e.offsetParent));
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

function Cartao({ c, ativo, favorito, ar, aoAbrir, aoFavoritar, aoFocar, feito }) {
  return html`<div className="group relative min-w-0" onMouseEnter=${aoFocar} onFocus=${aoFocar}>
    <button onClick=${aoAbrir} className="block w-full text-center rounded-xl !outline-none scroll-my-24">
      <span className=${'block relative rounded-xl transition-transform duration-150 group-hover:scale-[1.04] group-focus-within:scale-[1.04] group-focus-within:ring-[3px] ring-coral ' + (ativo ? 'ring-[3px]' : '')}>
        <${Logo} c=${c} forma=${(c.filme ? 'aspect-[2/3]' : 'aspect-square') + ' rounded-xl'} />
        ${ar && html`<span aria-hidden="true" className="absolute inset-x-3 bottom-2 h-1 rounded bg-black/25 overflow-hidden"><span className="block h-full bg-[#d8492a]" style=${{ width: ar[3] + '%' }} /></span>`}
        ${feito > 0 && html`<span aria-hidden="true" className="absolute inset-x-2 bottom-1 h-1 rounded bg-white/30 overflow-hidden"><span className="block h-full bg-coral" style=${{ width: feito + '%' }} /></span>`}</span>
      <span className=${c.filme ? 'sr-only' : 'pt-2 px-1 font-semibold leading-snug line-clamp-2'}>${c.nome}</span>
      <span className=${'px-1 text-sm leading-snug line-clamp-2 ' + (c.filme ? 'pt-2 ' : '') + (ar ? 'text-[#ffb39e]' : 'text-fraco')}>${ar ? ar[2] : c.info || c.grupo}</span></button>
    <button data-estrela onClick=${aoFavoritar} aria-pressed=${favorito} aria-label=${'Favoritar ' + c.nome}
      className=${'absolute right-1 top-1 grid place-items-center w-10 h-10 rounded-full bg-black/60 text-white transition-opacity ' + (favorito ? '!text-coral' : 'opacity-0 pointer-events-none md:pointer-events-auto group-hover:opacity-100 focus:opacity-100')}><${Icone} n="star" s=${18} cheio=${favorito} /></button></div>`;
}

function CartaoVideo({ c, aoAbrir }) {
  const [falhou, setFalhou] = useState(false);
  return html`<button onClick=${aoAbrir} className="group block w-full text-left rounded-xl !outline-none scroll-my-24">
    <span className="grid place-items-center relative aspect-video rounded-xl overflow-hidden bg-alto transition-transform duration-150 group-hover:scale-[1.03] group-focus:scale-[1.03] group-focus:ring-[3px] ring-coral">
      ${c.live ? html`<span className="px-3 text-center"><span className="block text-2xl font-bold leading-tight">${c.dono}</span><span className="inline-block mt-2 px-2 rounded bg-[#c9371f] text-white text-sm font-semibold">Ao vivo</span></span>` : falhou ? html`<${Icone} n="circle-play" s=${40} className="text-fraco" />` : html`<img src=${c.logo} alt="" loading="lazy" onError=${() => setFalhou(true)} className="w-full h-full object-cover" />`}</span>
    <span className="pt-2 px-1 font-semibold leading-snug line-clamp-2">${c.nome}</span>
    <span className="block pt-0.5 px-1 text-sm text-fraco truncate">${quando(c)}</span></button>`;
}

// Vídeos do YouTube tocam no player do próprio YouTube, sem nada por cima dele.
function PlayerYouTube({ video, fila, aoAbrir, aoFechar }) {
  const voltar = useRef(), i = fila.indexOf(video);
  useEffect(() => { voltar.current?.focus(); const t = e => { if (['Escape', 'Backspace', 'GoBack', 'BrowserBack'].includes(e.key)) { e.preventDefault(); aoFechar(); } }; addEventListener('keydown', t); return () => removeEventListener('keydown', t); }, []);
  const outros = [...fila.slice(i + 1), ...fila.slice(0, i)].slice(0, 30);
  return html`<section aria-label="Player" data-cheio="" className="fixed inset-0 z-40 bg-fundo text-texto flex flex-col">
    <div className="shrink-0 flex items-center gap-2 p-2 md:px-4">
      <button ref=${voltar} onClick=${aoFechar} aria-label="Voltar" className=${redondo}><${Icone} n="arrow-left" s=${24} /></button>
      <p className="m-0 flex-1 min-w-0 truncate font-semibold text-lg">${video.nome}</p>
      <a href=${video.url} target="_blank" rel="noopener" className=${botao + ' shrink-0 bg-painel hover:bg-alto text-texto no-underline !px-3'}><${Icone} n="external-link" /><span className="hidden sm:inline">Abrir no YouTube</span></a></div>
    <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
      <div className="shrink-0 lg:shrink lg:flex-1 min-w-0 bg-black aspect-video lg:aspect-auto max-h-[62dvh] lg:max-h-none">
        ${window.CAPAS ? html`<div className="h-full grid place-items-center p-6 text-center"><p className="m-0 max-w-sm">${AVISO_PREVIA} Este vídeo toca na versão publicada do player.</p></div>`
        : html`<iframe key=${video.yt} src=${`https://www.youtube-nocookie.com/embed/${video.yt}${video.live ? '&' : '?'}autoplay=1&rel=0&hl=pt-BR`} title=${video.nome} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="block w-full h-full border-0" />`}</div>
      <div className="flex-1 lg:flex-none lg:w-[380px] min-h-0 overflow-y-auto p-4">
        <p className="m-0 text-lg font-bold leading-snug">${video.nome}</p><p className="m-0 mt-1 mb-5 text-fraco">${video.live ? 'Se aparecer “vídeo não disponível”, o canal não está transmitindo agora ou só liberou no YouTube. Nesse caso, use o botão Abrir no YouTube.' : quando(video)}</p>
        <ul aria-label="Mais vídeos" className="list-none m-0 p-0 grid grid-cols-2 lg:grid-cols-1 gap-4">${outros.map(c => html`<li key=${c.yt} className="min-w-0"><${CartaoVideo} c=${c} aoAbrir=${() => aoAbrir(c, fila)} /></li>`)}</ul></div></div></section>`;
}

// Cartão largo do que está no ar: logotipo, programa e quanto falta.
function NoAr({ c, ar, ativo, aoAbrir }) {
  return html`<button onClick=${aoAbrir} className=${'flex items-center gap-4 w-full h-full p-3 rounded-2xl text-left bg-painel hover:bg-alto scroll-my-24 ' + (ativo ? 'ring-[3px] ring-coral' : '')}>
    <span className="shrink-0 w-[84px]"><${Logo} c=${c} /></span>
    <span className="flex-1 min-w-0"><span className="block truncate text-fraco text-[15px]">${c.nome}</span>
      <span className="text-lg font-bold leading-tight line-clamp-2">${ar[2]}</span>
      <span aria-hidden="true" className="block h-1 mt-2.5 rounded bg-linha overflow-hidden"><span className="block h-full bg-coral" style=${{ width: ar[3] + '%' }} /></span>
      <span className="block mt-1.5 text-sm text-fraco">até ${hora(ar[1])}</span></span></button>`;
}

function Faixa({ titulo, itens, cartao, verTodos, largura }) {
  const ref = useRef();
  if (!itens.length) return null;
  const rolar = d => ref.current.scrollBy({ left: d * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  return html`<section className="pt-6 md:pt-8" aria-label=${titulo}>
    <div className="flex items-center gap-1 pb-2"><h2 className="m-0 flex-1 min-w-0 truncate text-xl md:text-2xl font-semibold">${titulo}</h2>
      <button tabIndex="-1" onClick=${() => rolar(-1)} aria-label=${'Voltar em ' + titulo} className=${redondo + ' !hidden md:!grid text-fraco'}><${Icone} n="chevron-left" s=${22} /></button>
      <button tabIndex="-1" onClick=${() => rolar(1)} aria-label=${'Avançar em ' + titulo} className=${redondo + ' !hidden md:!grid text-fraco'}><${Icone} n="chevron-right" s=${22} /></button>
      ${verTodos && html`<button onClick=${verTodos} className="min-h-[44px] pl-3 pr-1 rounded-lg text-fraco hover:text-texto flex items-center gap-1">Ver tudo<${Icone} n="chevron-right" s=${18} /></button>`}</div>
    <ul ref=${ref} className="list-none m-0 -mx-4 md:-mx-3 px-4 md:px-3 py-2 flex gap-4 md:gap-6 overflow-x-auto snap-x scroll-px-4 md:scroll-px-3" style=${{ scrollbarWidth: 'none' }}>
      ${itens.map((c, i) => html`<li key=${c.url + i} className=${'snap-start shrink-0 ' + (largura || 'w-[116px] md:w-[148px]')}>${cartao(c, itens)}</li>`)}</ul></section>`;
}

const Grade = ({ itens, cartao }) => html`<ul className="list-none m-0 p-0 grid gap-x-4 gap-y-6 md:gap-x-6 grid-cols-[repeat(auto-fill,minmax(104px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(136px,1fr))]">
  ${itens.map((c, i) => html`<li key=${c.url + i} className="min-w-0">${cartao(c, itens)}</li>`)}</ul>`;

const Vazio = ({ children }) => html`<p className="text-fraco max-w-[60ch] py-4 m-0">${children}</p>`;

function Escolha({ id, rotulo, valor, opcoes, aoMudar }) {
  return html`<label className="relative block min-w-0 grow basis-[44%] md:grow-0 md:basis-[220px]"><span className="sr-only">${rotulo}</span>
    <select id=${id} value=${valor} onChange=${e => aoMudar(e.target.value)} className="w-full h-12 pl-5 pr-11 rounded-full bg-painel hover:bg-alto text-texto text-base border-0 appearance-none cursor-pointer truncate">
      ${opcoes.map(([v, t]) => html`<option key=${v} value=${v} className="bg-painel text-texto">${t}</option>`)}</select>
    <${Icone} n="chevron-down" s=${18} className="absolute right-4 top-[15px] text-fraco pointer-events-none" /></label>`;
}

// Painel ao lado da grade, como uma ficha do canal ou filme em foco.
function Detalhes({ c, ar, proximos, favorito, aoAbrir, aoFavoritar }) {
  return html`<aside aria-label="Detalhes" className="hidden xl:flex flex-col sticky top-2 w-[340px] shrink-0 h-[calc(100dvh-100px)] rounded-3xl bg-painel p-6">
    <div className=${c.filme ? 'w-[150px] mx-auto' : 'w-[130px] mx-auto'}><${Logo} c=${c} forma=${(c.filme ? 'aspect-[2/3]' : 'aspect-square') + ' rounded-2xl'} /></div>
    <p className="m-0 mt-5 text-2xl font-bold leading-tight text-center">${c.nome}</p>
    <p className="m-0 mt-1 text-fraco text-center">${c.info || c.grupo}</p>
    <div className="flex-1 min-h-0 overflow-hidden mt-5">
      ${ar ? html`<p className="m-0 text-sm text-fraco">No ar agora</p><p className="m-0 text-lg font-semibold leading-snug">${ar[2]}</p>
        <div className="h-1 mt-2 rounded bg-linha overflow-hidden"><div className="h-full bg-coral" style=${{ width: ar[3] + '%' }} /></div>
        <ol className="list-none m-0 mt-4 p-0">${proximos.slice(1, 6).map(p => html`<li key=${p[0]} className="flex gap-4 py-1"><span className="w-12 shrink-0 text-fraco tabular-nums">${hora(p[0])}</span><span className="min-w-0 truncate">${p[2]}</span></li>`)}</ol>`
      : html`<p className="m-0 text-fraco">${c.filme ? 'Filme em domínio público, tocado do Internet Archive.' : 'Canal ao vivo. A programação deste canal não está disponível.'}</p>`}</div>
    <div className="flex gap-3 pt-4"><button onClick=${aoFavoritar} aria-pressed=${favorito} aria-label=${'Guardar ' + c.nome} className=${'grid place-items-center w-14 h-14 rounded-full bg-alto hover:bg-linha ' + (favorito ? 'text-coral' : '')}><${Icone} n="star" s=${22} cheio=${favorito} /></button>
      <button onClick=${aoAbrir} className="flex-1 h-14 rounded-full bg-coral text-fundo font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#ff9378]"><${Icone} n="play" cheio />Assistir</button></div></aside>`;
}

// Guia em linha do tempo: um canal por linha, 4 pixels por minuto.
function Guia({ canais, proximos, minuto, canal, aoAbrir }) {
  const PX = 4, HORAS = 8, ini = Math.floor(minuto / 30) * 30, fim = ini + HORAS * 60;
  const nome = 'sticky left-0 z-10 shrink-0 w-[104px] sm:w-[170px] bg-fundo';
  return html`<div className="overflow-x-auto rounded-xl border border-linha" style=${{ scrollPaddingLeft: '180px' }}>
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

const SECOES = [['inicio', 'Início', 'house'], ['descobrir', 'Descobrir', 'compass'], ['guia', 'Guia', 'calendar-days'], ['videos', 'Vídeos', 'circle-play'], ['biblioteca', 'Salvos', 'library'], ['servicos', 'Grátis', 'gift']];

function App() {
  const [listas, setListas] = useState(() => [EXEMPLO, ...pegar('listas', [])]);
  const [ativa, setAtiva] = useState(() => pegar('ativa', 'exemplo'));
  const [favs, setFavs] = useState(() => pegar('favoritos', []));
  const [recentes, setRecentes] = useState(() => pegar('recentes', []));
  const [secao, setSecao] = useState('inicio'), [busca, setBusca] = useState('');
  const [tipo, setTipo] = useState('tv'), [grupo, setGrupo] = useState(TODOS), [mostrar, setMostrar] = useState('todos');
  const [foco, setFoco] = useState(null), [limite, setLimite] = useState(PAGINA);
  const [tocando, setTocando] = useState(null), [cheio, setCheio] = useState(false); // tocando: { canal, fila }
  const [modal, setModal] = useState(false);
  const rolo = useRef();
  const [videos, setVideos] = useState([]), [tema, setTema] = useState(TODOS), [dono, setDono] = useState(TODOS);
  useEffect(() => { baixarVideos().then(setVideos); }, []);
  const [guia, setGuia] = useState({}), [minuto, setMinuto] = useState(() => Math.floor(Date.now() / 60000));
  useEffect(() => { baixarGuia().then(setGuia);
    const m = setInterval(() => setMinuto(Math.floor(Date.now() / 60000)), 30000), g = setInterval(() => baixarGuia().then(setGuia), 3 * 3600000);
    return () => { clearInterval(m); clearInterval(g); }; }, []);

  const canal = tocando?.canal, termo = limpa(busca.trim());
  const tv = listas.find(l => l.id === ativa) || EXEMPLO;
  const favSet = useMemo(() => new Set(favs), [favs]);
  const porUrl = useMemo(() => new Map([...CINEMA.canais, ...tv.canais].map(c => [c.url, c])), [tv]);
  const indice = useMemo(() => new Map([...CINEMA.canais, ...tv.canais].map(c => [c, limpa(c.nome + ' ' + c.grupo)])), [tv]);

  // O guia vale só para os canais que vêm no app: em listas da pessoa o mesmo nome pode ser outro canal.
  const proximos = c => c?.app && Object.hasOwn(guia, c.nome) ? guia[c.nome].filter(p => p[1] > minuto) : [];
  const noAr = c => { const p = proximos(c)[0]; return p && p[0] <= minuto ? [...p, (minuto - p[0]) / (p[1] - p[0]) * 100] : null; };

  const fonte = tipo === 'filmes' ? CINEMA.canais : tv.canais;
  const grupos = useMemo(() => [...new Set(fonte.map(c => c.grupo))], [fonte]);
  const achados = fonte.filter(c => (grupo === TODOS || c.grupo === grupo) && (mostrar === 'todos' || (mostrar === 'favoritos' ? favSet.has(c.url) : noAr(c))));
  useEffect(() => { setLimite(PAGINA); setFoco(null); }, [fonte, grupo, mostrar, termo, tema, dono]);

  const minimizar = useCallback(() => { if (document.fullscreenElement) document.exitFullscreen(); if (history.state?.player) history.back(); else setCheio(false); }, []);
  const expandir = useCallback(() => { setCheio(true); try { if (!history.state?.player) history.pushState({ player: true }, ''); } catch {} }, []);
  useEffect(() => { const v = () => setCheio(!!history.state?.player); addEventListener('popstate', v); return () => removeEventListener('popstate', v); }, []);

  useEffect(() => {
    const t = e => {
      if (!/^Arrow/.test(e.key) || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const lados = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
      if (e.target.closest('input,textarea') && lados || e.target.closest('select') && !lados) return;
      // No player aberto, sem foco em botão, as setas são dele (trocar canal, avançar o filme, abrir a lista).
      if (canal && cheio && !e.target.closest('button,a,input,dialog')) return;
      e.preventDefault(); mover(e.key);
    };
    addEventListener('keydown', t); return () => removeEventListener('keydown', t);
  }, [canal, cheio]);

  // Vídeo do YouTube não fica em miniatura: sair da tela dele encerra.
  useEffect(() => { if (canal?.yt && !cheio) setTocando(null); }, [canal, cheio]);

  const irPara = s => { setSecao(s); setBusca(''); rolo.current?.scrollTo(0, 0); };
  const descobrir = (t, g = TODOS, m = 'todos') => { setTipo(t); setGrupo(g); setMostrar(m); irPara('descobrir'); };
  const fechar = () => { if (cheio) minimizar(); setTocando(null); };
  const usar = id => { setAtiva(id); guardar('ativa', id); setTocando(null); descobrir('tv'); };
  const adicionar = l => {
    const novas = [...listas, l]; setListas(novas); usar(l.id);
    return guardar('listas', novas.slice(1)) ? '' : 'Lista aberta, mas ela é grande demais para ficar salva neste navegador. Será preciso enviá-la de novo na próxima vez.';
  };
  const apagar = id => { const novas = listas.filter(l => l.id !== id); setListas(novas); guardar('listas', novas.slice(1)); if (id === ativa) usar('exemplo'); };
  const favoritar = c => setFavs(f => { const n = f.includes(c.url) ? f.filter(u => u !== c.url) : [...f, c.url]; guardar('favoritos', n); return n; });
  const tocar = (c, fila) => { setTocando({ canal: c, fila }); if (c.yt) return; setRecentes(r => { const n = [c.url, ...r.filter(u => u !== c.url)].slice(0, 30); guardar('recentes', n); return n; }); };
  const abrir = (c, fila) => { tocar(c, fila); expandir(); };
  const trocar = useCallback(p => { if (!tocando) return; const { canal: c, fila } = tocando, i = fila.indexOf(c); tocar(fila[(Math.max(i, 0) + p + fila.length) % fila.length], fila); }, [tocando]);

  const vistos = recentes.map(u => porUrl.get(u)).filter(Boolean);
  const anterior = canal && vistos.find(c => c !== canal && !!c.filme === !!canal.filme);
  const posicoes = useMemo(() => pegar('posicoes', {}), [secao, canal, cheio]);
  const feito = c => c.filme && posicoes[c.url] ? Math.min(98, posicoes[c.url] / 60 / (+(c.info.match(/(\d+) min/) || [])[1] || 90) * 100) : 0;
  const cartao = (c, fila) => html`<${Cartao} c=${c} ativo=${canal === c} favorito=${favSet.has(c.url)} ar=${noAr(c)} feito=${feito(c)} aoAbrir=${() => abrir(c, fila)} aoFavoritar=${() => favoritar(c)} aoFocar=${() => setFoco(c)} />`;
  const mesmoTipo = fila => (c => abrir(c, fila.filter(x => !!x.filme === !!c.filme)));
  const cartaoMisto = (c, fila) => html`<${Cartao} c=${c} ativo=${canal === c} favorito=${favSet.has(c.url)} ar=${noAr(c)} feito=${feito(c)} aoAbrir=${() => mesmoTipo(fila)(c)} aoFavoritar=${() => favoritar(c)} />`;

  // Nas fileiras, no máximo 3 vídeos por canal, para nenhum ocupar tudo.
  const faixasVideo = useMemo(() => { const m = new Map(), q = new Map(); for (const v of videos) { if (v.live) continue; const k = (q.get(v.dono) || 0) + 1; q.set(v.dono, k); if (k > 3) continue; if (!m.has(v.grupo)) m.set(v.grupo, []); m.get(v.grupo).push(v); }
    return ['Futebol e esporte', 'Música', 'Humor', 'Infantil', 'Curiosidades e ciência', 'Notícias'].filter(g => m.has(g)).map(g => [g, m.get(g).slice(0, 24)]); }, [videos]);
  // Sem filtro, um vídeo de cada tema por vez, para as notícias não tomarem a tela.
  const misturados = useMemo(() => { const r = videos.filter(v => v.live); for (let i = 0; i < 24; i++) for (const [, l] of faixasVideo) if (l[i]) r.push(l[i]); const ja = new Set(r); return [...r, ...videos.filter(v => !ja.has(v))]; }, [faixasVideo, videos]);
  const continuar = Object.keys(posicoes).map(u => porUrl.get(u)).filter(c => c?.filme);
  const favoritos = favs.map(u => porUrl.get(u)).filter(Boolean);
  const aoVivo = tv.canais.filter(noAr);
  const servicos = (ss) => html`<ul className="list-none m-0 p-0 grid sm:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-3">${ss.map(s => html`<li key=${s.url}><a href=${s.url} target="_blank" rel="noopener" className="flex items-start gap-3 h-full rounded-2xl bg-painel hover:bg-alto p-4 text-texto no-underline">
    <span className="flex-1 min-w-0"><b className="block text-lg">${s.nome}</b><span className="block">${s.desc}</span><span className="block text-fraco text-sm mt-1">${s.nota}</span></span><${Icone} n="external-link" className="text-coral mt-1" /></a></li>`)}</ul>`;
  const H1 = ({ children }) => html`<h1 className="m-0 pt-3 pb-4 text-2xl md:text-3xl font-semibold">${children}</h1>`;

  const telas = {
    inicio: () => html`<h1 className="sr-only">Início</h1>
      <${Faixa} titulo="Continuar assistindo" itens=${continuar} cartao=${cartao} />
      <${Faixa} titulo="No ar agora" itens=${aoVivo} largura="w-[290px] md:w-[330px]" cartao=${(c, fila) => html`<${NoAr} c=${c} ar=${noAr(c)} ativo=${canal === c} aoAbrir=${() => abrir(c, fila)} />`} verTodos=${() => irPara('guia')} />
      <${Faixa} titulo="Ao vivo no YouTube" itens=${LIVES} largura="w-[220px] md:w-[270px]" cartao=${(c, fila) => html`<${CartaoVideo} c=${c} aoAbrir=${() => abrir(c, fila)} />`} />
      <${Faixa} titulo="Seus favoritos" itens=${favoritos} cartao=${cartaoMisto} verTodos=${() => irPara('biblioteca')} />
      <${Faixa} titulo="Vistos recentemente" itens=${vistos.slice(0, 20)} cartao=${cartaoMisto} verTodos=${() => irPara('biblioteca')} />
      <${Faixas} canais=${tv.canais} prefixo="" cartao=${cartao} verTodos=${g => descobrir('tv', g)} />
      ${faixasVideo.map(([g, cs]) => html`<${Faixa} key=${'y' + g} titulo=${'YouTube: ' + g.toLowerCase()} itens=${cs} largura="w-[220px] md:w-[270px]" cartao=${(c, fila) => html`<${CartaoVideo} c=${c} aoAbrir=${() => abrir(c, fila)} />`} verTodos=${() => { setTema(g); setDono(TODOS); irPara('videos'); }} />`)}
      <${Faixas} canais=${CINEMA.canais} prefixo="Filmes: " cartao=${cartao} verTodos=${g => descobrir('filmes', g)} />`,
    descobrir: () => { const alvo = foco && achados.includes(foco) ? foco : achados[0]; return html`<h1 className="sr-only">Descobrir</h1>
      <div className="flex gap-7 items-start pt-2"><div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-2 md:gap-3 pb-6">
          <${Escolha} id="f-tipo" rotulo="Tipo" valor=${tipo} aoMudar=${v => { setTipo(v); setGrupo(TODOS); setMostrar('todos'); }} opcoes=${[['tv', 'TV ao vivo'], ['filmes', 'Filmes']]} />
          <${Escolha} id="f-grupo" rotulo="Categoria" valor=${grupo} aoMudar=${setGrupo} opcoes=${[[TODOS, 'Todas as categorias'], ...grupos.map(g => [g, g])]} />
          <${Escolha} id="f-mostrar" rotulo="Mostrar" valor=${mostrar} aoMudar=${setMostrar} opcoes=${[['todos', 'Mostrar tudo'], ...(tipo === 'tv' ? [['noar', 'Com programação']] : []), ['favoritos', 'Só favoritos']]} /></div>
        ${achados.length ? html`<${Grade} itens=${achados.slice(0, limite)} cartao=${c => cartao(c, achados)} />` : html`<${Vazio}>${mostrar === 'favoritos' ? 'Nenhum favorito aqui ainda. Abra um canal e toque na estrela.' : 'Nada com esses filtros.'}<//>`}
        ${achados.length > limite && html`<div className="text-center pt-8"><button onClick=${() => setLimite(l => l + PAGINA)} className=${botao + ' rounded-full bg-painel hover:bg-alto px-8'}>Mostrar mais</button></div>`}</div>
        ${alvo && html`<${Detalhes} c=${alvo} ar=${noAr(alvo)} proximos=${proximos(alvo)} favorito=${favSet.has(alvo.url)} aoAbrir=${() => abrir(alvo, achados)} aoFavoritar=${() => favoritar(alvo)} />`}</div>`; },
    guia: () => { const cs = tv.canais.filter(c => proximos(c)[0]?.[0] < minuto + 450); return html`<${H1}>Guia de programação<//>
      ${cs.length ? html`<p className="mt-0 mb-4 text-fraco max-w-[65ch]">Toque em um programa para abrir o canal. Os horários podem mudar sem aviso da emissora.</p><${Guia} canais=${cs} proximos=${proximos} minuto=${minuto} canal=${canal} aoAbrir=${abrir} />`
      : html`<${Vazio}>${tv !== EXEMPLO ? 'O guia cobre só os canais abertos que vêm no app. Toque em Listas para voltar a eles.' : 'A programação não carregou. Confira a internet e abra o player de novo.'}<//>`}`; },
    biblioteca: () => html`<${H1}>Salvos<//>
      ${!favoritos.length && !vistos.length && html`<${Vazio}>Aqui ficam seus favoritos e o que você já assistiu. Abra um canal e toque na estrela para guardá-lo.<//>`}
      ${[['Continuar assistindo', continuar], ['Favoritos', favoritos], ['Vistos recentemente', vistos]].map(([t, cs]) => cs.length > 0 && html`<section key=${t} className="pb-8"><h2 className="m-0 pb-3 text-xl font-semibold">${t}</h2><${Grade} itens=${cs} cartao=${cartaoMisto} /></section>`)}`,
    videos: () => { const temas = [...new Set(videos.map(v => v.grupo))], donos = [...new Set(videos.filter(v => tema === TODOS || v.grupo === tema).map(v => v.dono))].sort();
      const vs = tema === TODOS && dono === TODOS ? misturados : videos.filter(v => (tema === TODOS || v.grupo === tema) && (dono === TODOS || v.dono === dono));
      return html`<${H1}>Vídeos<//><p className="mt-0 mb-4 text-fraco max-w-[65ch]">Novidades de canais oficiais do YouTube, tocadas no player do YouTube.</p>
      ${videos.length ? html`<div className="flex flex-wrap gap-2 md:gap-3 pb-6"><${Escolha} id="v-tema" rotulo="Tema" valor=${tema} aoMudar=${v => { setTema(v); setDono(TODOS); }} opcoes=${[[TODOS, 'Todos os temas'], ...temas.map(t => [t, t])]} />
        <${Escolha} id="v-dono" rotulo="Canal do YouTube" valor=${dono} aoMudar=${setDono} opcoes=${[[TODOS, 'Todos os canais'], ...donos.map(t => [t, t])]} /></div>
      <ul className="list-none m-0 p-0 grid gap-x-4 gap-y-6 grid-cols-[repeat(auto-fill,minmax(158px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">${vs.slice(0, limite).map(c => html`<li key=${c.yt} className="min-w-0"><${CartaoVideo} c=${c} aoAbrir=${() => abrir(c, vs)} /></li>`)}</ul>
      ${vs.length > limite && html`<div className="text-center pt-8"><button onClick=${() => setLimite(l => l + PAGINA)} className=${botao + ' rounded-full bg-painel hover:bg-alto px-8'}>Mostrar mais</button></div>`}`
      : html`<${Vazio}>Os vídeos não carregaram. Confira a internet e abra o player de novo.<//>`}`; },
    servicos: () => html`<${H1}>Serviços grátis<//><p className="mt-0 mb-4 text-fraco max-w-[65ch]">Abrem no site oficial, fora do player. Alguns pedem cadastro.</p>${servicos(window.SERVICOS)}`,
  };
  const resultados = () => { const acha = l => l.filter(c => indice.get(c).includes(termo)).slice(0, PAGINA);
    const cs = acha(tv.canais), fs = acha(CINEMA.canais), ss = window.SERVICOS.filter(s => limpa(s.nome + ' ' + s.desc).includes(termo));
    const ys = videos.filter(v => limpa(v.nome + ' ' + v.dono).includes(termo)).slice(0, 60);
    const naTv = tv.canais.filter(c => { const a = noAr(c); return a && limpa(a[2]).includes(termo) && !cs.includes(c); });
    return html`<${H1}>${cs.length + fs.length + ss.length + naTv.length + ys.length ? `Resultados para “${busca.trim()}”` : `Nada encontrado para “${busca.trim()}”`}<//>
      ${[['Canais', cs], ['Passando agora', naTv], ['Filmes', fs]].map(([t, l]) => l.length > 0 && html`<section key=${t} className="pb-8" aria-label=${t}><h2 className="m-0 pb-3 text-xl font-semibold">${t}</h2><${Grade} itens=${l} cartao=${cartao} /></section>`)}
      ${ys.length > 0 && html`<section className="pb-8" aria-label="Vídeos do YouTube"><h2 className="m-0 pb-3 text-xl font-semibold">Vídeos do YouTube</h2><ul className="list-none m-0 p-0 grid gap-x-4 gap-y-6 grid-cols-[repeat(auto-fill,minmax(158px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">${ys.map(c => html`<li key=${c.yt} className="min-w-0"><${CartaoVideo} c=${c} aoAbrir=${() => abrir(c, ys)} /></li>`)}</ul></section>`}
      ${ss.length > 0 && html`<section><h2 className="m-0 pb-3 text-xl font-semibold">Serviços grátis</h2>${servicos(ss)}</section>`}`; };

  const aba = ([id, nome, icone]) => html`<li key=${id} className="flex-1 md:flex-none"><button onClick=${() => irPara(id)} aria-current=${secao === id && !termo ? 'page' : undefined}
    className=${'w-full flex flex-col items-center justify-center gap-1 h-16 md:h-[72px] rounded-xl text-[13px] hover:text-texto md:hover:bg-painel ' + (secao === id && !termo ? 'text-coral font-semibold' : 'text-fraco')}><${Icone} n=${icone} s=${25} />${nome}</button></li>`;

  return html`<${React.Fragment}>
  <div ...${(canal && cheio ? { inert: '' } : {})} className="flex flex-col h-[100dvh] bg-fundo text-texto text-base">
    <header className="shrink-0 flex items-center gap-3 md:gap-6 h-16 md:h-[76px] px-4 md:px-6">
      <p className="m-0 shrink-0 md:w-[200px] flex items-center gap-2.5 text-xl font-bold"><${Icone} n="tv" s=${28} className="text-coral" /><span className="hidden md:inline">Janela Player</span></p>
      <label className="flex-1 max-w-[460px] mx-auto min-w-0 flex items-center gap-3 h-12 rounded-full bg-painel px-5 focus-within:outline focus-within:outline-2 focus-within:outline-coral">
        <input id="busca" type="search" value=${busca} onChange=${e => setBusca(e.target.value)} placeholder="Buscar canal, filme ou vídeo" aria-label="Buscar canal, filme ou vídeo" className="w-full min-w-0 bg-transparent border-0 text-base text-texto placeholder:text-fraco !outline-none" /><${Icone} n="search" className="text-fraco" /></label>
      <div className="shrink-0 md:w-[200px] flex justify-end"><button id="abrir-listas" onClick=${() => setModal(true)} aria-label="Suas listas" title=${'Lista em uso: ' + tv.nome} className=${botao + ' rounded-full bg-painel hover:bg-alto !px-3 md:!px-5'}><${Icone} n="list-plus" s=${22} /><span className="hidden md:inline">Listas</span></button></div>
    </header>
    <div className="flex-1 min-h-0 flex flex-col-reverse md:flex-row">
      <nav aria-label="Menu" className="shrink-0 border-t border-painel md:border-0 md:w-[104px] md:px-3"><ul className="list-none m-0 p-0 flex md:flex-col md:gap-2 md:pt-2">${SECOES.map(aba)}</ul></nav>
      <main ref=${rolo} className="relative flex-1 min-w-0 min-h-0 overflow-y-auto px-4 md:pl-4 md:pr-8 pb-28 md:pb-10 scroll-py-10">${termo ? resultados() : telas[secao]()}</main>
    </div>
  </div>
  ${canal?.yt && cheio && html`<${PlayerYouTube} video=${canal} fila=${tocando.fila} aoAbrir=${tocar} aoFechar=${minimizar} />`}
  ${canal && !canal.yt && html`<${Player} canal=${canal} agora=${noAr(canal)} proximos=${proximos(canal)} minuto=${minuto} fila=${tocando.fila} noAr=${noAr} anterior=${anterior} mini=${!cheio} aoMinimizar=${minimizar} aoExpandir=${expandir}
    aoAbrir=${tocar} favorito=${favSet.has(canal.url)} aoFavoritar=${() => favoritar(canal)} aoTrocar=${trocar} aoFechar=${fechar} />`}
  ${modal && html`<${Listas} listas=${listas} ativa=${ativa} aoUsar=${usar} aoAdicionar=${adicionar} aoApagar=${apagar} aoFechar=${() => setModal(false)} />`}<//>`;
}

// Uma faixa por categoria (até 12, com 24 itens cada).
function Faixas({ canais, prefixo, cartao, verTodos }) {
  const fs = useMemo(() => { const m = new Map(); canais.forEach(c => { if (c.grupo === 'Demonstração') return; if (!m.has(c.grupo)) { if (m.size >= 12) return; m.set(c.grupo, []); } const a = m.get(c.grupo); if (a.length < 24) a.push(c); }); return [...m]; }, [canais]);
  return fs.map(([g, cs]) => html`<${Faixa} key=${g} titulo=${prefixo ? prefixo + g.toLowerCase() : g} itens=${cs} cartao=${cartao} verTodos=${() => verTodos(g)} />`);
}
ReactDOM.createRoot(document.getElementById('app')).render(html`<${App} />`);
}
