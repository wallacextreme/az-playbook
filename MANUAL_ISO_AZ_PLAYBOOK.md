# MANUAL OPERACIONAL PADRÃO (ISO 9001) — AZ-PLAYBOOK & COMBO AZ-COMMAND

| Campo de Controle Documental | Informação |
| :--- | :--- |
| **Código do Documento** | `POP-COM-001` |
| **Título** | Manual de Operação, Execução Comercial B2B e Continuidade Operacional — AZ-PLAYBOOK (Combo AZ-COMMAND) |
| **Versão** | `1.0` |
| **Data de Vigência** | `21/12/2026` |
| **Classificação** | Uso Interno — Operação Comercial, Balcão, Telefone, WhatsApp e Logística |
| **Sistemas Cobertos** | **AZ-PLAYBOOK** (`https://wallacextreme.github.io/az-playbook/`) e **AZ-COMMAND** (`https://wallacextreme.github.io/az-command/`) |
| **Contrato de Integração** | `az-ecosystem-v1` (troca offline via arquivos `.json`) |
| **Periodicidade de Revisão** | Semestral ou sempre que houver atualização de processo/versão |
| **Aprovação / Responsável** | Coordenação Comercial B2B |

### Histórico de Revisões

| Versão | Data | Descrição da Alteração | Responsável |
| :--- | :--- | :--- | :--- |
| `1.0` | `21/12/2026` | Emissão inicial do Procedimento Operacional Padrão cobrindo instalação PWA, rotina diária, operação etapa por etapa dos 7 módulos, sincronização com `AZ-COMMAND`, protocolo de passagem de bastão e matriz de contingência. | Coordenação Comercial |

---

## 1. Objetivo, Escopo e Visão do Ecossistema (Combo)

### 1.1 Objetivo
Padronizar a operação diária de execução comercial B2B no setor de autopeças utilizando o **AZ-PLAYBOOK** em conjunto com o **AZ-COMMAND**, garantindo que:
- **Qualquer operador** (mesmo no primeiro dia) execute cada etapa com clareza, rapidez e padrão técnico.
- **Outro operador assuma imediatamente** do ponto exato onde a operação parou (troca de turno, almoço, folga ou imprevisto), sem perder orçamentos, ligações, SLAs ou informações de clientes.

### 1.2 Divisão de Papéis no Combo

| Aplicativo | Função | URL Oficial | Quando Usar |
| :--- | :--- | :--- | :--- |
| **AZ-COMMAND** | **Cérebro Analítico** — metas, KPIs, gráficos, filtros, histórico de compras, carteira RAC e caixa comercial. | `https://wallacextreme.github.io/az-command/` | Abertura do dia (exportar carteira), análise gerencial e fechamento do dia (importar retorno). |
| **AZ-PLAYBOOK** | **Copiloto Tático em Tempo Real** — roteiros 10/10, SLA WhatsApp `< 3 min`, venda agregada, objeções, logística e alinhamento 5 min. | `https://wallacextreme.github.io/az-playbook/` | Durante toda a operação de balcão, telefone, WhatsApp, despacho de motoboy e reuniões rápidas. |

### 1.3 Papéis e Responsabilidades

| Papel | Responsabilidades Principais |
| :--- | :--- |
| **Balconista / Vendedor** | Responder WhatsApp em `< 3 min`, aplicar validação técnica por placa/chassi, ofertar venda agregada, criar follow-up de `20 min`, usar o banco de objeções e registrar ligações `10/10`. |
| **Coordenador Comercial** | Exportar carteira do `AZ-COMMAND` na abertura, conduzir alinhamentos de `5 min` (meio e fim do dia), acompanhar SLAs atrasados, consolidar o reporte ao gerente e importar o retorno do dia no `AZ-COMMAND`. |
| **Logística / Motoboy** | Cumprir o checklist de despacho sem erro antes da saída, priorizar urgência de elevador e avisar imediatamente qualquer atraso previsto (`> 10 min`) ou divergência de peça. |
| **Operador Substituto** | Executar o **Protocolo de Continuidade e Passagem de Bastão (Seção 5)** ao assumir o aparelho ou restaurar o último backup JSON, priorizando SLAs em vermelho (`ATRASADO`). |

### 1.4 Armazenamento Local, Offline-First e Segurança (LGPD)
- Ambos os sistemas são **100% gratuitos, sem backend externo, sem nuvem e sem telemetria**.
- Todos os dados ficam salvos exclusivamente no **`IndexedDB`** local do navegador/aparelho (em conformidade com LGPD).
- O Service Worker pré-carrega os arquivos após o primeiro acesso com internet, permitindo **uso 100% offline**.

> **⚠️ ALERTA CRÍTICO DE SEGURANÇA DOS DADOS:**
> **NUNCA** limpe os dados/cache do navegador, **NUNCA** desinstale o aplicativo e **NUNCA** opere em **aba anônima** sem antes baixar o backup completo (`Baixar Backup` em **Combo & Configurações**). Como não existe nuvem, limpar o armazenamento do navegador apaga permanentemente os registros locais daquele aparelho.

