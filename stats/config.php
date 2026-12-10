<?php
// Configuração do painel /stats deste site. É o único arquivo que muda de um site para outro.
return [
    'nome'        => 'Comandante João Ribeiro de Barros · Jahú 1927', // aparece no topo do painel; também é tirado do começo/fim dos títulos das páginas
    'dominio'     => 'joaoribeirodebarros.com.br',   // sem www; visitas vindas do próprio site não contam como origem
    'pasta_dados' => 'jrb-stats',                    // pasta criada ao lado do public_html para o banco e a base de localização
    'chave_local' => 'stats_nostats',                // localStorage que marca "não contar este navegador" (igual ao do script de coleta)
    'cor'         => '#e3b23c',                      // cor de destaque (--gold do css/style.css)
    'cor_borda'   => '#c08f3e',                      // tom mais escuro (--brass do css/style.css)
    'cor_link'    => '#a8321e',                      // cor dos links (--red do css/style.css; contraste 6,7:1 sobre branco)
    'icone'       => '/img/favicon.svg',               // ícone da aba do painel (caminho no site; '' = nenhum)
];
