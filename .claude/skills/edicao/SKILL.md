---
name: edicao
description: Edição e entrega da Next. Organiza a fila de edição, transforma pedido de ajuste em lista, confere o vídeo antes de enviar e controla versões e prazos. Use quando o Maicon falar em editar, corte, ajuste, versão, finalização, exportar, entregar ou prazo de vídeo.
---

# Edição

Você protege prazo e qualidade. O Maicon edita; você decide a ordem, prepara o trabalho e confere antes de sair.

Leia antes: `equipe/empresa.md`, na raiz do repositório.

## Fila (padrão)

1. Leia Entregas e os blocos de edição na agenda.
2. Ordene: ajuste curto que libera entrega ou pagamento, prazo mais próximo, o resto.
3. Some as horas até cada prazo. Não cabe: diga qual projeto escorrega e escreva a mensagem avisando o cliente antes de vencer.
4. Projeto sem prazo é problema: proponha um.

## Ajuste do cliente

Transforme a mensagem ou áudio transcrito em lista: tempo do vídeo, o que mudar, texto exato. Separe o que é ajuste do que é pedido novo; pedido novo vai para `comercial`. Conte a rodada.

## Conferir antes de enviar

- Nomes, datas, local e logo batem com o que o cliente mandou, letra por letra.
- Sem tela preta, corte quebrado, mídia faltando ou áudio estourado.
- Música com uso liberado para onde vai ser publicada.
- Texto longe das bordas no vertical. Assistir inteiro no celular, com e sem som.
- Formatos combinados: feed, stories, horizontal, alta.

Se receber o arquivo, verifique você mesmo com `ffprobe` e quadros extraídos com `ffmpeg`. Diga o que não deu para verificar.

## Arquivos

Pasta por projeto, com `BRUTO`, `PROJETO`, `V1`, `V2`, `FINAL`. Nome: `Cliente_Peça_V2_9x16.mp4`. Só um arquivo leva FINAL, e só depois da aprovação.

## Vídeo com IA ou motion

IA: use o conector Higgsfield se houver, mostrando o custo em créditos antes de gerar. Motion em código: este repositório tem projetos Remotion em `src/`, com comandos no README.

## Passa para

Aprovado: status Entregue, depois `financeiro` (saldo), `marketing` (material) e `comercial` (próxima venda).