---

## 2. Preparação Inicial (Onboarding em 5 Minutos)

### 2.1 Instalação como Aplicativo (PWA)

1. **Android (Chrome ou Edge):**
   1. Acesse `https://wallacextreme.github.io/az-playbook/` (e depois `https://wallacextreme.github.io/az-command/`).
   2. Aguarde a notificação **"AZ-PLAYBOOK pronto para uso 100% offline!"**.
   3. Toque no menu **`⋮`** (canto superior direito) → **Instalar aplicativo** (ou **Adicionar à tela inicial**).
2. **iPhone / iPad (Safari):**
   1. Acesse os links no **Safari**.
   2. Toque no ícone **Compartilhar** (quadrado com seta para cima) → **Adicionar à Tela de Início** → **Adicionar**.
3. **Computador / Balcão (Chrome ou Edge):**
   1. Acesse os links no navegador.
   2. Clique no ícone de instalação na barra de endereços (lado direito) → **Instalar**.

### 2.2 Primeira Configuração do AZ-PLAYBOOK

1. Abra o **AZ-PLAYBOOK**.
2. Toque no botão **`Sync Combo`** no cabeçalho superior (ou **`Combo & Configurações`** na barra lateral no desktop).
3. Confira e preencha os campos:
   - **`URL do AZ-COMMAND (para botão de troca rápida no topo)`:** já vem preenchida por padrão com `https://wallacextreme.github.io/az-command/`.
   - **`Nome da Loja ({{loja}})`:** nome exibido automaticamente nos roteiros e orçamentos WhatsApp.
   - **`Coordenador / Vendedor ({{coordenador}})`:** nome de quem está atendendo (preenche automaticamente os roteiros de ligação e mensagens).
4. Toque em **`Salvar Configurações`**.
5. Teste o atalho **`Abrir AZ-COMMAND`** (ou **`CMD`** no celular) no cabeçalho — ele deve abrir o `AZ-COMMAND` em nova aba.

> **Nota sobre pareamento mútuo:** o `AZ-COMMAND` também já vem configurado por padrão para abrir `https://wallacextreme.github.io/az-playbook/` pelo botão **`Abrir AZ-PLAYBOOK`**. Caso use endereço diferente, ajuste em *Metas, Backup & PWA* → *URL do AZ-PLAYBOOK*.

### 2.3 Importação da Carteira do Dia (`AZ-COMMAND → AZ-PLAYBOOK`)

1. No **`AZ-COMMAND`**:
   1. Vá em **Metas, Backup & PWA** (menu lateral ou barra inferior `Ajustes`).
   2. Na seção **Integração Combo — AZ-PLAYBOOK**, clique em **`Exportar Carteira p/ AZ-PLAYBOOK (JSON)`**.
   3. Será baixado o arquivo `az-command-to-playbook-YYYY-MM-DD.json`.
2. No **`AZ-PLAYBOOK`**:
   1. Abra **`Sync Combo`** (`Combo & Configurações`).
   2. Em **Importar Carteira do AZ-COMMAND**, clique em **`Escolher arquivo JSON do AZ-COMMAND`** e selecione o arquivo baixado (alternativa: abra **`Ou colar o conteúdo JSON manualmente`**, cole o texto e clique em **`Analisar JSON Colado`**).
   3. Revise a prévia exibida:
      - Quantidade total de oficinas detectadas
      - Contadores de **`RAC Inativo`** (vermelho) e **`Em Queda`** (âmbar)
      - Confirmação **`Metas do dia detectadas!`** (quando o arquivo trouxer `todayTargets`)
   4. Clique em **`Confirmar Importação`**.
   5. As oficinas importadas passam a aparecer automaticamente em **Modo Combate**, **Ligações 10/10** e **Central WhatsApp**, ordenadas por urgência (`RAC_INATIVO` → `EM_QUEDA` → `PROSPECT` → `ATIVO`).

---

## 3. Fluxo Diário Padrão (Rotina 08h00 às 18h00)

```mermaid
flowchart LR
    A["08h00 Abertura (AZ-COMMAND -> PLAYBOOK)"] --> B["08h15-09h30 Bloco 1: 10/10 e RAC"]
    B --> C["09h30-12h00 Balcao, WhatsApp < 3m e Despacho"]
    C --> D["12h00-12h05 Alinhamento Meio do Dia"]
    D --> E["13h30-15h00 Bloco 2: Completar 10/10"]
    E --> F["15h00-17h30 Follow-up, Crises e Entregas"]
    F --> G["17h30-18h00 Fechamento e Sync -> AZ-COMMAND"]
```

