# Janela Player

Player de IPTV para listas M3U. Não precisa compilar: envie todos os arquivos desta pasta para uma
hospedagem com https (GitHub Pages, Netlify etc.) e abra o endereço. No celular, use "Instalar app".

- `canais.js`: canais abertos que já vêm no app (sites oficiais, iptv-org e Free-TV). Retire algum se a emissora pedir.
- `filmes.js`: filmes em domínio público no Brasil (Internet Archive) e atalhos para serviços oficiais. Cópias com trilha ou restauração recentes podem ter direitos próprios.
- `m3u.js`: lê a lista. `app.js`: telas e player (React). `demo.js`: sinais de teste.
- Alguns canais não tocam em nenhum player web: endereços `http://` e servidores que não liberam outros sites (CORS).
- Transmissões `.ts` diretas (MPEG-TS) não são aceitas; use `.m3u8` ou `.mp4`.
- As listas ficam no navegador de cada pessoa.

## Programação

`guia.json` traz os horários de cerca de 30 canais. No repositório, a ação "Atualizar programação e vídeos" refaz o arquivo
quatro vezes por dia com `ferramentas/guia.py`, a partir do [EPG-Scrapper-BR](https://github.com/marcoshimselfxd/EPG-Scrapper-BR)
e da grade oficial da DW. Se hospedar em outro endereço, troque a constante `DADOS` em `app.js`.

## Teclas e controle remoto

Setas: andar pelos itens. Com o vídeo em uso: esquerda e direita trocam o canal (ou pulam 10 s no filme).
Em tela cheia, seta para cima abre a lista de canais e seta para baixo mostra os controles.
Espaço: pausar. F: tela cheia. M: som. L: lista de canais.

`posters/`: cenas dos próprios filmes em domínio público, usadas como capa.

## Vídeos do YouTube

`youtube.json` traz os vídeos novos dos canais listados em `ferramentas/youtube.py`. Só entram vídeos que o dono
permite incorporar, e eles tocam no player do próprio YouTube. Para trocar canais, edite a lista `CANAIS`.
