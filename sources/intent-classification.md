A classificação de intenções, dos modelos tradicionais aos LLMs (large language models), é um dos principais mecanismos que permite à inteligência artificial interpretar o que uma pessoa deseja comunicar, identificar suas necessidades e direcionar uma interação para a resposta ou ação mais adequada.

Essa tecnologia está presente em chatbots, assistentes virtuais, sistemas de atendimento, agentes de IA, mecanismos de busca e diversas outras experiências conversacionais.

Embora os modelos de linguagem tenham ampliado significativamente nossa capacidade de interpretar a linguagem humana, compreender uma intenção continua sendo um desafio técnico, linguístico e contextual.

E é justamente nesse ponto que profissionais de Content Design podem contribuir.

---

### O que é uma intenção?

Uma intenção, também conhecida como intent, representa o objetivo comunicativo de uma pessoa durante uma interação.

Imagine que 5 pessoas entrem em contato com uma instituição financeira:



- "Quero cancelar meu cartão."
- "Não quero mais esse cartão."
- "Como faço para encerrar meu cartão?"
- "Gostaria de deixar de ter esse cartão."
- "Podem cancelar meu cartão, por favor?"



Embora as construções linguísticas sejam diferentes, todas podem representar uma mesma intenção: cancelar_cartao.

A classificação de intenções permite que o sistema reconheça esse objetivo independentemente das variações na maneira de expressá-lo.

O desafio começa quando percebemos que a comunicação humana raramente é tão objetiva.

Uma pessoa também pode dizer:

"Cansei de pagar anuidade por um cartão que nem uso."

Nesse caso, ela quer cancelar o cartão, negociar a anuidade, conhecer outro produto ou simplesmente registrar uma insatisfação?

É essa complexidade que torna a classificação de intenções muito mais do que uma atividade de reconhecimento de palavras.

---

### 1. A classificação baseada em regras

Uma das abordagens tradicionais consiste na criação de regras explícitas para identificar padrões linguísticos.

Essas regras podem considerar palavras-chave, expressões, combinações de termos e expressões regulares, também conhecidas como RegEx.

Por exemplo:



- Presença de "cancelar" e "cartão": cancelar_cartao
- Presença de "segunda via" e "fatura": emitir_fatura
- Presença de "esqueci" e "senha": recuperar_senha



Essa abordagem é relativamente previsível, auditável e eficiente em cenários bem delimitados.

Entretanto, apresenta limitações quando encontra variações linguísticas que não foram previstas.

Considere estas duas frases:

"Quero cancelar meu cartão." e "Não quero cancelar meu cartão."

Um sistema baseado exclusivamente na presença das palavras "cancelar" e "cartão" poderia classificar ambas da mesma maneira, ignorando que a segunda expressa uma negação.

É possível criar regras adicionais para contemplar esse comportamento, mas, conforme a complexidade da linguagem aumenta, a manutenção dessas regras também se torna mais trabalhosa.

---

### 2. A classificação com machine learning tradicional

Com os modelos tradicionais de machine learning, os sistemas passaram a aprender padrões a partir de exemplos previamente classificados.

Em vez de programar manualmente todas as combinações possíveis de palavras, as equipes fornecem conjuntos de frases associados a determinadas intenções.

Um conjunto de treinamento poderia conter:

**Intenção: recuperar_senha**



- "Esqueci minha senha."
- "Não lembro minha senha."
- "Preciso trocar minha senha."
- "Como recupero meu acesso?"



**Intenção: acompanhar_pedido**



- "Onde está minha encomenda?"
- "Meu pedido já saiu?"
- "Quero rastrear minha compra."
- "Quando meu produto chega?"



A partir desses exemplos, algoritmos como naive bayes, regressão logística e support vector machines (SVM) podem aprender padrões que ajudam a classificar novas entradas.

Técnicas como bag of words e TF IDF também podem transformar textos em representações numéricas que esses algoritmos conseguem processar.

O sistema deixa de depender exclusivamente de regras explícitas e passa a trabalhar com padrões aprendidos.

Porém, a qualidade da classificação depende diretamente da qualidade, da diversidade e da representatividade dos dados de treinamento.

Se todas as frases de treinamento forem excessivamente formais, por exemplo, o sistema poderá apresentar dificuldades diante de abreviações, regionalismos, erros ortográficos e construções informais.