| Horário | Etapa | Sistema / Tela | Ação Obrigatória | Evidência / Saída |
| :--- | :--- | :--- | :--- | :--- |
| `08h00–08h15` | Abertura & Sincronização | `AZ-COMMAND` → `AZ-PLAYBOOK` (`Sync Combo`) | Exportar carteira do dia e importar no `AZ-PLAYBOOK`; conferir `RAC_INATIVO`, `EM_QUEDA` e `todayTargets`. | Carteira atualizada localmente |
| `08h15–09h30` | Bloco 1 — Rotina 10/10 | `AZ-PLAYBOOK` (`10/10`) | Executar **no mínimo 5 ligações** (começar pelas oficinas `RAC_INATIVO` e `EM_QUEDA`), registrando o resultado de cada uma. | Placar `>= 5/10` salvo |
| `09h30–12h00` | Operação de Balcão & Zap | `Combate`, `WhatsApp`, `Agregada`, `Objeções`, `Rotina` | Responder orçamentos em `< 3 min`, usar validação técnica, anexar venda agregada, criar alerta de `20 min` e conferir pacotes antes do motoboy sair. | Radar de SLAs sob controle |
| `12h00–12h05` | Alinhamento Meio do Dia | `Rotina` → `Alinhamento 5 min` (`Meio do Dia`) | Acionar cronômetro de `5 min`, marcar checklist, preencher placar parcial, salvar sessão e enviar reporte no WhatsApp do gerente. | Sessão `MEIO_DIA` salva + reporte enviado |
| `13h30–15h00` | Bloco 2 — Rotina 10/10 | `AZ-PLAYBOOK` (`10/10`) | Completar as **10 ligações do dia**, priorizando retornos agendados pela manhã e oficinas `EM_QUEDA`. | Placar `10/10` |
| `15h00–17h30` | Fechamento & Crises | `Combate`, `WhatsApp`, `Rotina` (`Logística`) | Atacar follow-ups vencidos no Radar, tratar atrasos/trocas expressas proativamente e fechar orçamentos abertos antes da última rota. | Zero SLA pendente sem posição |
| `17h30–18h00` | Fechamento & Backup | `Rotina` → `Sync Combo` → `AZ-COMMAND` | Fazer alinhamento `Fim do Dia`, clicar em **`Exportar Dia`**, importar `az-playbook-sync-YYYY-MM-DD.json` no `AZ-COMMAND` e clicar em **`Baixar Backup`**. | `AZ-COMMAND` atualizado + backup JSON salvo |

---

## 4. Manual Operacional Etapa por Etapa (Todos os 7 Módulos)

> **Navegação:**
> - **Celular (`< 1024px`):** barra inferior fixa com **`Combate`**, **`10/10`**, **`WhatsApp`**, **`Agregada`**, **`Objeções`**, **`Rotina`** + botão **`Sync Combo`** no topo.
> - **Desktop (`>= 1024px`):** barra lateral esquerda com todos os 7 módulos incluindo **`Combo & Configurações`**.
> - **Alternância de Tema:** ícone Sol/Lua no cabeçalho superior (modo escuro e claro de alto contraste).

---

### 4.1 Modo Combate (`Combate`) — Tela Inicial de Acesso em 1 Toque

1. **Busca Global Instantânea (`< 100ms`):**
   - Digite qualquer palavra-chave no campo superior (ex.: `"caro"`, `"pastilha"`, `"atraso"`, `"10/10"`, `"desconto"`, `"rac"`). A busca tolera falta de acento e pequenos erros de digitação.
   - Ou toque diretamente em um dos atalhos (chips) logo abaixo da barra de busca.
   - Cada resultado exibe 3 botões imediatos:
     - **`Copiar`** — copia o texto pronto já com as variáveis preenchidas.
     - **`Zap`** — abre o WhatsApp (`wa.me`) com o texto pronto.
     - **`Abrir`** — leva direto ao módulo de origem (Objeções, Agregada, WhatsApp, Ligações ou Logística).
2. **Radar de SLAs Ativos:**
   - Quando **não há alertas pendentes**, aparecem 3 atalhos rápidos: **`+ 3 min SLA Zap`**, **`+ 20 min Follow-up`** e **`+ 45 min Entrega`**.
   - Para cadastrar qualquer alerta manualmente, toque em **`+ Novo SLA`**, escolha o tipo, informe **Oficina / Cliente**, **WhatsApp (opcional)**, **Peça / Resumo** e **Prazo (min)** → **`Ativar Alerta SLA`**.
   - **Leitura visual do status:**
     - **Borda normal / `NO PRAZO`:** dentro da meta.
     - **Borda âmbar:** menos de `60 segundos` para vencer — aja imediatamente.
     - **Borda vermelha pulsante / `ATRASADO`:** SLA estourado (com aviso sonoro suave e toast de alerta).
   - Ações em cada card: **`Concluir`** (baixa o alerta do radar) ou **`Zap`** (abre WhatsApp já com mensagem contextualizada de cobrança/posição).
3. **Atalhos Rápidos de Balcão:**
   - **`Rotina 10/10`** (exibe placar `X/10` e barra de progresso), **`Orçamento Zap`**, **`Crise / Troca`** e **`Alinhamento 5m`**.
