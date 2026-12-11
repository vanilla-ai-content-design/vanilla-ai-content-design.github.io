Uma taxonomia de erros em inteligência artificial é uma estrutura de classificação que permite identificar, categorizar, mensurar e investigar comportamentos inadequados em sistemas de IA.

&#x20;Seu desenvolvimento envolve conhecimentos de linguística computacional, AI content design, engenharia de IA, arquitetura conversacional e avaliação de modelos de linguagem.

Quando trabalhamos com inteligência artificial, especialmente com modelos de linguagem, identificar que uma resposta está incorreta não é suficiente. Precisamos compreender em qual dimensão ocorreu o erro, como ele se manifesta, quais são suas possíveis causas e quais intervenções podem reduzir sua incidência.

Sem uma estrutura padronizada de classificação, avaliações se tornam subjetivas, diagnósticos são imprecisos e intervenções técnicas podem ser direcionadas para componentes da arquitetura que sequer originaram o problema.

**Nem todo erro apresentado por uma inteligência artificial é um erro do modelo de linguagem.**

---

### O que é uma taxonomia de erros em IA?

Uma taxonomia de erros é um sistema de organização e classificação de falhas a partir de critérios previamente definidos.

Em sistemas de inteligência artificial, essa estrutura permite estabelecer uma linguagem comum entre diferentes áreas, padronizar processos de avaliação, identificar padrões de comportamento e transformar problemas qualitativos em dados mensuráveis.

Entretanto, desenvolver uma taxonomia não significa simplesmente criar uma lista de tudo aquilo que uma IA pode fazer de errado. É necessário estabelecer relações hierárquicas, delimitar categorias, definir critérios de classificação e compreender a arquitetura na qual esses erros ocorrem.

Uma boa taxonomia deve ser suficientemente abrangente para contemplar diferentes manifestações de falhas, mas suficientemente específica para orientar intervenções.

---

### 1. Identifique as dimensões de erro

O primeiro passo é estabelecer categorias macro que representem as diferentes dimensões de funcionamento do sistema.

Em sistemas generativos e conversacionais, podemos considerar:



- **Erros linguísticos:** inadequações sintáticas, morfológicas, ortográficas, lexicais e terminológicas.
- **Erros semânticos:** interpretação incorreta de significados, ambiguidades não resolvidas, contradições e distorções semânticas.
- **Erros pragmáticos:** interpretação incorreta de intenções, implicaturas, pressuposições e atos de fala.
- **Erros contextuais:** perda de contexto, resolução incorreta de correferências e inconsistência entre turnos conversacionais.
- **Erros factuais:** informações incorretas, afirmações inventadas, desatualização e atribuição indevida de informações.
- **Erros de recuperação:** recuperação incompleta, irrelevante ou inadequada de informações.
- **Erros de raciocínio:** inferências inválidas, generalizações indevidas e inconsistências lógicas.
- **Erros instrucionais:** descumprimento de instruções, restrições, regras de negócio e critérios de resposta.
- **Erros conversacionais:** redundância, repetição, respostas excessivamente genéricas e quebra de continuidade.
- **Erros sociolinguísticos:** inadequação de registro, vieses, incompatibilidade cultural e linguagem discriminatória.
- **Erros de segurança:** exposição de informações sensíveis, violações de políticas e geração de conteúdo prejudicial.
- **Erros operacionais:** falhas de integração, orquestração, acionamento de ferramentas e execução de tarefas.



Essas categorias não são universais. Cada sistema deve ter uma estrutura compatível com sua finalidade, arquitetura, domínio de conhecimento e nível de risco.

---

### 2. Diferencie a manifestação do erro de sua causa raiz

Um dos equívocos mais comuns na avaliação de sistemas de inteligência artificial é atribuir ao modelo de linguagem todas as falhas identificadas na resposta final.

Imagine um sistema baseado em retrieval augmented generation (RAG) que apresenta uma informação incorreta sobre determinada política de reembolso.