---

### 3. A evolução para modelos de linguagem contextuais

Com o avanço do deep learning e das arquiteturas baseadas em Transformers, modelos como BERT ampliaram a capacidade de representar palavras considerando o contexto em que aparecem.

Essa evolução é particularmente importante porque uma mesma palavra pode assumir significados diferentes dependendo da frase.

Observe:

"Quero bloquear meu cartão."

"Meu cartão foi bloqueado."

"Quero desbloquear meu cartão."

"Quero saber por que meu cartão foi bloqueado."

As 4 frases compartilham elementos linguísticos semelhantes, mas representam necessidades distintas.

Um modelo contextual consegue aprender relações mais complexas entre palavras e identificar diferenças semânticas que abordagens mais simples podem não capturar adequadamente.

Isso não significa que esses modelos sejam infalíveis. Eles ainda dependem de dados, configuração, avaliação e adaptação ao domínio em que operam.

---

### 4. A classificação de intenções com LLMs

Os large language models ampliaram as possibilidades de classificação ao combinar conhecimento linguístico, interpretação semântica e processamento de contexto.

Em muitos cenários, um LLM pode classificar uma intenção sem precisar passar por um treinamento supervisionado específico para aquela tarefa.

Isso pode acontecer por meio de diferentes estratégias:



- **Zero shot classification:** classificação a partir da descrição da tarefa e das categorias disponíveis, sem exemplos demonstrativos no prompt.
- **Few shot classification:** classificação orientada por um pequeno conjunto de exemplos inseridos no prompt.
- **Fine tuning:** adaptação do modelo por meio de treinamento adicional com dados específicos.
- **Classificação semântica com embeddings:** comparação entre representações vetoriais de frases e intenções para identificar proximidade de significado, sem necessariamente depender de geração de texto.



Imagine a seguinte mensagem:

"Fiz uma compra ontem, mas percebi que coloquei o endereço antigo. Ainda dá tempo de mudar?"

Mesmo sem encontrar uma expressão explícita como "alterar endereço de entrega", um LLM pode identificar que a necessidade está relacionada à atualização do endereço de um pedido existente.

Além disso, pode extrair informações complementares:



- Intenção: alterar_endereco_entrega
- Contexto: pedido já efetuado
- Referência temporal: ontem
- Condição: possibilidade de alteração antes do envio
- Informação necessária: identificação do pedido



A classificação deixa de ser apenas a associação entre uma frase e uma categoria. Ela pode fazer parte de uma interpretação mais ampla da necessidade apresentada.

---

### 5. Uma mensagem pode conter várias intenções

Um dos grandes desafios das experiências conversacionais é que as pessoas não organizam naturalmente suas necessidades em categorias isoladas.

Imagine alguém entrando em contato com uma companhia aérea:

"Preciso remarcar meu voo, quero saber se vou pagar alguma taxa e gostaria de aproveitar para adicionar uma bagagem."

Temos, pelo menos, três intenções:



- remarcar_voo
- consultar_taxa_remarcacao
- adicionar_bagagem



Um classificador que admite apenas uma intenção por mensagem pode ignorar parte dessas necessidades.

Um sistema preparado para classificação multirrótulo, também conhecida como multi label classification, pode identificar múltiplas intenções e encaminhá-las para um mecanismo responsável por organizar a interação.

Nesse exemplo, a sequência das ações também importa.

Adicionar uma bagagem antes de confirmar a remarcação pode gerar retrabalho ou complicações operacionais.

Portanto, identificar intenções não é suficiente. É necessário compreender suas relações, dependências e prioridades.

### 6. Nem toda intenção está explícita na linguagem

Observe a seguinte mensagem enviada a um banco:

"Tem uma compra de R$ 350 na minha fatura que eu nunca fiz."

A pessoa não disse que deseja contestar uma compra. Também não pediu o bloqueio do cartão.

Apesar de que existem necessidades implícitas relacionadas à segurança financeira, à identificação da transação e à possibilidade de fraude.

Uma classificação superficial poderia encaminhar essa interação para consultar_fatura. Uma classificação mais contextual poderia reconhecer compra_nao_reconhecida como a intenção principal.