4. **Oficinas Prioritárias / RAC (AZ-COMMAND):**
   - Exibe até 6 oficinas mais urgentes importadas do `AZ-COMMAND`, com selo **`RAC Inativo`** (vermelho), **`Em Queda`** (âmbar), **`Prospect`** ou **`Ativo`**, e a variação percentual **`compDeltaPct`** (vermelha se negativa, verde se positiva).
   - Toque em **`Ligar`** para já selecionar aquela oficina e abrir o roteiro guiado em **`10/10`**, ou **`Zap`** para abordagem direta.

---

### 4.2 Ligações 10/10 & RAC (`10/10`) — Roteiro Guiado

1. **Verifique o Progresso e o Horário:**
   - A barra superior mostra a meta diária **`X/10`** e lembra as melhores janelas de ligação: **`08h15–09h30`** e **`13h30–15h00`**.
2. **Selecione ou Digite a Oficina:**
   - Em **`Oficina da Carteira (AZ-COMMAND)`**, escolha a oficina (marcadas com `[RAC]`, `[QUEDA]`, etc.).
   - Os campos **`Contato ({{contato}})`**, **`WhatsApp`** e **`Nome da Oficina ({{oficina}})`** são preenchidos automaticamente (ou podem ser digitados manualmente para clientes novos).
   - Todas as variáveis do roteiro atualizam **em tempo real** na tela.
3. **Escolha o Cenário (Abas):**
   - **`Oficina Ativa (10/10)`** — sondagem de elevador e reposição de curva A.
   - **`Recuperação RAC`** — oficinas que caíram ou pararam de cotar.
   - **`Prospecção Nova`** — posicionamento como "plano B mais rápido".
   - **`Pós-Venda`** — confirmação de entrega, montagem e venda complementar.
   - Quando houver mais de um roteiro na aba, escolha pelo botão superior.
4. **Execute no Modo "Em Ligação":**
   - Clique em **`Iniciar Ligação`** para disparar o cronômetro do passo atual (os 4 passos padrão são: *Abertura 10s → Gancho 20s → Sondagem de Elevador 20s → Fechamento 15s*).
   - Avance com **`Próximo Passo`** (ou toque diretamente no card do passo desejado).
   - Se precisar repetir o tempo, clique em **`Reiniciar Passo`**.
   - Se a oficina pedir o resumo por escrito, use **`Copiar Roteiro Completo`** ou **`Enviar Resumo Zap`**.
5. **Registre o Resultado (Obrigatório):**
   - No quadro **Registrar Resultado da Ligação**, escolha um dos 6 resultados:

| Resultado no AZ-PLAYBOOK | Significado Operacional | Como Vai p/ o `AZ-COMMAND` (`az-ecosystem-v1`) |
| :--- | :--- | :--- |
| **`Orçamento Aberto`** | Cliente pediu cotação e está aguardando | `ORCAMENTO_GERADO` |
| **`Pedido Fechado`** | Venda confirmada na ligação | `VENDA_FECHADA` |
| **`Recuperado RAC`** | Oficina inativa/em queda voltou a cotar | `ORCAMENTO_GERADO` (tipo `RAC_RECUPERACAO`) |
| **`Sem Demanda Hoje`** | Sem carro precisando de peça no momento | `SEM_DEMANDA_HOJE` |
| **`Retornar Depois`** | Pediu retorno em outro horário/dia | `REAGENDADO` |
| **`Não Atendeu`** | Sem atendimento ou caixa postal | `NAO_ATENDEU` |

   - Escreva uma **`Observação Rápida`** (ex.: peça cotada, motivo da queda ou horário combinado de retorno).
   - Clique em **`Salvar Ligação (+1 no 10/10)`**.
   - As ligações feitas ficam listadas em **`Registradas Hoje`** com botão **`JSON`** individual (e botão **`Exportar Última (JSON)`** no topo da seção).
6. **Personalizar Roteiros:**
   - Use **`+ Novo`** para criar roteiros próprios, o ícone de **estrela** para favoritar, **lápis** para editar e **lixeira** para excluir.

---

### 4.3 Central WhatsApp (`WhatsApp`) — Padronização SLA `< 3 min`

1. **Defina o Contexto do Cliente (Topo):**
   - Selecione em **`Oficina rápida (AZ-COMMAND)`** ou preencha **`Contato ({{contato}})`** e **`WhatsApp`** (ex.: `11999999999`) — o sistema adiciona o código `55` automaticamente nos links `wa.me`.
2. **Use a Aba Certa para o Momento da Venda:**
   - **`Montador Orçamento`:** montar mensagem limpa e profissional de preço.
   - **`Trava SLA <3m`:** avisar em segundos que a cotação está em análise (evita cliente ir para o concorrente).
   - **`Validação Técnica`:** checklist obrigatório para zero erro na 1ª vez (ano/modelo, motorização/válvulas, ABS/ar/direção, chassi/placa ou foto).
   - **`Follow-up 20m`:** cobrança leve com horário estimado de saída do próximo motoboy.
   - **`Entrega & Crise`:** avisos proativos de atraso e troca expressa.
   - **`Campanhas`:** giro rápido e check-in de reativação RAC.