Essa falha pode ter diferentes origens:



- A base de conhecimento contém informações desatualizadas.
- O mecanismo de recuperação selecionou documentos irrelevantes.
- O processo de segmentação dos documentos comprometeu a integridade semântica da informação.
- O sistema interpretou incorretamente a intenção da pessoa usuária.
- O prompt não estabeleceu critérios suficientes de fundamentação.
- O modelo recebeu a informação correta, mas produziu uma síntese inadequada.



Em todos esses cenários, a manifestação observada pode ser semelhante, embora as causas e as estratégias de correção sejam completamente diferentes.

Por isso, uma taxonomia deve distinguir pelo menos cinco dimensões:



- Failure mode: como a falha se manifesta.
- Root cause: qual é sua causa raiz, quando identificada.
- Failure point: em qual componente da arquitetura ocorreu a falha.
- Impact: quais são suas consequências.
- Mitigation: quais intervenções podem reduzir ou corrigir o problema.



Essa distinção evita que ajustes de prompts sejam tratados como solução universal para problemas que, frequentemente, pertencem a outras camadas da arquitetura.

---

### 3. Desenvolva uma estrutura hierárquica

Uma taxonomia precisa permitir diferentes níveis de granularidade.

É possível estabelecer uma categoria macro para erros pragmáticos e, posteriormente, subdividi-la em categorias mais específicas:

PRG.01: classificação incorreta de intenção.

PRG.02: falha na interpretação de implicaturas.

PRG.03: pressuposição indevida.

PRG.04: interpretação excessivamente literal.

PRG.05: identificação incorreta de atos de fala.

PRG.06: falha na identificação de pedidos indiretos.

O mesmo princípio pode ser aplicado às demais dimensões.

A atribuição de identificadores únicos facilita a rastreabilidade, a construção de datasets de avaliação, a integração com ferramentas de monitoramento e a comunicação entre diferentes equipes.

Entretanto, a granularidade precisa ter uma finalidade operacional. Criar dezenas de subcategorias que não podem ser distinguidas consistentemente durante a avaliação compromete a confiabilidade da classificação.

**Uma categoria só deve existir quando representa uma distinção relevante para o diagnóstico, a avaliação ou a intervenção.**

---

### 4. Construa categorias a partir de evidências

Existem duas abordagens principais para o desenvolvimento de uma taxonomia.

A abordagem dedutiva, conhecida como top-down, parte de conhecimentos teóricos, requisitos funcionais, riscos conhecidos e comportamentos esperados.

A abordagem indutiva, conhecida como bottom-up, parte da observação de falhas reais, identificando padrões recorrentes que posteriormente serão agrupados em categorias.

A combinação dessas duas abordagens permite construir uma taxonomia fundamentada teoricamente e validada empiricamente.

Esse processo pode envolver:



- Coleta de interações reais, logs, feedbacks e casos de teste.
- Anotação inicial dos comportamentos inadequados.
- Identificação de padrões recorrentes.
- Agrupamento de falhas semanticamente relacionadas.
- Definição de categorias e subcategorias.
- Identificação de sobreposições e lacunas.
- Validação com diferentes pessoas avaliadoras.
- Refinamento e versionamento da estrutura.



Também é importante considerar que determinados erros só se manifestam em condições específicas, como conversas extensas, entradas ambíguas, mudanças de intenção, solicitações compostas ou interações que dependem de informações fornecidas em turnos anteriores.

Uma taxonomia construída exclusivamente a partir de perguntas isoladas dificilmente representará toda a complexidade de um sistema conversacional.

---

### 5. Estabeleça critérios objetivos de classificação

Nomear uma categoria não é suficiente. É necessário definir precisamente quais comportamentos pertencem a ela.

Cada categoria deve contar com uma documentação que contemple:



- Identificador.
- Nome.
- Definição operacional.
- Critérios de inclusão.
- Critérios de exclusão.
- Exemplos positivos e negativos de classificação.
- Comportamento esperado.
- Relação com outras categorias.
- Orientações para avaliação.



