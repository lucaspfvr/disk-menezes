# Disk Menezes

Comecei este projeto para organizar as vendas e entregas de um disk cerveja em Biquinhas, MG. O cliente recebe pedidos por telefone, WhatsApp e balcão. A ideia é anotar o que sai, acompanhar as entregas e fechar o dia no mesmo sistema.

Este repositório registra a evolução de um **protótipo**. O painel para PC é a base do projeto. A versão mobile funciona no navegador. O APK para Android fica para uma próxima etapa.

## Versões

- **v0.1.0** · Montei o primeiro painel para computador, com fila de pedidos, estoque, entregas, histórico e fechamento.
- **v0.2.0** · Aprimorei o fluxo de pedidos e a leitura da fila. Os cards passaram a mostrar produtos e quantidades, e os canais e a ordem do catálogo ficaram mais fáceis de usar.
- **v0.3.0** · Adaptei a navegação para celular. A fila mostra uma etapa por vez e a engrenagem reúne os modos de trabalho e as ferramentas.
- **v0.4.0** · Adicionei login por e-mail, recuperação de senha e uma base compartilhada para acessar pelo computador e celular.
- **v0.5.0** · Redesenhei o painel inteiro com a cor laranja da logo, preto e tons de osso. Troquei o cabeçalho por um menu lateral, que pode ser claro ou escuro e recolhido só com os ícones. O novo pedido agora fica na própria Visão geral, com o cliente à esquerda e os produtos à direita, e o total e o botão de salvar sempre à vista. "Entregas" virou "Pedidos" e mostra todos os pedidos do dia em cards neutros, em que a cor da etapa aparece só numa bolinha. Quando avanço uma etapa, o card fica no mesmo lugar. Os detalhes abrem dentro do card, a edição abre em janela e o modo de trabalho foi para Configurações. Também refiz Histórico, Produtos e estoque, Fechamento, Gráficos e a tela de entrada no mesmo padrão, e o painel se ajusta do celular ao monitor grande.
- **v0.6.0** · Troquei os cards de Pedidos por uma lista em linhas, que mostra quase o dobro de pedidos na tela. Em Novo e Em separação os itens ficam à vista para quem está separando; nas outras etapas eles ficam num botão que abre os itens e os detalhes juntos. Criei uma barra superior com a logo e o nome maiores e a data à direita, e subi o título e os filtros para a lista começar mais alto. Também tirei o cadastro de entregadores: quem entrega é sempre o Felipe, então o sistema não pede nem mostra entregador, e o pedido concluído aparece só como Entregue ou Retirado.
- **v0.6.1** · Deixei o pagamento mais fácil de ler: quando marco "Recebido", o botão fica verde cheio, e "A receber" fica num laranja claro. O botão "Marcar recebido" também ficou verde. Tirei o botão de abrir o mapa, que não faz falta numa cidade pequena, e o "Menezes" da barra superior agora fica sempre no laranja da logo, também no menu claro.
- **v0.6.2** · No tema claro, o resumo da Visão geral (Vendas hoje, Pendentes, Cascos e Fiado) ficou claro como o resto da tela. A faixa preta cansava a vista. No tema escuro ele continua escuro.

## Teste de quatro colunas

Testei uma quarta coluna na branch `experiment/fila-quatro-colunas`. Mantive três colunas até a v0.4.0. Na v0.5.0, troquei as colunas pela página Pedidos, com filtros por etapa.

## Auditoria da v0.5.0

Antes de publicar o redesenho, comparei cada função da v0.4.x com a nova versão para não perder nenhuma regra. Deixei o resultado em [`docs/auditoria-v0.5.0.md`](docs/auditoria-v0.5.0.md).

## Como testar

Para experimentar o layout sem configurar serviços, abra `public/index.html` direto no navegador. Aberto do disco, o painel guarda os dados no próprio navegador e começa com pedidos de demonstração.

Esta versão roda com Cloudflare Workers, D1 e Supabase. Para hospedar sua própria cópia, preencha o ID do **seu banco de teste** no `wrangler.toml`, aplique as migrações em `migrations/` e configure os secrets `SUPABASE_URL`, `SUPABASE_KEY` e `DISK_ALLOWED_EMAILS` no Worker. O último contém os e-mails autorizados, separados por vírgula.

Na recuperação de senha, o Supabase precisa enviar um código. No modelo **Reset password**, inclua `{{ .Token }}` no corpo do e-mail e autorize o endereço `/redefinir` do seu site nas URLs de redirecionamento. Para enviar a quem está fora da equipe do Supabase, configure um remetente SMTP.

Os comentários no código indicam onde mexer na fila, nos dados de demonstração e no login.

## Como eu testo mudanças

Faço os testes no protótipo online. Uma mudança aprovada fica na branch dela, com um commit que explica o que mudou. Uso `feat/` para recursos novos, `fix/` para correções e `experiment/` para alternativas em avaliação.

## Próxima etapa

Quero testar mais o fluxo de entrega no celular antes de empacotar a versão Android em APK.

Lucas Oliveira · [@lucaspfvr](https://github.com/lucaspfvr)