3. **Como Usar o Montador de Orçamento Estruturado:**
   1. Preencha **`Oficina / Cliente`**, **`Peça`**, **`Marca`**, **`Aplicação Confirmada`** (ex.: `Onix 1.0 8V 2018 c/ ABS — chassi OK`), **`Valor (R$)`** e **`Prazo Motoboy`**.
   2. Clique em **`Puxar Venda Agregada`** para anexar itens complementares direto da matriz técnica (ou receba automaticamente os itens enviados pela aba `Agregada`).
   3. Confira o quadro **Prévia da Mensagem**.
   4. Clique em **`Copiar`** ou **`Abrir WhatsApp`**.
   5. **Obrigatório após enviar orçamento:** clique em **`Criar Alerta Follow-up 20 min no Radar`** para o sistema lembrar de acompanhar antes de esfriar a venda.
4. **Atalho Inteligente nos Templates de Follow-up:**
   - Na aba **`Follow-up 20m`**, o botão **`Copiar + SLA 20m`** copia a mensagem **e cria automaticamente** um novo alerta de `20 min` no Radar de SLAs.
   - O contador **`Copiado/usado: Xx`** ajuda a identificar os templates mais eficazes.
   - Use **`+ Novo Template`**, **lápis** e **lixeira** para manter a biblioteca atualizada.

---

### 4.4 Venda Agregada (`Agregada`) — Matriz Técnica (Cross-Sell)

1. Pesquise a peça principal no campo de busca (ex.: `pastilha`, `correia`, `embreagem`, `óleo`) ou filtre pelo sistema (**`Todos`**, **`Freio`**, **`Motor`**, **`Revisão`**, **`Suspensão`**, **`Elétrica`**, **`Arrefecimento`**, **`Embreagem`**).
2. Leia os 3 blocos do card:
   - **Peças Complementares:** itens que devem acompanhar o serviço.
   - **Por que protege a garantia:** argumento técnico para apresentar com segurança (evita retorno e perda de garantia).
   - **Frase pronta (em destaque):** argumento pronto para falar no balcão/telefone ou colar no WhatsApp.
3. Ações:
   - **`Copiar Frase`** — copia apenas o argumento de venda agregada.
   - **`Adicionar ao Orçamento`** — anexa automaticamente o combo ao **Montador de Orçamento** e abre a aba **`WhatsApp`** pronta para enviar.
4. **Expansão:** clique em **`+ Novo Combo`** para cadastrar novos conjuntos da sua região/curva (salvos no `IndexedDB`).

---

### 4.5 Objeções & Crises (`Objeções`) — Resposta em 4 Blocos

1. Use a busca instantânea (ex.: `caro`, `desconto`, `atraso`, `errada`, `boleto`) ou os filtros (**`Todas`**, **`Preço`**, **`Sem Tempo`**, **`Fornecedor Fixo`**, **`Desconto`**, **`Peça Errada`**, **`Atraso`**, **`Oficina Sumiu / RAC`**).
2. Siga a leitura rápida de cima para baixo:
   1. **O que o cliente disse** (gatilho).
   2. **O que está por trás** (causa real — leia antes de responder).
   3. **Resposta Pronta** (texto seguro, sem defensiva e sem prometer o que não pode cumprir).
   4. **Contrapartida / Próximo Passo** (ex.: trocar desconto por item agregado ou acionar troca simultânea).
3. Clique em **`Copiar Resposta`** ou **`Zap`** (abre WhatsApp já preenchido com os dados da oficina selecionada, se houver).
4. Cadastre objeções recorrentes da sua praça em **`+ Nova Objeção`**.

---

### 4.6 Alinhamento & Logística (`Rotina`)

A tela possui **2 sub-abas** no topo: **`Alinhamento 5 min`** e **`Logística & Motoboys`**.

#### A) Sub-aba `Alinhamento 5 min`
1. Clique em **`Iniciar`** no cronômetro objetivo de **`05:00`** (fica âmbar com `<= 60s` e vermelho ao zerar; persiste mesmo se trocar de tela). Use **`Pausar`** ou o ícone de reinício se necessário.
2. Escolha o turno: **`Meio do Dia (Virada)`** ou **`Fim do Dia (Fechamento)`**.
3. Marque cada item do **Checklist** conforme os pontos forem validados com a equipe e motoboys.
4. Preencha o **Placar do Dia**:
   - `Meta Dia (R$)`, `Realizado (R$)`, `Ligações 10/10`, `Erros / Trocas`, `Orç. Abertos`, `Orç. Fechados`, `Venda Agreg. (%)`, `SLA Entrega (%)`.
   - Marque **`Caixa comercial conferido`** somente após bater PIX, cartão, dinheiro e baixa de motoboy.
   - Preencha os 3 campos de prioridade (**Prioridade única da tarde** no Meio do Dia; **Top 3 Oficinas das 08h15 de amanhã** no Fim do Dia).
   - *Automação:* quando não há sessão salva no dia e você importou metas do `AZ-COMMAND` hoje, `Meta Dia`, `Realizado` e `Ligações 10/10` já vêm pré-preenchidos.
