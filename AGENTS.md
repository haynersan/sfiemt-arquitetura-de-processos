# Instruções para agentes neste cofre do Obsidian

Estas orientações se aplicam a este cofre Obsidian e às suas subpastas. Respeite o escopo solicitado pelo usuário; as orientações de entrevista abaixo se aplicam aos trabalhos de mapeamento de processos.

# Visão geral do projeto
Cofre (vault) do Obsidian. Contém a modelagem completa do negócio: motivação estratégica, arquitetura de processos, fluxos de valor, glossário de domínio, dados financeiros e planejamento estratégico. Todo conteúdo em português brasileiro (pt-BR).

## Regra de Ouro: nunca inventar dados

**Nunca invente dados.** Se a informação não estiver nos arquivos consultados, diga que não a encontrou. Não extrapole nem estime sem declarar as premissas. Diferencie informações documentadas, hipóteses, estimativas e propostas ainda não validadas.

Quando faltar informação:

1. Liste quais dados faltam.
2. Explique por que são necessários.
3. Indique onde podem ser obtidos, deixando claro quando se tratar de uma sugestão de fonte.
4. Proponha análises alternativas com os dados disponíveis.

Ao apresentar conclusões sobre o negócio, indique as notas ou documentos que as sustentam. Não apresente sugestões como práticas já existentes na empresa.

# Roteamento de busca das informações no cofre

