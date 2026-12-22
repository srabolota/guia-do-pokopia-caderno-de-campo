# Guia do Pokopia — Caderno de Campo

Versão em desenvolvimento de um guia comunitário não oficial, em português brasileiro.

## Direção visual e navegação

A abertura tem uma busca rápida exclusiva para Pokémon (nome, tipo ou especialidade), com atalhos separados para a Pokédex completa e o catálogo de habitats. Os cartões de Itens e Construções ficam na área de progresso porque servem para consultar as listas e acompanhar, respectivamente, o que foi coletado e construído. A barra lateral flutuante mostra Caderno, Pokémon, Habitats, Guias e Professor Tangrowth, com abertura/recolhimento animados; o botão Voltar retorna à seção anterior, enquanto a barra oferece navegação direta. A gaveta se recolhe após escolher uma seção e continua acessível pela seta. Professor abre diretamente em uma conversa de tela inteira; o antigo balão flutuante e a função de minimizar foram removidos. O Passaporte abre pelo botão de perfil no topo. A paleta lilás é inspirada no Ditto. A seta fica ao lado da barra, e os dois controles flutuam sobre o guia sem alterar o fluxo ou a largura da página.

## Atualização desta cópia

O app mantém nomes de itens em português brasileiro usando primeiro o dicionário revisado e depois uma base local de reserva indexada pelo slug da API. A PokopiaAPI não oferece idioma PT-BR e fornece espanhol por padrão; os registros em espanhol são apenas fonte de consulta, nunca fallback de exibição. Descrições disponíveis são mostradas em português; a base inclui textos locais por item e uma descrição curta em português por categoria quando o texto específico ainda não foi revisado. A primeira abertura desta revisão renova apenas os caches antigos do catálogo; passaporte, amigos, coleções e demais dados pessoais ficam preservados. Campos de multiplayer de backups antigos não são exibidos; frase e estilo visual do novo perfil são salvos localmente. Itens sem receita de fabricação não exibem a seção de ingredientes/receita; locais de obtenção não são tratados como crafting. A Grama alta exigida no Gramado Verde é explicada como resultado de Folhagem (ensinada por Bulbasaur), sem abrir uma falsa ficha de crafting.

Os requisitos de habitat são obtidos de uma tabela local montada a partir do Habitat Dex do Game8, conferida em 21/12/2026 e associada por nome exato normalizado do habitat fornecido pela PokopiaAPI. A tabela inclui apenas relações de Pokémon únicas e bem correspondentes; onde os nomes/visitantes não permitem identificar a mesma entrada com segurança, os materiais continuam explicitamente não confirmados. Não se usa número #001/#073 do Game8 como ID numérico da API — os números são apenas metadados da fonte. A API não oferece endpoint próprio de receitas de habitat.

## Teste local

Abra `index.html` no navegador. Para instalar como PWA e validar o cache, hospede os arquivos em HTTPS.

## Créditos e conteúdo

Os dados estruturados são sincronizados da PokopiaAPI (https://pokopiapi.com/). O projeto da API declara licença BSD-3-Clause; essa licença não altera direitos de terceiros sobre marcas, nomes ou imagens de Pokémon. As imagens e marcas de Pokémon pertencem a seus respectivos titulares.

O ícone e a identidade visual do app usam a imagem de Ditto com a Pokédex fornecida pela autora. As artes do Professor e avatares foram criadas por Giovanna com auxílio de IA, conforme informado pela autora; serão reaproveitadas preservando a autoria relatada. O restante do app preserva as criações e funcionalidades próprias do projeto.

Este é um projeto de fã, não oficial e não afiliado, patrocinado ou endossado por Nintendo, The Pokémon Company, Game Freak ou Koei Tecmo.

## Dados locais

O app salva progresso no armazenamento local do navegador. Faça backup pelo recurso de exportação antes de limpar os dados do navegador.