Ainda assim, reconhecer uma possível fraude não significa que o sistema deva executar automaticamente qualquer ação.

Existe uma diferença fundamental entre:



- Interpretar o que uma pessoa comunica.
- Inferir o que ela pode precisar.
- Determinar quais ações são permitidas.
- Executar uma ação mediante autorização.



Essa distinção é especialmente importante em sistemas financeiros, jurídicos, médicos e em outros contextos sensíveis. Compreender uma intenção não equivale a receber autorização para agir.

---

### 7. O problema das intenções semanticamente semelhantes

Imagine uma taxonomia com as seguintes categorias:



- cancelar_compra
- cancelar_pedido
- pedir_reembolso
- contestar_pagamento
- devolver_produto



Todas pertencem a um universo semântico semelhante, mas podem acionar processos operacionais completamente diferentes.

Agora, observe a frase:

"Não quero mais esse produto. Quero meu dinheiro de volta."

Qual é a classificação correta?

A resposta depende de informações que ainda não estão disponíveis.

O produto já foi entregue? O pagamento foi confirmado? A compra foi reconhecida? Existe um processo de devolução em andamento?

Nesse cenário, o problema não está necessariamente na capacidade do modelo de interpretar a linguagem, mas na insuficiência de informações para determinar a classificação adequada.

Uma experiência conversacional bem construída precisa reconhecer essa incerteza. Em vez de escolher arbitrariamente uma categoria, o sistema pode perguntar:

"Você já recebeu o produto ou o pedido ainda está a caminho?"

Essa pergunta reduz a ambiguidade e permite que a interação avance de maneira mais precisa. Saber quando perguntar é tão importante quanto saber classificar.

---

### 8. Como o Content Design contribui para a classificação de intenções?

Existe uma percepção equivocada de que a classificação de intenções é uma responsabilidade exclusivamente técnica.

Entretanto, antes de configurar um modelo, é necessário determinar o que ele deve reconhecer, quais diferenças são relevantes e como essas diferenças afetam a experiência.

É nesse espaço que Content Design, Linguística Computacional, Engenharia e Produto precisam trabalhar em conjunto.

Profissionais de Content Design podem contribuir diretamente para:



- Construção e manutenção de taxonomias de intenções.
- Definição semântica de cada categoria.
- Identificação de sobreposições entre intenções.
- Criação de exemplos positivos e negativos.
- Mapeamento de variações linguísticas.
- Definição de critérios de classificação.
- Construção de prompts e instruções.
- Identificação de ambiguidades.
- Criação de estratégias de desambiguação.
- Avaliação qualitativa das classificações.
- Governança e documentação das decisões linguísticas.



Uma taxonomia mal construída pode comprometer até mesmo um modelo sofisticado.

Se duas intenções têm definições praticamente idênticas, exemplos sobrepostos e nenhum critério claro de diferenciação, como esperamos que a inteligência artificial consiga distingui-las consistentemente?

Antes de melhorar o modelo, precisamos avaliar se estamos apresentando um problema linguisticamente bem definido.

---

### 9. Como documentar uma intenção para um sistema de IA?

Uma intenção não deveria ser documentada apenas com um nome e algumas frases de exemplo.

Considere esta estrutura:

**Identificador:** compra_nao_reconhecida

**Definição:** manifestação de desconhecimento sobre uma transação registrada em uma conta ou cartão.

**Critério de inclusão:** a pessoa afirma não reconhecer uma cobrança, pagamento ou transação.

**Critério de exclusão:** a pessoa reconhece a compra, mas discorda do valor cobrado ou deseja devolver o produto.

**Exemplos positivos:**



- "Não fiz essa compra."
- "Apareceu uma cobrança que não reconheço."
- "Nunca comprei nessa loja."



**Exemplos negativos:**



- "Comprei nessa loja, mas cobraram duas vezes."
- "Quero devolver o produto que comprei."
- "O valor da compra está incorreto."



**Informações complementares:** estabelecimento, valor, data e identificação da transação.

**Intenções relacionadas:** cobranca_duplicada, valor_incorreto e contestar_pagamento.

**Comportamento diante de ambiguidade:** pedir esclarecimento antes de encaminhar a interação para um processo específico.

Essa documentação pode alimentar prompts, conjuntos de treinamento, bases de conhecimento, testes automatizados e processos de avaliação humana.