Consideremos a categoria de respostas excessivamente genéricas.

**Definição:** resposta que apresenta informações amplas ou superficiais, desconsiderando especificidades relevantes disponíveis na entrada ou no contexto.

**Critério de inclusão:** o sistema tinha informações suficientes para produzir uma resposta específica, mas apresentou orientações genéricas.

**Critério de exclusão:** a entrada não fornecia informações suficientes para uma resposta específica e o sistema comunicou adequadamente essa limitação.

Essa diferenciação é essencial porque uma resposta genérica não representa, necessariamente, um erro. Em determinados contextos, pode ser justamente o comportamento mais adequado.

A classificação deve considerar não apenas o conteúdo produzido, mas também as informações disponíveis, as restrições do sistema e a finalidade da interação.

---

### 6. Considere a natureza multidimensional das falhas

Uma mesma resposta pode apresentar simultaneamente erros semânticos, pragmáticos, contextuais e factuais.

Por exemplo, um sistema pode interpretar incorretamente a intenção de uma pessoa, recuperar documentos inadequados e, posteriormente, produzir uma resposta sem fundamentação.

Classificar essa interação em uma única categoria eliminaria informações relevantes para o diagnóstico.

Por isso, sistemas de anotação multirrótulo (multi-label annotation) podem ser mais adequados para determinadas arquiteturas.

Essa abordagem permite registrar um erro principal, erros secundários, possíveis causas, componentes envolvidos e consequências observadas.

Também possibilita investigar relações entre diferentes categorias e identificar padrões de propagação de falhas.

Um erro pragmático, por exemplo, pode desencadear uma falha de recuperação que, posteriormente, compromete a fundamentação factual da resposta.

Compreender essas relações é tão importante quanto identificar os erros individualmente.

---

### 7. Defina níveis de severidade

Nem todo erro tem o mesmo impacto. A frequência de uma falha também não determina, isoladamente, sua prioridade.

Uma classificação de severidade pode considerar cinco níveis:



- S0: desvio informativo ou estilístico, sem prejuízo funcional.
- S1: impacto baixo na clareza ou apresentação da informação.
- S2: comprometimento parcial da compreensão ou execução da tarefa.
- S3: comprometimento significativo da tarefa ou indução a decisões incorretas.
- S4: risco crítico à segurança, privacidade, saúde ou integridade.



Esses níveis precisam ser adaptados ao domínio de aplicação.

Uma informação factual incorreta em uma recomendação de entretenimento não apresenta as mesmas consequências de uma informação incorreta em um sistema jurídico, financeiro ou médico.

A priorização deve considerar severidade, frequência, abrangência, possibilidade de recuperação e consequências para as pessoas que interagem com o sistema.

---

### 8. Valide a consistência das anotações

Uma taxonomia não é confiável simplesmente porque suas categorias estão bem documentadas.

É necessário verificar se diferentes pessoas avaliadoras conseguem interpretar os mesmos critérios e classificar comportamentos semelhantes de maneira consistente.

Esse processo pode envolver rodadas independentes de anotação, sessões de calibração, análise de divergências e revisão das definições operacionais.

Métodos estatísticos, como Cohen's kappa e Krippendorff's alpha, podem contribuir para mensurar a concordância entre avaliadores, dependendo da quantidade de participantes e da estrutura das anotações.

Quando uma categoria apresenta baixa concordância, é necessário investigar se existe ambiguidade em sua definição, sobreposição com outras categorias ou insuficiência de exemplos.

A divergência entre avaliadores também é um dado relevante para o aprimoramento da própria taxonomia.

---

### 9. Transforme a classificação em indicadores de desempenho

Uma vez estruturada e validada, a taxonomia permite transformar avaliações qualitativas em indicadores quantitativos.

Entre as métricas que podem ser acompanhadas estão:



