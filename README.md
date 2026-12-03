# Placas ParX

Site com o kit de sinalização da ParX. A equipe escolhe a unidade, confere as placas e baixa os arquivos para a gráfica.

## Usar
1. Abra o site e escolha a unidade e a cor (azul-marinho ou cobre).
2. Confira as placas. Preços, horários e nomes vêm da planilha da operação.
3. Ajuste o que é de cada placa (seta, destino, setor) nos seletores embaixo dela.
4. Clique em **Baixar PDF** na placa, ou em **Baixar as placas da unidade (.zip)** para levar todas de uma vez.
   - O PDF sai em tamanho real, vetorial, com sangria de 3 mm e marcas de corte. Placas acima de 5 m saem em escala 1:10.
   - Para um arquivo sem sangria, desmarque **Sangria de 3 mm e marcas de corte** antes de baixar.
   - O SVG é para quem precisa editar o arquivo.
5. Mande para a gráfica com o código, a medida e o material escritos embaixo da placa. Onde aparece **medida estimada**, confirme a medida no local antes de produzir (o nome do arquivo também avisa: `MEDIDA-ESTIMADA`).

## Mudar preços, horários ou nome do edifício
Os valores vêm da planilha **ParX - Planilha das unidades (site de placas)**, no Google Drive.
- Cada linha é uma unidade. A primeira coluna (`unidade`) é o nome que aparece na lista do site.
- Preço pode ser digitado como `15`, `15,00` ou `R$ 15,00`: o site mostra sempre `15,00`.
- Em `horario`, `saida_destino_1` e `seguro`, use ` | ` para quebrar linha.
- Não renomeie nem apague as colunas da primeira linha.
- O site lê a planilha toda vez que a página é aberta. Mudou a planilha, recarregue o site.

A planilha está compartilhada como "qualquer pessoa com o link pode editar". Quem tiver o link cadastra e muda unidades sem pedir acesso, então o link deve circular só dentro da equipe. Se algum valor aparecer errado, confira em Arquivo > Histórico de versões. Não coloque na planilha nada além do que vai nas placas.

## Editar pelo site
Os campos de valor (preço, horário, altura livre, nome do edifício…) podem ser mudados direto no site.
- Com a ligação ativa (veja abaixo), o que se digita no site é gravado na planilha em cerca de 1 segundo, e o site lê a planilha de novo a cada 30 segundos. Mudou de um lado, o outro acompanha.
- O botão **Nova unidade** cria uma linha nova na planilha com os valores que estão na tela.
- Se a gravação falhar, o campo fica marcado em laranja e o valor vale só naquela tela. O botão **Voltar ao valor da planilha** desfaz.

#

## Medida e textos de cada placa
Embaixo de cada placa, em **Medida e textos**, dá para mudar a largura, a altura e qualquer texto (por exemplo, Saída por Entrada). A placa e o arquivo baixado mudam na hora. Se algo deixar de caber, aparece um aviso. **Voltar ao padrão** desfaz.
Esses ajustes ficam salvos na planilha, por unidade, na coluna **ajustes**. Se a coluna não existir, crie-a na primeira linha da planilha (escreva `ajustes` na primeira célula vazia do cabeçalho); até lá, os ajustes ficam só no navegador de quem fez.

## Ligar o site à planilha para gravar (uma vez só)
1. Na planilha: **Extensões > Apps Script**.
2. Apague o que estiver no editor, cole o conteúdo de `apps-script.gs` e salve.
3. **Implantar > Nova implantação** > tipo **App da Web**. Executar como: **eu**. Quem pode acessar: **qualquer pessoa**. Implantar e autorizar.
4. Copie o link que termina em `/exec` e cole em `index.html`, em `window.PARX_SITE = { sheet: "...", write: "COLE AQUI" }`.

## Trocar a planilha
Em `index.html`, na linha `window.PARX_SITE = { sheet: "..." }`, o link segue o formato
`https://docs.google.com/spreadsheets/d/ID_DA_PLANILHA/export?format=csv`.

## Atualizar o site
Substitua `index.html` no repositório. O GitHub Pages publica em cerca de um minuto.

## Ir e voltar entre site e planilha
- No site: o botão **Abrir a planilha ↗**, ao lado da lista de unidades, abre a planilha na linha da unidade escolhida.
- Na planilha: o menu **ParX** tem "Abrir o site das placas" e "Abrir esta unidade no site" (clique numa célula da linha da unidade antes). A coluna **abrir_no_site** traz um link por unidade.
- O endereço do site com `?unidade=Nome da unidade` abre direto naquela unidade. Dá para copiar e mandar.
Para o menu e a coluna aparecerem, o código de `apps-script.gs` precisa estar colado no Apps Script da planilha (Extensões > Apps Script). Não precisa implantar de novo.