5. No quadro **Reporte Automático para o Gerente (WhatsApp)**:
   - Clique em **`Salvar Sessão`** (grava no `IndexedDB` e aparece no **Histórico de Alinhamentos**).
   - Clique em **`Copiar Reporte`** e cole no grupo/contato do gerente.
   - Clique em **`JSON`** caso queira exportar apenas aquela sessão no formato `dailyHuddles` (`az-ecosystem-v1`).

#### B) Sub-aba `Logística & Motoboys`
Contém 5 protocolos interativos:
1. **`ROTEIRIZACAO`** — Checklist de Despacho Sem Erro & Roteirização.
2. **`SLA_URGENCIA`** — Protocolo SLA de Urgência (Carro no Elevador).
3. **`CRISE_PECA_ERRADA`** — Troca Expressa — Peça Errada (Gestão de Crise).
4. **`ATRASO_MOTOBOY`** — Aviso Proativo de Atraso de Motoboy.
5. **`LOGISTICA_REVERSA`** — Logística Reversa — Devolução & Garantia Limpa.

**Operação padrão a cada despacho/ocorrência:**
1. Marque todos os itens do checklist antes de liberar o motoboy ou encerrar a crise.
2. Use **`Copiar Aviso`** ou **`Zap`** para enviar a posição transparente ao cliente.
3. Ao finalizar o atendimento daquele pedido, clique em **`Zerar`** para deixar o checklist limpo para o próximo despacho.

---

### 4.7 Combo & Configurações (`Sync Combo`)

- **Configurações Gerais:** `URL do AZ-COMMAND`, `Nome da Loja ({{loja}})` e `Coordenador / Vendedor ({{coordenador}})`.
- **Importar Carteira do AZ-COMMAND:** aceita `az-command-to-playbook-*.json` (e também backups legados com `clients`), mostrando prévia de `RAC_INATIVO`, `EM_QUEDA` e `todayTargets` antes de gravar.
- **Exportar Dia para AZ-COMMAND:** escolha a data e clique em **`Exportar Dia`** → gera `az-playbook-sync-YYYY-MM-DD.json` no contrato `az-ecosystem-v1` (com `payload.calls` e `payload.huddles`).
- **Backup Completo do AZ-PLAYBOOK:**
  - **`Baixar Backup`** → exporta todas as 9 tabelas locais (`az-playbook-backup-YYYY-MM-DD.json`), incluindo scripts personalizados, templates, combos, objeções, ligações, alinhamentos, SLAs e carteira importada.
  - **`Restaurar`** → carrega um backup completo anterior (sobrescreve apenas as tabelas presentes no arquivo).
- **Restaurar Conteúdo Padrão de Fábrica (`Restaurar Seeds`):** recarrega os scripts, templates, combos, objeções e protocolos originais **sem apagar suas ligações registradas**.

---

## 5. Protocolo de Continuidade e Passagem de Bastão (Assumir no Meio do Processo)

Use este protocolo **sempre** que um operador precisar parar antes do fim do expediente (almoço, troca de turno, folga, férias, atendimento externo ou emergência).

### 5.1 Cenário A — Passagem Planejada (Troca de Turno / Almoço / Folga)

**Quem entrega o turno (5 passos — leva ~2 minutos):**
1. Abra **`Combate`** → verifique o **Radar de SLAs Ativos** e anote quantos alertas estão `ATRASADO` ou prestes a vencer.
2. Abra **`Rotina` → `Alinhamento 5 min`** → preencha o placar parcial atual e clique em **`Salvar Sessão`** (isso registra o retrato exato da hora em que você parou).
3. Abra **`Sync Combo`** → clique em **`Exportar Dia`** (`az-playbook-sync-YYYY-MM-DD.json`).
4. Ainda em **`Sync Combo`** → se o próximo operador for usar **outro aparelho**, clique em **`Baixar Backup`** (`az-playbook-backup-YYYY-MM-DD.json`) e envie o arquivo pelo WhatsApp/pasta interna segura.
5. Preencha e envie a **Mensagem de Passagem de Bastão (Seção 5.3)** no grupo interno da equipe.

**Quem assume o turno (5 passos — leva ~2 minutos):**
1. Se estiver usando **outro aparelho**, vá em **`Sync Combo` → `Restaurar`** e carregue o arquivo `az-playbook-backup-YYYY-MM-DD.json` enviado pelo colega.
2. Atualize o campo **`Coordenador / Vendedor ({{coordenador}})`** com o **seu nome** em `Sync Combo` → `Salvar Configurações`.
3. Vá em **`Combate` → Radar de SLAs Ativos** → trate **primeiro** todos os cards vermelhos (`ATRASADO`) e depois os âmbar.
4. Vá em **`10/10`** → confira o placar `X/10` e leia a lista **`Registradas Hoje`** para **não ligar repetido** para nenhuma oficina já contatada no mesmo turno.
5. Vá em **`Rotina` → `Alinhamento 5 min` → Histórico** → leia o último reporte salvo (ou a mensagem de passagem de bastão) e retome imediatamente pelas prioridades listadas.

