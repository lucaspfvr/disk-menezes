# Auditoria da v0.5.0

Quando redesenhei o painel na v0.5.0, comparei cada função da versão anterior (v0.4.x) com a nova, para ter certeza de que nenhuma regra de negócio se perdeu no caminho.
Legenda: **Mantida** = mesmo comportamento · **Movida** = mesmo comportamento, em outro lugar · **Alterada** = mudei de propósito (motivo ao lado) · **Nova** = não existia.

Conferi tudo com 77 testes automáticos em Chrome sem janela (todos passaram, sem erros de console) e com capturas em 1920, 1440, 1100, 820 e 390 px, nos temas claro e escuro, sem rolagem lateral.

## Dados e gravação

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Base `version 2`, mesmos campos de pedido, produto, fechamento, km | Igual | Mantida |
| Gravação no navegador com número de revisão (bloqueia se outra aba mudou) | Igual (`persist`, `mutate`) | Mantida |
| Modo servidor: `/api/state`, conflito 409, limite 413, sessão 401/403, "Entrar novamente" | Código idêntico | Mantida (não testado: não há servidor aqui) |
| Sincronização a cada 25 s, ao focar a janela e ao voltar do histórico do navegador | Igual | Mantida |
| Não atualizar com janela aberta | Igual | Mantida |
| Atualização a cada 60 s da tela de pedidos | Igual, em Visão geral e Pedidos | Mantida |
| Ambientes Demonstração e Operação real separados | Igual | Mantida |
| Prefixo de armazenamento `disk-menezes-publico-` | Igual: a v0.5.0 abre os mesmos dados no mesmo navegador | Mantida |
| — | Aberto direto do disco (`file://`), o painel usa os dados do navegador, sem precisar do Worker | Nova |
| Sair da conta (modo servidor) | Rodapé do menu lateral | Movida |
| — | O rascunho do novo pedido fica fora da tela: atualização, troca de página e sincronização não apagam o que foi digitado, e o foco volta ao mesmo campo | Nova (necessária com o pedido na própria tela) |

## Estrutura e navegação

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Cabeçalho com logo, data e selo "Demonstração" | Menu lateral com a mesma logo (o mesmo SVG), data e selo | Movida |
| Barra de modos (Completa, Atendente, Entregador) | Configurações → Modo de trabalho; o modo atual aparece no rodapé do menu | Movida |
| Seções por modo (Entregador: só entregas; Atendente: visão, entregas, histórico, estoque) | Iguais. Configurações fica visível em todos os modos, mas fora do Completa só mostra Modo e Aparência | Alterada (para permitir voltar ao modo Completa) |
| Tema claro e escuro salvo | Igual; botão no menu lateral, no topo do celular e em Configurações | Mantida |
| Navegação inferior no celular (4 seções) | Igual | Mantida |
| Menu de ferramentas do celular (modos + atalhos) | Botão de menu no topo, com as demais seções | Alterada (os modos ficam em Configurações) |
| — | Menu lateral recolhível (só ícones), automático entre 760 e 1179 px | Nova |
| Paleta cinza-azulada com destaque `#FBC014` | Laranja da logo `#FBC014` como cor do sistema, com preto, obsidiana e tons de osso | Alterada (nova identidade visual) |
| — | Menu lateral claro ou escuro, escolhido em Configurações | Nova |
| Tela de entrada (`entrar.html`) | Mesma tela, nas cores novas (`theme.css`) | Mantida |

## Visão geral

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Resumo da operação recolhível, estado salvo | Igual | Mantida |
| Vendas hoje oculto por padrão, olho para mostrar; volta a ocultar ao trocar de página | Igual | Mantida |
| Métricas por modo (Completa: vendas e fiado; Atendente: pedidos e concluídos de hoje) | Igual | Mantida |
| Fila em colunas por etapa, busca e filtro por canal | Página Pedidos | Movida |
| Abas por etapa no celular | Chips de etapa em Pedidos | Movida |
| "Finalizados hoje" + Ver histórico | Pedidos (chips Concluído e Cancelado) + link para o Histórico | Movida |
| Botão Novo pedido (abria janela) | Formulário na própria Visão geral: Cliente e entrega à esquerda, Produtos à direita | Alterada (escolha minha no redesenho) |
| — | Total e botões Salvar e Limpar presos ao rodapé da tela enquanto Produtos está visível | Nova |
| — | Aviso na tela quando o dia está fechado, com o Salvar desativado | Nova |