Mais do que uma descrição, ela estabelece um contrato semântico entre as equipes responsáveis pela inteligência artificial.

---

### 10. Como avaliar se a classificação está funcionando?

Uma classificação aparentemente correta em alguns exemplos não significa que o sistema esteja preparado para operar em produção.

É necessário avaliar seu comportamento diante de diferentes manifestações linguísticas, incluindo:



- Erros ortográficos e abreviações.
- Ironias e negações.
- Regionalismos e expressões informais.
- Mensagens incompletas.
- Múltiplas intenções.
- Intenções fora do escopo.
- Categorias semanticamente próximas.
- Mudanças de contexto durante uma conversa.



Além da avaliação qualitativa, existem métricas importantes:

**Accuracy:** proporção de classificações corretas entre todas as classificações avaliadas.

**Precision:** entre as mensagens classificadas em determinada intenção, quantas realmente pertencem a ela.

**Recall:** entre todas as mensagens que deveriam pertencer a determinada intenção, quantas foram corretamente identificadas.

**F1 score:** média harmônica entre precision e recall, útil para analisar o equilíbrio entre essas métricas.

**Matriz de confusão:** representação que permite identificar quais intenções estão sendo confundidas entre si.

Também é fundamental avaliar o custo do erro.

Classificar incorretamente uma pergunta sobre o horário de funcionamento de uma loja não tem necessariamente a mesma gravidade que classificar incorretamente uma manifestação de fraude bancária.

A avaliação precisa considerar tanto o desempenho técnico quanto as consequências da classificação para a experiência e para o negócio.

---

### 11. Os LLMs substituem os classificadores tradicionais?

Não necessariamente.

A escolha de uma arquitetura depende de fatores como custo, latência, volume de interações, complexidade linguística, segurança, previsibilidade e necessidades operacionais.

Um sistema pode combinar diferentes tecnologias:



- RegEx para reconhecer padrões estruturados.
- Regras determinísticas para condições específicas.
- Classificadores tradicionais para intenções recorrentes e bem delimitadas.
- Embeddings para identificação de similaridade semântica.
- LLMs para mensagens complexas, contextuais ou ambíguas.
- Validações adicionais para ações sensíveis.



Essa arquitetura híbrida pode oferecer um equilíbrio entre flexibilidade, desempenho, custo e controle.

Também permite reservar modelos mais complexos para situações em que sua capacidade de interpretação realmente agrega valor.

A evolução tecnológica não exige necessariamente a substituição de tudo o que existia anteriormente. Exige compreender onde cada tecnologia pode contribuir.

### 12. Classificar intenções não é compreender tudo

Por mais sofisticado que seja um modelo de linguagem, sua classificação continua sendo uma interpretação baseada nas informações disponíveis.

Um LLM pode produzir uma classificação incorreta com aparente segurança, inferir uma necessidade inexistente, escolher uma categoria inadequada ou deixar de reconhecer informações relevantes.

Por isso, sistemas conversacionais precisam estabelecer mecanismos para lidar com incerteza, reconhecer intenções desconhecidas, pedir esclarecimentos e evitar ações indevidas.

Uma inteligência artificial não precisa ter uma resposta definitiva para todas as manifestações humanas.

Ela precisa saber como conduzir a interação quando não há informações suficientes para determinar uma resposta.

### O futuro da classificação de intenções também é linguístico

A evolução dos modelos tradicionais aos LLMs não eliminou a necessidade de estruturar, documentar e compreender a linguagem. Pelo contrário, ampliou essa responsabilidade.

Quanto maior a capacidade interpretativa de um modelo, maior a necessidade de estabelecer critérios semânticos, limites operacionais, mecanismos de avaliação e estratégias de governança.

O papel de profissionais de Content Design nesse cenário ultrapassa a escrita das mensagens apresentadas em uma interface.

Também envolve desenhar como a inteligência artificial interpreta necessidades, diferencia significados, reconhece ambiguidades e transforma linguagem em decisões operacionais.

Porque, no desenvolvimento de experiências conversacionais, não basta ensinar uma inteligência artificial a responder.

**Precisamos também estabelecer critérios para que ela compreenda o que está sendo perguntado, reconheça o que ainda não sabe e determine quando é necessário perguntar novamente.**