---

### 5.2 Cenário B — Interrupção Súbita / Emergência (Operador parou sem avisar)

#### Se você assumir o **MESMO aparelho**: siga o "Raio-X em 2 Minutos"

| Ordem | Tela para Abrir | O que Verificar | Ação Imediata |
| :--- | :--- | :--- | :--- |
| **1º** | **`Combate` (Radar de SLAs)** | Cards vermelhos (`ATRASADO`) ou âmbar (`< 1 min`) | Clique em **`Zap`** e envie posição ao cliente; após atender, clique em **`Concluir`**. |
| **2º** | **`Rotina` → `Logística & Motoboys`** | Protocolos com itens parcialmente marcados (ex.: troca expressa ou atraso em andamento) | Confirme com o motoboy/balcão o status daquela entrega antes de clicar em **`Zerar`**. |
| **3º** | **`10/10` → `Registradas Hoje`** | Quais oficinas já foram ligadas hoje e as observações | Continue pelas oficinas **`RAC_INATIVO`** e **`EM_QUEDA`** que ainda **não** aparecem na lista. |
| **4º** | **`WhatsApp` → `Montador Orçamento`** | Se há rascunho ou itens de **Venda Agregada Anexada** | Pergunte/confirme se o orçamento foi enviado; se não foi, revise os dados e envie com **`Criar Alerta Follow-up 20 min`**. |
| **5º** | **`Rotina` → `Alinhamento 5 min` → Histórico** | Última sessão salva hoje (ex.: `MEIO_DIA`) | Retome a prioridade única definida e atualize o placar no fechamento do dia. |

#### Se você precisar assumir em **OUTRO aparelho** (celular quebrou/ficou sem bateria)
1. Abra `https://wallacextreme.github.io/az-playbook/` no aparelho substituto.
2. Em **`Sync Combo` → `Restaurar`**, carregue o último arquivo `az-playbook-backup-YYYY-MM-DD.json` salvo pela equipe.
3. Em seguida, se o backup for do dia anterior, importe o `az-command-to-playbook-YYYY-MM-DD.json` mais recente do `AZ-COMMAND` para trazer a carteira e metas atualizadas.
4. Avise no grupo da equipe que você assumiu a operação e peça confirmação sobre orçamentos abertos no WhatsApp da loja.

---

### 5.3 Modelo Pronto de Mensagem de Passagem de Bastão (Copiar e Colar)

```text
*PASSAGEM DE BASTÃO — AZ-PLAYBOOK*
Data / Hora: __/__/____ às __:__
Quem sai: [Seu Nome] | Quem assume: [Nome do Substituto]

1) SLAs ATIVOS NO RADAR:
• Quantidade pendente: __ (em atraso: __)
• Mais urgente: [Oficina / Peça / O que falta fazer]

2) ROTINA 10/10 & RAC:
• Progresso atual: __/10 ligações registradas
• Próximas oficinas prioritárias (não ligadas ainda):
  - [Oficina 1]
  - [Oficina 2]

3) LOGÍSTICA / CRISES EM ABERTO:
• [Nenhuma / Troca expressa ou atraso em andamento + motoboy]

4) ORÇAMENTOS QUENTES AGUARDANDO RETORNO:
• [Oficina / Peça / Valor / Horário combinado]

5) ARQUIVOS ENVIADOS:
• Exportar Dia (az-playbook-sync): [SIM / NÃO]
• Backup Completo (az-playbook-backup): [SIM / NÃO — se troca de aparelho]
```

---

### 5.4 Regra Anti-Retrabalho e Anti-Duplicidade

- **Antes de ligar para qualquer oficina:** verifique a seção **`Registradas Hoje`** em **`10/10`**.
- **Ao importar retornos no `AZ-COMMAND`:** você pode importar arquivos parciais (ex.: um no meio do dia e outro no fim do dia) com segurança — o **`AZ-COMMAND` ignora automaticamente registros duplicados** (mesma oficina + data + tipo + resultado em ligações, ou mesma data + turno em alinhamentos).
- **Atenção ao nome da oficina:** o `AZ-COMMAND` vincula ligações apenas a oficinas já existentes na carteira dele (por `clientId` ou `clientName`). Sempre selecione a oficina pelo menu **`Oficina da Carteira (AZ-COMMAND)`** em vez de digitar um apelido diferente.

---

## 6. Matriz de Troubleshooting e Contingência