## Pedido: novo e edição

| Regra da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Entrega ou retirada; retirada esconde e zera endereço, referência, prazo e taxa | Igual | Mantida |
| Endereço obrigatório na entrega ("Informe o endereço…") | Igual, com foco no campo | Mantida |
| Canal, cascos (mínimo = cascos já recolhidos), telefone, referência, Entregar até, observações | Iguais; opcionais recolhidos em "Dados opcionais" | Mantida |
| Pagamento; troco só com Dinheiro; troco ≥ total | Igual | Mantida |
| Taxa padrão vinda de Configurações, editável por pedido | Igual | Mantida |
| Situação do pagamento A receber/Recebido, registrada no histórico do pedido | Igual | Mantida |
| Busca de produtos; Enter adiciona o primeiro disponível | Igual | Mantida |
| Só produtos ativos; não passa do estoque; na edição conta o que o pedido já tinha | Igual | Mantida |
| Item avulso com validação de nome, valor e quantidade | Igual | Mantida |
| Quantidade editável no carrinho; remover item | Igual, no Resumo do pedido | Mantida |
| — | Botões − e + em cada produto | Nova |
| Bloqueio com dia fechado; "aguarde a conexão" | Igual | Mantida |
| Estoque ajustado ao salvar ou editar (`adjustInventory`) | Igual | Mantida |
| Edição só para Novo, Em separação e Pronto, fora do modo Entregador | Igual | Mantida |
| Edição em janela de 2 etapas | Janela com o mesmo formulário de duas colunas da Visão geral, em uma etapa | Alterada (preferi manter a edição em janela) |
| Taxa e troco negativos | Recusados com mensagem (antes, o campo numérico impedia) | Mantida |

## Pedidos (antes "Entregas")

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Entregas: só pedidos de entrega em aberto | Todos os pedidos em aberto + finalizados de hoje | Alterada (escolha minha no redesenho) |
| Filtro por entregador, incluindo "Sem responsável" | Igual | Mantida |
| Filtro por canal (era da fila) | Igual | Movida |
| Busca por código, nome, endereço, referência, telefone, entregador, canal, pagamento e itens | Igual | Mantida |
| Ordenação por prazo no modo Entregador | Igual | Mantida |
| Entregador vê só entregas prontas e em rota | Igual | Mantida |
| Card neutro, com a cor da etapa só numa bolinha ao lado do nome: código, hora, nome, destino, referência, canal, pagamento, troco, entregador, cascos, prazo e atraso, até 3 itens + "Ver mais" | Igual | Mantida |
| Ações Separar, Marcar pronto, Despachar, Confirmar retirada, Confirmar entrega | Iguais | Mantida |
| Card mudava de coluna ao avançar | O card fica no mesmo lugar, pisca uma vez e mantém o foco | Alterada (o card "pulava" de lugar e eu me perdia) |
| — | Chips por etapa com contagem e chip "Em aberto"; "Todos" do mais recente ao mais antigo, etapas do mais antigo ao mais novo | Nova |

## Detalhes e ações do pedido

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Detalhes em janela | Expandido dentro do card (Pedidos) e da linha (Histórico) | Alterada (escolha minha no redesenho) |
| Abrir mapa, Ligar, WhatsApp, Copiar resumo, Imprimir | Iguais | Mantida |
| Marcar recebido | Igual | Mantida |
| Cascos: Registrar devolução | Igual | Mantida |
| Movimentações | Igual | Mantida |
| Despachar: confirmação de saída com o entregador Felipe | Igual (janela) | Mantida |
| Confirmar entrega ou retirada: pagamento e cascos recolhidos | Igual (janela) | Mantida |
| Voltar para expedição com motivo | Igual (janela) | Mantida |
| Cancelar: motivo, confirmação de estorno se pago, itens voltam ao estoque | Igual (janela) | Mantida |
| Botão Voltar das janelas reabria os detalhes | Fecha a janela; os detalhes continuam abertos no card | Alterada (consequência dos detalhes inline) |

## Histórico, Estoque, Fechamento, Gráficos e Configurações