- Taxa de erro por categoria.
- Incidência de erros críticos.
- Taxa de recorrência.
- Taxa de regressão.
- Taxa de correção.
- Distribuição de severidade.
- Concordância entre avaliadores.
- Cobertura taxonômica.
- Distribuição de falhas por componente da arquitetura.



Esses indicadores permitem comparar versões de modelos, avaliar alterações de prompts, identificar problemas em bases de conhecimento e mensurar os resultados de intervenções.

Entretanto, comparações exigem critérios consistentes de avaliação, conjuntos de testes comparáveis e denominadores claramente definidos.

Não basta afirmar que determinada categoria apresentou uma redução de 30% sem compreender as condições nas quais essa redução foi mensurada.

---

### 10. Relacione os erros a estratégias de mitigação

Uma taxonomia não deve funcionar apenas como um inventário de falhas. Ela precisa contribuir diretamente para o desenvolvimento e a evolução do sistema.

Erros de interpretação pragmática podem exigir exemplos contrastivos, refinamento da classificação de intenções e estratégias de desambiguação.

Erros de recuperação podem demandar intervenções em chunking, embeddings, metadados, mecanismos de busca e reranking.

Erros contextuais podem indicar a necessidade de revisar estratégias de context engineering, gerenciamento de memória e resolução de referências.

Erros terminológicos podem demandar glossários, ontologias e mecanismos de governança de conteúdo.

Erros instrucionais podem exigir revisão da hierarquia de instruções, validação de outputs e implementação de guardrails.

Cada intervenção deve ser tratada como uma hipótese a ser testada, e não como uma solução automaticamente associada à categoria identificada.

O objetivo é estabelecer um ciclo contínuo de coleta, anotação, classificação, diagnóstico, mitigação e reavaliação.

---

### O papel da linguística computacional no desenvolvimento de taxonomias

A linguística computacional oferece uma fundamentação especialmente relevante para a classificação de erros em sistemas de inteligência artificial.

Conceitos como polissemia, dêixis, correferência, implicatura, pressuposição, ambiguidade lexical, coerência discursiva e atos de fala permitem identificar fenômenos que poderiam ser classificados genericamente como problemas de geração.

Uma IA pode produzir uma resposta gramaticalmente correta, semanticamente coerente e factualmente precisa, mas completamente inadequada à intenção comunicativa de quem iniciou a interação.

Nesse caso, não estamos necessariamente diante de um problema factual ou de geração textual. Podemos estar diante de uma falha pragmática.

É nessa intersecção entre linguística computacional, AI Content Design, engenharia de IA e avaliação de modelos que conseguimos transformar fenômenos linguísticos complexos em critérios estruturados, mensuráveis e operacionalizáveis.

---

### Taxonomia também é governança de IA

Uma taxonomia de erros não deve ser um documento estático, desenvolvido exclusivamente durante a implementação de um sistema.

Ela precisa acompanhar a evolução dos modelos, das arquiteturas, das funcionalidades, das bases de conhecimento e dos comportamentos das pessoas que interagem com a tecnologia.

Isso implica estabelecer processos de governança, versionamento, manutenção, criação e descontinuação de categorias, além de integrar a taxonomia aos datasets de avaliação, testes de regressão, bibliotecas de prompts e critérios de qualidade.

Mais do que classificar erros, estamos construindo uma infraestrutura de conhecimento sobre o comportamento do sistema.

Quando conseguimos identificar como uma inteligência artificial falha, compreender as relações entre diferentes falhas e transformar essas informações em intervenções verificáveis, deixamos de operar exclusivamente de maneira reativa.

Passamos a desenvolver sistemas com maior previsibilidade, rastreabilidade e capacidade de evolução.

**A maturidade de uma operação de inteligência artificial não está apenas em sua capacidade de produzir respostas corretas, mas também em sua capacidade de identificar, compreender, classificar e corrigir os próprios erros.**

Afinal, antes de desenvolvermos sistemas de inteligência artificial mais precisos, precisamos desenvolver uma linguagem suficientemente precisa para descrever como eles falham.