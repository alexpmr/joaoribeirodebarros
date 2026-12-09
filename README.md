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

Site estático, sem build: basta abrir `index.html` no navegador.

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

## Contato

Alex Pinheiro Machado · alexpmr@gmail.com