| Função da v0.4.x | v0.5.0 | Situação |
|---|---|---|
| Histórico: busca, situação (inclui a receber e cascos), data, CSV com proteção contra fórmulas, "A receber" em destaque | Igual | Mantida |
| Estoque: busca, filtros Todos/Estoque baixo/Arquivados, novo, editar, ajustar estoque | Iguais; filtros viram chips com contagem | Mantida |
| — | Produtos agrupados por categoria, barra de nível de estoque, sugestão de categorias no cadastro | Nova |
| Fechamento: data, fechar e reabrir com motivo, totais, meios de pagamento, itens, entregas por entregador, km (registrar, pular, preenchimento automático), histórico de fechamentos, copiar, imprimir/PDF, CSV | Iguais | Mantida |
| Gráficos: 5 períodos, cartões com variação, barras com dica ao passar o mouse ou focar, tabela, imprimir | Iguais | Mantida |
| Cor "fiado" roxa e etapa "Pronto" roxa | Fiado em framboesa, Pronto em verde-azulado | Alterada (paleta nova) |
| Configurações: ambiente, entregadores (bloqueia remover com pedido ativo), taxa padrão, backup, restauração validada, catálogo de exemplo | Iguais | Mantida |

## O que ainda preciso testar no protótipo online
- Modo servidor (`/api/state`, login e sessão): o código é o mesmo da v0.4.x, mas testei a nova interface só com os dados do navegador.
- Impressão e cópia para a área de transferência: o código é o mesmo, falta conferir o resultado no papel.
- Restaurar um backup escolhendo o arquivo: a validação passou com a base atual.

## Ajustes da v0.6.0

Depois de usar a v0.5.0, mudei estes pontos de propósito:

| Antes (v0.5.0) | Agora (v0.6.0) | Motivo |
|---|---|---|
| Pedidos em cards neutros, 3 por linha | Lista em linhas: etapa, número e hora, nome, destino, Pago/A receber, canal, cascos, total e a ação da etapa | Cabe quase o dobro de pedidos na tela |
| Até 3 itens em todo card, com "Ver mais" | Itens à vista só em Novo e Em separação; nas outras etapas, um botão "N itens" abre itens e detalhes juntos | Os itens importam na hora de separar |
| Entregador, prazo e troco sempre no card | "Atrasado" aparece só quando o prazo passa; troco só no modo Entregador | Linha mais limpa |
| Logo e nome pequenos no menu lateral, data repetida no título da Visão geral | Barra superior com logo e nome maiores e a data uma vez só, à direita | A marca aparecia tímida e a data se repetia |
| Título, descrição e filtros de Pedidos em três faixas | Título, busca, canal e Novo pedido numa linha só | A lista começa mais alto |
| Cadastro de entregadores em Configurações e filtro por entregador | Removidos; o despacho segue registrando o Felipe por baixo, sem mostrar | Quem entrega é sempre o Felipe |
| Etapa "Concluído" | "Entregue" ou "Retirado" em Pedidos e no Histórico | Fica claro como o pedido terminou |
| Fechamento: entregas por entregador | Fechamento: total de entregues e de retirados no balcão | Mesmo motivo do entregador |
| CSV com coluna Entregador e movimentação "Saiu para entrega com Felipe" | Sem a coluna; a movimentação diz só "Saiu para entrega" | Mesmo motivo do entregador |

O modo de trabalho "Entregador" continua: ele é o modo do celular de quem entrega, não um cadastro. A quilometragem do Fechamento continua pedindo o veículo.

## Ajustes da v0.6.1

| Antes | Agora | Motivo |
|---|---|---|
| "A receber" e "Recebido" em tons fracos | "Recebido" escolhido em verde cheio; "A receber" em laranja claro com contorno; "Marcar recebido" em verde | Eu não percebia qual estava marcado |
| Botão "Abrir mapa" nos detalhes do pedido | Removido; "Ligar" continua | Numa cidade pequena o mapa não faz falta |
| "Menezes" em laranja escuro no menu claro | Sempre no laranja da logo | O tom escuro parecia marrom |
| Resumo da Visão geral em faixa preta também no tema claro | Resumo claro no tema claro; escuro só no tema escuro | A faixa preta cansava a vista |