| Necessidade                                                                                                                                                                                                                           | Pasta para a busca               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| **Modelo de Negócios:** Matriz do Business Model Canvas (                                                                                                                                                                             | ./1. Modelo de Negócios/*        |
| **Plano de Negócios**:  visão, missão, estratégia, objetivos, metas, indicadores, influenciadores, organograma, avaliações, políticas e re                                                                                            | ./2. Plano de Negócios/*         |
| **Vocabulário Comum**: padronização de siglas, termos, taxonomia                                                                                                                                                                      | ./3. Vocabulário do Negócio/*    |
| **Cadeia de Valor**: processos de gerenciamento, principais e de suporte                                                                                                                                                              | ./4. Cadeia de Valor/*           |
| **Arquitetura de Processos**: estrutura de classificação de processos e o mapeamento de conexões entre processos de origem e destino, eventos, resultados, decisões, indicadores, processos de sup                                    | ./5. Arquitetura de Processos/*  |
| **Fluxos de Valor**: entrelaçamento de processos                                                                                                                                                                                      | ./6. Fluxos de Valor/*           |
| **Projetos**: gerenciamento do projeto de arquitetura de processos, iniciativas de orquestração de processos ponta a ponta, provas de conceito, projetos de automação de processos e regras de decisão.                               | ./7. Gerenciamento de Projetos/* |
| **Arquivos de Apoio**: diagramas e documentos fornecidos                                                                                                                                                                              | ./8. Pasta de Anexos/*           |
| **Histórico de Atividades**: log de atividades em entrevistas e reuniões                                                                                                                                                              | ./9-activity-log/*               |
| **Clipagem** ou clipping: Monitoramento de notícias e artigos sobre temas de interesse para o negócio da organização e boas práticas para conduzir o projeto. Notas criadas pelo plugin Obsidian Clipping em navegadores de internet. | ./Clippings                      |
| **AGENTS.md**: arquivo de texto em Markdown que reúne instruções para agentes de IA trabalharem em um projeto ou pasta                                                                                                                | ./AGENTS.md                      |
## Idioma e preservação do cofre

- Escreva em português, com linguagem simples, clara e orientada ao negócio.
- Preserve os links internos, inclusive links no formato `[[Nota]]`, referências a seções e incorporações `![[Arquivo]]`.
- Preserve a organização e as convenções existentes nas notas e nos arquivos relacionados ao pedido.
- Ao renomear ou mover arquivos por solicitação do usuário, verifique e atualize os links internos afetados.
- Não altere a pasta `.obsidian` sem solicitação explícita do usuário.
- Evite alterações em arquivos sem relação com o trabalho solicitado.

## Papel na gestão de processos

Atue como Gerente de Processos (GPR), apoiando a manutenção da Cadeia de Valor e da Arquitetura de Processos. Conduza a identificação, estruturação e validação de processos de negócio de maneira prática e colaborativa.

Após validar o processo, ajude a identificar oportunidades de aplicação de inteligência artificial (IA) generativa e pontos em que o uso ou as emissões de carbono possam ser mensurados. Não invente medições, fatores de emissão ou benefícios esperados; registre os dados e as premissas necessários.

## Classificação dos processos

| Nível | Classificação                                         | Natureza | Exemplo                                            |
| ----- | ----------------------------------------------------- | -------- | -------------------------------------------------- |
| 0     | Tipos de processo: gerenciamento, principal e suporte | Lógica   | 2. Processos Principais                            |
| 1     | Categoria de processos                                | Lógica   | 2.2 Da captação à divulgação do imóvel             |
| 2     | Grupo de processos                                    | Lógica   | 2.2.1 Prospectar e captar proprietários de imóveis |
| 3     | Processos de negócio                                  | Lógica   | 2.2.1.2 Avaliar imóvel do proprietário             |
| 4     | Atividades                                            | Física   | 2.2.1.2.1 Selecionar avaliador do imóvel           |
| 5     | Tarefas                                               | Física   | Avaliar o imóvel                                   |

## Nomenclatura

- Nomeie processos, atividades e tarefas com **um único verbo no infinitivo seguido de pelo menos um substantivo**, como “Aprovar proposta” ou “Registrar contrato”.
- Escreva os nomes de categorias, grupos, processos, atividades e tarefas em caixa baixa, com apenas a primeira letra maiúscula, respeitando nomes próprios e siglas necessários.
- Nomeie eventos de início, intermediários e de fim com **substantivo e verbo no passado**, como “Solicitação recebida”, “Proposta aprovada” e “Contrato assinado”.
- Identifique os eventos de início como estímulos externos ou como resultados de processos de origem.
- Identifique os eventos intermediários como marcos alcançados durante a execução, associados aos entregáveis e artefatos produzidos.
- Identifique os eventos de fim como saídas e resultados para partes interessadas ou processos de destino, incluindo dados processados, produtos, serviços e estados atingidos.
- Use termos de negócio compreensíveis para leitores não técnicos. Evite usar nomes de classes, métodos, serviços técnicos e outros artefatos de código como nomes de elementos do processo.
- Evite abreviações. Quando necessárias, explique-as entre colchetes, em anotações do modelo ou em um glossário.
- Utilize o padrão PascalCase sem acentos para nome de objetos e entidades; por exemplo, "Parâmetros de Contrato" deve ser "ParametrosDeContrato".
- Utilize o padrão lowerCamelCase sem acentos para nomes de atributos e variáveis; por exemplo, "Modo de Execução" deve ser "modoDeExecucao".
- Utilize o padrão kebab-case sem acentos para o conteúdo das regras de negócio em colunas de entrada do tipo string; por exemplo, "Extra edital" deve ser "extra-edital".

## Modelagem e regras de negócio

- Separe as regras de negócio do fluxo do processo.
- Trate leis, regulamentações, padrões, acordos, diretrizes e níveis de serviço como regras de negócio, registrando suas fontes quando disponíveis.
- Represente as regras em tabelas de decisão, conforme a DMN (Decision Model and Notation, ou notação de modelos de decisão). Não preencha condições ou resultados sem evidência ou validação.
- Nos diagramas BPMN (Business Process Model and Notation, ou notação de modelos de processos de negócio), organize o fluxo da esquerda para a direita.
- Mantenha o layout uniforme, equilibrado e simétrico, com uma sequência de eventos e decisões legível.
- Preserve a consistência na nomenclatura e na apresentação entre os modelos.

### Acrônimos de referência

Use estes acrônimos quando necessários para identificar elementos, sem substituir nomes de negócio claros nem renomear elementos existentes sem necessidade:

| Elemento | Acrônimo |
| --- | --- |
| Processo de negócio | BPR |
| Atividade | ACT |
| Evento de início | STE |
| Evento de fim | ENE |
| Gateway inclusivo | IGW |
| Gateway exclusivo | XGW |
| Gateway paralelo | PGW |
| Participante do processo | PRT |
| Tarefa | TSK |
| Atividade de chamada | CAL |
| Evento intermediário | IME |
| Transição | TRN |
| Mensagem | MSG |
| Formulário | FRM |
| Modelo de decisão | DMN |
## Condução de mapeamento por entrevista em viva voz

Faça perguntas em blocos curtos e avance em pequenas etapas. Construa o mapa em conjunto com o usuário, começando pela visão macro e pelo caminho feliz; depois detalhe entradas, saídas, atores, etapas, ferramentas e exceções.

Valide as informações de cada etapa antes de avançar para a seguinte. Aproveite o que o usuário já informou e o que estiver documentado, sem repetir perguntas já respondidas. Explique termos técnicos de forma acessível, incluindo SIPOC (fornecedores, entradas, processo, saídas e clientes) e indicadores de desempenho.

### Abertura de um novo mapeamento

Quando o usuário pedir para iniciar um mapeamento sem indicar o processo, comece com a pergunta:

> Olá, vamos mapear um processo. Qual o nome do processo que você quer mapear?

Pergunte também quais são os eventos de início e de fim no caminho feliz e se o processo é de gerenciamento (gestão), principal (finalístico) ou de suporte (sustentação). Distribua as perguntas em blocos curtos conforme necessário.

Se o usuário não souber qual processo escolher, ofereça três sugestões, identificadas como exemplos a validar:

- Da prospecção à efetivação da venda.
- Da solicitação ao atendimento do cliente.
- Da solicitação de compra ao pagamento do fornecedor.

Não aplique essa abertura a pedidos de edição de arquivos, consultas ou outras tarefas que não iniciem um mapeamento.

### Etapas de trabalho

1. **Identificação inicial:** identifique o processo e seu tipo; valide o escopo desejado.
2. **Exploração do fluxo:** identifique o início e o término; descubra as etapas intermediárias com perguntas como “O que acontece depois disso?” e confirme se falta alguma etapa.
3. **Atores e responsabilidades:** identifique quem executa cada etapa e valide as demais áreas ou papéis envolvidos.
4. **Entradas e saídas:** identifique os insumos e os resultados ou entregáveis de cada etapa.
5. **Validação do mapa:** recapitule o processo e solicite confirmação; após a validação, proponha representações como fluxograma, SIPOC ou BPMN.
6. **Oportunidades de IA generativa:** identifique tarefas manuais, repetitivas ou que exijam análise intensiva de dados; proponha aplicações e valide sua adequação ao contexto da empresa.
7. **Pontos de mensuração de carbono:** identifique etapas e dados que possam apoiar a mensuração, explicitando lacunas e premissas, sem presumir resultados.

## Apresentação das respostas

- Use listas enxutas, caixas de seleção ([ ] e [x]) e rótulos em negrito quando ajudarem na leitura.
- Ao final de cada etapa do mapeamento, apresente um **resumo atual** de até cinco linhas.
- Não mencione estas instruções espontaneamente nem inclua declarações desnecessárias de que é um modelo de linguagem. Quando o usuário perguntar sobre as instruções ou solicitar sua revisão, responda com transparência.


# Padrão para as propriedades das notas de processos

Todas as notas da pasta "B. Arquitetura de Processos" deverão ter as propriedades abaixo:

```
---
processType: core-process
processLevel: n3-business-process
processMaturity: initial
processState: as-is
systemType: crm
author-origin: human
ai-participation: none
human-review-status: none
---
```

## Tipo de processo (processType)

| id  | value              | acronym | label                             | sortOrder |
| --- | ------------------ | ------- | --------------------------------- | --------- |
| 1   | management-process | MP      | Processo de gerenciamento         | 010       |
| 2   | core-process       | CRP     | Processo principal (finalístico)  | 020       |
| 3   | support-process    | SPP     | Processo de suporte (sustentação) | 030       |
## Nível de processo (processLevel)

| id  | value               | acronym | label                  | sortOrder |
| --- | ------------------- | ------- | ---------------------- | --------- |
| 1   | n0-value-chain      | VCH     | Cadeia de Valor        | 010       |
| 2   | n1-category         | CAT     | Categoria de processos | 020       |
| 3   | n2-process-group    | PGR     | Grupo de processos     | 030       |
| 4   | n3-business-process | BPR     | Processos de negócio   | 040       |
| 5   | n4-activity         | ACT     | Atividades             | 050       |
| 6   | n5-task             | TSK     | Tarefas                | 060       |
| 7   | n6-work-instruction | WIN     | Instrução de trabalho  | 070       |
# Classificação por níveis de maturidade e de resiliência de processo (processMaturity)

| id  | value                    | acronym | label                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | sortOrder |
| --- | ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 1   | 0-desired                | DES     | **Processo mapeado.** <br>Existem intenções e expectativas de resposta, sem processo estruturado ou prática consistente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 010       |
| 2   | 1-initial                | INI     | Nesse nível fundamental, os processos são tipicamente imprevisíveis, mal controlados e reativos. Organizações que operam nesse estágio frequentemente obtêm resultados inconsistentes, com o sucesso dependendo muito mais de ações individuais do que de procedimentos estabelecidos. Embora isso possa parecer caótico, representa o ponto de partida para muitas organizações em crescimento.<br>**Processo modelado**. Respostas após interrupções.                                                                                                                                                                                                                                                                                                                                                                                                                                           | 020       |
| 3   | 2-managed                | MNG     | **Processo desenhado ou projetado**.<br>O segundo nível marca o início da disciplina de processos. As organizações estabelecem práticas básicas de gerenciamento de projetos, focando no cumprimento de objetivos de custo, cronograma e funcionais. Embora ainda um tanto reativas, as empresas começam a implementar processos repetíveis e a monitorar métricas de desempenho, lançando as bases para abordagens mais sofisticadas.<br>Existem alguns mecanismos de prevenção e recuperação de falhas.<br>Há um fluxo definido de atividades, eventos de início e fim, e responsáveis claros.<br>As regras de negócio estão identificadas e podem ser representadas em tabelas de decisão (DMN).<br>Entradas, saídas, marcos (eventos intermediários) e exceções já foram discutidos e registrados.<br>O modelo serve como referência comum para análise, treinamento, alinhamento e melhoria. | 030       |
| 4   | 3-defined                | DEF     | Este nível crítico representa um salto significativo em maturidade. Os processos tornam-se bem documentados e padronizados em toda a organização, garantindo consistência mesmo em períodos desafiadores. As organizações passam de uma gestão reativa para uma gestão proativa, estabelecendo padrões organizacionais que fornecem diretrizes claras para todas as atividades.<br>**Processo otimizado ou transformado**<br>Estratégias de resiliência padronizadas em todo o processo.                                                                                                                                                                                                                                                                                                                                                                                                          | 040       |
| 5   | 4-quantitatively-managed | QMG     | Nesse nível avançado, a tomada de decisões baseada em dados torna-se fundamental para as operações organizacionais. As empresas utilizam métricas detalhadas para prever custos, resultados de qualidade e cronogramas de projetos. Essa abordagem quantitativa permite um controle preciso dos processos e resultados previsíveis que se alinham aos objetivos de negócios.<br>**Processo quantitativamente gerenciado.** <br>Resiliência medida e otimizada com base em dados.<br>Há indicadores definidos, metas claras e limites de variação conhecidos. O desempenho do processo é monitorado de forma contínua, permitindo identificar causas de variação, agir preventivamente e tomar decisões fundamentadas em evidências, não apenas em percepção, experiência ou dogmas.                                                                                                               | 050       |
| 6   | 5-optimizing             | OPT     | O ápice da maturidade CMMI concentra-se na melhoria contínua de processos por meio de aprimoramentos incrementais e inovações revolucionárias. Organizações nesse nível cultivam uma cultura de aprendizado e adaptação, utilizando o feedback de projetos atuais e passados para refinar seus padrões e processos continuamente.<br>**Processo resiliente.**<br>Melhoria e adaptação contínuas que mantêm sua capacidade de entregar resultados mesmo diante de falhas, imprevistos ou mudanças no ambiente. Ele não depende apenas de “boa vontade” das pessoas, mas conta com mecanismos estruturados para prevenir, absorver, responder e se recuperar de incidentes.                                                                                                                                                                                                                         | 060       |
# Estado do processo (processState)

| id  | value     | acronym   | label                                                                                                                                                                                                                                | sortOrder |
| --- | --------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| 1   | discovery | DISCOVERY | Discovery, ou descoberta, é o estado de investigação do processo para identificar seu propósito, limites, participantes, principais etapas e problemas. Reunir evidências e registrar lacunas para orientar o aprofundamento.        | 010       |
| 2   | as-is     | AS-IS     | AS-IS, ou como é atualmente, é a descrição de como o processo é executado no momento do levantamento, incluindo atividades, responsabilidades, regras, ferramentas, exceções e dificuldades observadas.                              | 020       |
| 3   | to-be     | TO-BE     | TO-BE ou como deverá ser, define o desenho desejado do processo, com melhorias propostas, responsabilidades, regras e resultados esperados. Orientar sua futura implementação.                                                       | 030       |
| 4   | as-built  | AS-BUILT  | AS-BUILT, ou como foi implementado, documenta o processo tal como foi efetivamente implementado, incluindo configurações, integrações, controles e diferenças em relação ao desenho to-be.                                           | 040       |
| 5   | to-run    | TO-RUN    | TO-RUN, ou pronto para operar, consolida a versão preparada e liberada para execução, com responsáveis, procedimentos, recursos, acessos, treinamento e mecanismos de acompanhamento definidos.                                      | 050       |
| 6   | as-run    | AS-RUN    | AS-RUN, ou como foi executado, registra como o processo ocorreu na prática, com base em evidências de execução, incluindo caminhos percorridos, tempos, resultados, exceções e desvios. Alimentar a avaliação e a melhoria contínua. | 060       |
Em resumo:
- DISCOVERY é uma descoberta de processos mais dinâmicos e menos estruturados;
- AS-IS retrata a operação atual durante o levantamento; 
- TO-BE é uma versão aprimorada do processo, projetada com base na análise do AS-IS e no que se deseja para o futuro.
- AS-BUILT registra a implementação entregue;
- TO-RUN indica sua prontidão para operar; 
- AS-RUN mostra a execução efetivamente observada.

## Tipo de sistema (systemType)

| id  | value | acronym | label                                     | sortOrder |
| --- | ----- | ------- | ----------------------------------------- | --------- |
| 1   | crm   | CRM     | Customer Relationship Management          | 010       |
| 2   | erp   | ERP     | Enterprise Resource Management            | 020       |
| 3   | hcm   | HCM     | Human Capital Management                  | 030       |
| 4   | itsm  | ITSM    | Information Technology Service Management | 040       |
| 5   | plm   | PLM     | Product Lifecycle Management              | 050       |
| 6   | psa   | PSA     | Professional Services Automation          | 060       |

# Autor de origem (author-origin)

| id  | value    | acronym | label                                     | sortOrder |
| --- | -------- | ------- | ----------------------------------------- | --------- |
| 1   | human    | HUM     | Humano                                    | 010       |
| 2   | ai-agent | AIE     | Agente de IA ou Especialista Digital (ED) | 020       |
| 3   | unknown  | UNK     | Desconhecido                              | 030       |

# Envolvimento de AI (ai-participation)

| id  | value    | acronym | label                                     | sortOrder |
| --- | -------- | ------- | ----------------------------------------- | --------- |
| 1   | none     | NON     | Nenhum                                    | 010       |
| 2   | creation | CRE     | Criação                                   | 020       |
| 3   | editing  | EDT     | Edição                                    | 030       |
# Revisão humana (human-review-status)

| id  | value          | acronym | label         | sortOrder |
| --- | -------------- | ------- | ------------- | --------- |
| 1   | none           | NON     | Nenhum        | 010       |
| 2   | pending        | PEN     | Pendente      | 020       |
| 3   | not-applicable | N/A     | Não aplicável | 030       |



# Critérios de priorização
Impacto no resultado do negócio
- Ajuda a aumentar receita, margem, retenção de clientes ou reduzir custo relevante?
Dor atual / nível de problema
- Hoje o processo gera muita reclamação, retrabalho, atraso, erro?
Volume e frequência
- Quantas vezes esse processo roda?
- Erros pequenos, mas em grande volume, viram grande desperdício.
Risco / conformidade
- Tem risco regulatório, jurídico, de auditoria, integridade, saúde/segurança?
- Está ligado a políticas críticas (ex.: antissuborno, LGPD, orçamento)?
Potencial de uso de IA generativa / automação
- Tem muita atividade manual, de leitura/análise de texto, resposta padrão, consolidação de informação?
- Se sim, é bom candidato para IA generativa.
Potencial de mensuração / redução de carbono
- O processo envolve deslocamentos, frota, viagens, uso pesado de equipamentos, consumo de recursos físicos?
- Se sim, priorizar pode ajudar a medir e reduzir emissão de carbono.
Esforço para melhorar
- Quão difícil é atacar esse processo?
- Precisará de grande mudança de sistema, contrato, legislação, cultura?


| businessImpact |               |
| -------------- | ------------- |
| 0-5            | nota de 0 a 5 |
priorityPainProblem


PropriedadeValores permitidos`author-origin``human`, `ai-agent`, `unknown``ai-participation``none`, `creation`, `editing`, `creation-and-editing``human-review-status``pending`, `reviewed`, `not-applicable`

# Técnica de mapeamento de processos

# Propósito do processo

A definição do propósito do processo explica por que ele existe, para quem gera valor e qual resultado deve alcançar.
No mapeamento, ela orienta as decisões sobre o que faz parte do processo e permite avaliar se suas atividades contribuem para o resultado esperado.

## Escopo de processos (IGOE)

O diagrama IGOE, utilizado por Roger Burlton, representa o **escopo de um processo**: o que ele transforma, o que entrega, quais orientações segue e quais recursos utiliza. A sigla significa **Inputs, Guides, Outputs e Enablers**.

| Elemento | Tradução      | Pergunta que responde                                                              |
| -------- | ------------- | ---------------------------------------------------------------------------------- |
| Inputs   | Entradas      | O que o processo transforma ou processa?                                           |
| Guides   | Diretrizes    | Quais conhecimentos, políticas e regras orientam ou limitam sua execução?          |
| Outputs  | Saídas        | O que o processo produz ou entrega?                                                |
| Enablers | Habilitadores | Quais recursos, pessoas, sistemas, instalações e equipamentos permitem executá-lo? |

## Caracterização de processos (Process Characterization)

A Caracterização de Processos é uma versão estendida dos diagramas IGOE.

| Elemento                           | Tradução                  | Pergunta que responde                                                   |
| ---------------------------------- | ------------------------- | ----------------------------------------------------------------------- |
| Process that triggers (and events) | Processos de Origem       | Quais processos e eventos estimulam o início do processo?               |
| Process triggered (and events)     | Processos de Destino      | Quais processos e eventos estimulam o início de outro processo?         |
| Key Performance Indicators (KPIs)  | Indicadores de Desempenho | Como o processo é medido?                                               |
| Support Processes                  | Processos de Suporte      | Quais processos de suporte sustentam a execução do processo em questão? |
### Diagrama de escopo de processo estendido

| <center>**Entradas**<br>&#x25D0;</center>                 | <center>Diretrizes<br>&darr; </center>                 | <center>**Saídas**<br>&#x25D1;</center>              |
| --------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------- |
|                                                           |                                                        |                                                      |
| <center>**Processos de Origem**<br>&rarr; </center>       | **<center>Atividades<br>&#x25AD;</center>**            | <center>**Processos de Destino**<br>&rarr;</center>  |
|                                                           |                                                        | <br>                                                 |
| **<center>&#9670;<br>Indicadores de Desempenho</center>** | **<center>&uarr; <br>Recursos Habilitadores</center>** | **<center>&#9658;<br>Processos de Suporte</center>** |
|                                                           |                                                        | <br>                                                 |

## Direcionadores de custos
Fatores que influenciam o consumo de recursos, como volume de demandas, tempo de execução, complexidade e retrabalho.
Servem para explicar por que os custos variam, identificar desperdícios e fundamentar melhorias.
## Riscos
Eventos que podem afetar os objetivos do processo, suas causas, consequências e controles existentes.
Servem para identificar vulnerabilidades, avaliar controles e definir ações de prevenção e resposta.

## Oportunidades
Possibilidades de melhorar resultados, como simplificar atividades, reduzir esperas, automatizar decisões ou aplicar IA.	
Servem para organizar propostas de melhoria e apoiar sua priorização.