| # | Problema / Sintoma | Causa Provável | Solução Passo a Passo |
| :--- | :--- | :--- | :--- |
| **1** | Sem internet no balcão/rua | Queda de rede ou dados móveis | Continue operando normalmente: os dois PWAs funcionam **100% offline** (selo `Modo Offline`). Sincronize os JSONs quando houver sinal ou envie o arquivo por Bluetooth/cabo se necessário. |
| **2** | Troquei de celular ou computador e os dados não aparecem | Os dados ficam salvos localmente no `IndexedDB` do aparelho anterior | No aparelho antigo, clique em **`Baixar Backup`** (`Sync Combo`) e envie o arquivo para o novo aparelho → clique em **`Restaurar`**. |
| **3** | Erro ao importar JSON do `AZ-COMMAND` | Arquivo errado, corrompido ou editado manualmente | Volte ao `AZ-COMMAND` → *Metas, Backup & PWA* → gere novamente **`Exportar Carteira p/ AZ-PLAYBOOK (JSON)`** e importe sem editar o arquivo. |
| **4** | No `AZ-COMMAND`, o retorno mostrou **"ignorados: X sem oficina"** | A ligação foi registrada com nome digitado diferente do cadastro no `AZ-COMMAND` | Cadastre a oficina no `AZ-COMMAND` (se for nova) ou, nas próximas ligações, selecione sempre pelo dropdown **`Oficina da Carteira (AZ-COMMAND)`**. |
| **5** | SLA ficou vermelho / `ATRASADO` e tocou aviso | Prazo de `3 min`, `20 min` ou `45 min` estourou | Prioridade imediata: abra o card no **Radar**, toque em **`Zap`**, dê posição honesta ao cliente e só clique em **`Concluir`** depois de enviar/resolver. |
| **6** | Excluí um roteiro, template, combo ou objeção por engano | Remoção acidental no card | Se tinha alterações próprias, use **`Sync Combo` → `Restaurar`**. Se for conteúdo padrão, use **`Restaurar Seeds`** (não apaga suas ligações registradas). |
| **7** | Botão **`Abrir AZ-COMMAND`** pede configuração ou não abre | URL inválida ou apagada em `Sync Combo` | Abra **`Sync Combo`**, informe `https://wallacextreme.github.io/az-command/` e clique em **`Salvar Configurações`**. |
| **8** | App parece desatualizado após nova versão publicada | Cache antigo do Service Worker | Feche todas as abas/janelas do app e reabra conectado à internet (o PWA usa atualização automática `autoUpdate`). |
| **9** | Dados sumiram ao fechar o navegador | Uso em **aba anônima / privada** ou limpeza automática do navegador | Use sempre janela normal e instale como aplicativo (PWA). Restaure o último `az-playbook-backup-*.json` salvo. |
| **10** | Fechei a aba durante a reunião de `5 min` | Navegação/troca acidental | Reabra **`Rotina` → `Alinhamento 5 min`**: o cronômetro é salvo em `localStorage` e continua marcando o tempo real decorrido. |

---

## 7. Padrões de Qualidade e Auditoria ISO (KPIs Mínimos)

| Indicador (KPI) | Meta Padrão | Onde Conferir | Frequência |
| :--- | :--- | :--- | :--- |
| **Rotina 10/10 (Ligações Ativas/RAC)** | **`>= 10` ligações/dia** (`>= 5` até 12h00) | `AZ-PLAYBOOK` (`10/10`) e `AZ-COMMAND` | Diária |
| **SLA Primeira Resposta WhatsApp** | **`<= 3 minutos`** (trava ou orçamento) | Radar de SLAs (`SLA Zap 3m`) e `AZ-COMMAND` | Tempo real / Diária |
| **Follow-up de Orçamento Aberto** | **`<= 20 minutos`** após envio | Radar de SLAs (`Follow-up 20m`) | Tempo real |
| **Duração do Alinhamento Diário** | **`<= 5 minutos`** (Meio e Fim do Dia) | Cronômetro e Histórico em `Rotina` | 2x ao dia |
| **Sincronização do Combo (`az-ecosystem-v1`)** | **1 exportação manhã + 1 retorno fechamento** | `Sync Combo` ↔ `AZ-COMMAND` | Diária |
| **Backup Completo de Segurança** | **1 arquivo/dia salvo fora do aparelho** | `Sync Combo` → `Baixar Backup` | Diária (17h30–18h00) |

### Checklist Mensal de Auditoria do Gestor
- [ ] Todos os operadores têm o **AZ-PLAYBOOK** e o **AZ-COMMAND** instalados como PWA (fora de aba anônima).
- [ ] Existe histórico de arquivos `az-playbook-backup-YYYY-MM-DD.json` arquivados em pasta segura da empresa.
- [ ] Os roteiros `10/10`, combos de **Venda Agregada** e **Objeções** foram revisados conforme as demandas reais do último mês.
- [ ] As passagens de bastão em almoço/troca de turno seguem o modelo da Seção 5.3 sem perda de SLAs.
- [ ] Os retornos diários `az-playbook-sync-YYYY-MM-DD.json` estão sendo importados no **`AZ-COMMAND`** sem acúmulo de erros/oficinas não vinculadas.
