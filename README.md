# Comandante João Ribeiro de Barros · Jahú 1927

Site histórico sobre o aviador João Ribeiro de Barros (Jaú, 1900–1947), o hidroavião **Jahú** (Savoia-Marchetti S.55) e a travessia aérea do Atlântico Sul em 28 de abril de 1927.

Publicado em **https://www.joaoribeirodebarros.com.br**

## Estrutura

- `index.html` — página única em português com todas as seções (aviador, Jahú, tripulação, travessia, telegrama, depois da glória, legado, fontes, contato)
- `en/`, `es/`, `fr/`, `it/`, `de/` — a mesma página em inglês, espanhol, francês, italiano e alemão
- `css/style.css` — visual inspirado em cartazes e documentos de aviação dos anos 1940
- `js/main.js` — mapa interativo da rota, contagem para o centenário (28/04/2027), menu e animações
- `img/` — favicon; as ilustrações do avião são SVG originais embutidos no HTML
- `.htaccess` — configuração do servidor: HTTPS com `www`, página 404, cache e bloqueio da pasta `.git`
- `404.html` — página de erro
- `stats/` — painel público de estatísticas de acesso (PHP + SQLite); veja abaixo
- `robots.txt` — só tira `/stats/` dos buscadores

Site estático, sem build: basta abrir `index.html` no navegador (o `/stats/` é a única parte em PHP e precisa de servidor).

## Publicação (Hostinger)

O Git da Hostinger acompanha o branch `main` e publica no `public_html` automaticamente. Tudo que entra no `main` (por exemplo, um pull request aprovado) vai ao ar em seguida.

Configuração no hPanel (**Sites → Gerenciar → Avançado → Git**, uma vez só, com `public_html` vazio):

| Campo | Valor |
| --- | --- |
| Repositório | `https://github.com/alexpmr/joaoribeirodebarros` |
| Branch | `main` |
| Diretório | `public_html` (em branco, se o campo for relativo a ele) |
| Auto-deployment | ligado |

O domínio `joaoribeirodebarros.com.br` precisa apontar para a Hostinger, e o SSL deve estar ativo no hPanel para o redirecionamento HTTPS funcionar.

## Estatísticas de acesso (/stats/)

Painel **público** (sem senha, só leitura) em https://www.joaoribeirodebarros.com.br/stats/ (PHP 8 + SQLite, sem cookies de rastreamento). É o mesmo pacote do site Mountain Bike Brasília; o que é próprio deste site fica em `stats/config.php`.

- **Coleta**: `stats/beacon.js`, incluído antes de `</body>` em todas as páginas (as seis línguas e a `404.html`), envia para `stats/hit.php` cada página aberta (caminho, título, origem, tela, idioma) e, ao sair, o tempo que ela ficou visível. Robôs e navegadores automatizados são descartados. O nome do site é tirado do começo/fim do título; a página em português (e as em espanhol e italiano, que têm o mesmo título) aparece como "Página inicial".
- **Painel**: visitantes, visitas, páginas vistas, rejeição, tempo na página, séries por período, mapa de calor, cidades, origens, aparelhos, navegadores e acessos recentes. A localização usa a base gratuita DB-IP City Lite (CC BY 4.0), baixada e atualizada sozinha.
- **Onde ficam os dados**: em `../jrb-stats/`, ao lado do `public_html` (fora do site); se não der para criar, em `stats/dados/`, bloqueada por `.htaccess` e fora do Git. O IP é guardado sem o último número e nunca é exibido.
- **Não contar os próprios acessos**: abra `/stats/`, vá em "Sobre estes dados" e clique em "Não contar os acessos deste navegador" (repita em cada navegador/aparelho).
- **Teste local**: `php -S 127.0.0.1:8099 -t .` e abra http://127.0.0.1:8099/ (os dados de teste vão para `../jrb-stats/`; apague depois).

## Contato

Alex Pinheiro Machado · alexpmr@gmail.com
