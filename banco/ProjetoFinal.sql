CREATE TABLE Temas (
    id_tema SERIAL PRIMARY KEY,
    nome_tema VARCHAR(100),
    tipo_tema VARCHAR(100)
);

CREATE TABLE Resposta (
    id_res SERIAL PRIMARY KEY,
    comentario TEXT,
    enun_res TEXT,
    correta CHAR(1) DEFAULT 'N'
);

CREATE TABLE Vestibular (
    id_vest SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    ano_vest INT
);

CREATE TABLE Usuario (
    id_usuario SERIAL PRIMARY KEY,
    email VARCHAR(100),
    nome VARCHAR(100),
    senha VARCHAR(100)
);

CREATE TABLE Questoes (
    id_qst SERIAL PRIMARY KEY,
    id_tema INT REFERENCES Temas(id_tema),
    id_res INT REFERENCES Resposta(id_res),
    id_vest INT REFERENCES Vestibular(id_vest),
    num_qst INT,
    enun_qst TEXT,
    ref_qst TEXT
);

------------------------------------------------
-- TEMAS
------------------------------------------------

INSERT INTO Temas (nome_tema, tipo_tema) VALUES
('Ecologia', 'Cadeias alimentares e impactos ambientais'),
('Genética e Biotecnologia', 'Lei de Mendel e DNA'),
('Citologia', 'Organelas e Membrana Plasmática'),
('Metabolismo Energético', 'Fotossíntese e Respiração'),
('Fisiologia Humana', 'Sistemas e Imunidade'),
('Evolução', 'Darwinismo e Neodarwinismo'),
('Microbiologia', 'Vírus, Bactérias e Doenças'),
('Botânica', 'Grupos vegetais e Fisiologia vegetal'),
('Bioquímica', 'Proteínas e Ácidos Nucleicos'),
('Zoologia', 'Artrópodes e Cordados');
SELECT * FROM Temas

------------------------------------------------
-- VESTIBULARES
------------------------------------------------

INSERT INTO Vestibular (nome, ano_vest) VALUES
('UFC', 2004),
('Fuvest', 1998),
('Fuvest', 2023),
('PUC MG', 2005),
('Fuvest', 2007),
('Fuvest', 2022),
('UERJ', 2024),
('ENEM', 2022),
('UECE', 2024),
('ENEM', 2016),
('ENEM', 2017),
('UNESP', 2025),
('FUNDEPES', 2025),
('UEG', 2024),
('UEA', 2016),
('UNICAMP', 2024),
('PUC RS', 2022),
('ENEM', 2021),
('FAMERP', 2023),
('UERJ', 2025),
('UEMG', 2025),
('PUC GO', 2021),
('UNESP', 1999),
('UNESP', 2000),
('Fuvest', 1988);
SELECT * FROM Vestibular

------------------------------------------------
-- RESPOSTAS
------------------------------------------------

INSERT INTO Resposta (comentario, enun_res, correta) VALUES

('Parasitismo e epifitismo. O parasitismo é a relação ecológica em que uma espécie vive sobre a outra e dela retira o seu alimento. No caso da erva-de-passarinho, ela é considerada uma hemi-parasita, ou seja, ela usa os recursos do seu hospedeiro, mas é capaz de realizar fotossíntese. Já as bromélias, apenas usam os seus hospedeiros como suporte, sem retirar deles nenhum recurso.','A) parasitismo e epifitismo','S'),

('Bactérias.No ciclo do nitrogênio observamos a importante ação das bactérias nitrificantes. A nitrificação é um processo químico-biológico em que o nitrito do solo sofre a ação de bactérias quimiossintetizantes nitrificantes, e ocorre a conversão da amônia em nitrato.','C) bactérias','S'),

('Os resíduos descartados pelas embarcações de pesca ameaçam as espécies locais, e a prática da sobrepesca representa uma grave ameaça à renovação natural das populações de peixes.','B) há risco de poluição das águas pelos rejeitos produzidos pela frota pesqueira e risco de sobrepesca.','S'),

('A alternativa D está errada porque a síndrome de Down não é, na maioria dos casos, uma condição hereditária, mas sim um evento genético aleatório. Apenas uma pequena parcela dos casos está relacionada a translocações cromossômicas que podem ser herdadas, e, ainda assim, não há garantia de transmissão. Portanto, não é correto afirmar que os descendentes de dois indivíduos com síndrome de Down serão obrigatoriamente afetados.','D) Os descendentes de dois indivíduos com síndrome de Down serão obrigatoriamente afetados por essa anomalia.','S'),

('Como os descendentes do cruzamento entre macho dourado (ee__) e fêmea marrom (E_bb) produziu os três fenótipos possíveis, o macho necessariamente é heterozigoto para o gene B. Logo o macho é Bbee. A fêmea deve ser heterozigota para o gene E, com genótipo bbEe, para que filhotes dourados sejam possíveis.','E) ee Bb.','S'),

('A alternativa certa é E, pois apenas mutações em células germinativas são herdáveis.','E) Estava em estação de floração quando o meteorito caiu.','S'),

('A alternativa A está correta. A substância tóxica referida no texto é o peróxido de hidrogênio (água oxigenada), degradado pela enzima catalase, presente no interior de peroxissomos.','A) peroxissomos','S'),

('A alternativa A está correta O oxigênio usado para a formação da molécula de água na respiração celular é o ¹⁸O₂.','A) água produzida na respiração.','S'),

('A alternativa E está correta. A colchicina atua na despolimerização dos microtúbulos, o que impede a formação das fibras do fuso acromático durante a divisão celular, estacionando-a na fase de metáfase.','E) promove a despolimerização das fibras do fuso.','S'),

('já que na fase clara ocorre a fotólise da água, e na fase escura ocorre a produção de matéria orgânica (glicose).','B) ocorre a fotólise da água durante a etapa dependente da luz.','S'),

('Já que o fungo realiza fermentação alcoólica, liberando gás carbônico (CO₂), fazendo a massa do pão crescer.','B) fermentação alcoólica.','S'),

('Já que o bioetanol é produzido pela fermentação dos açúcares realizada por microrganismos, como leveduras. ','D) fermentação.','S'),

('A alternativa correta é a D (6 – antígeno; 5 – anticorpo). Anticorpo: o soro antiescorpiônico é um medicamento que contém anticorpos prontos, produzidos previamente por outro animal, para neutralizar imediatamente o veneno (imunização passiva). 6 – antígeno: o veneno do escorpião atua como um antígeno, ou seja, uma substância estranha ao organismo. ','D) 6 – antígeno; 5 – anticorpo.','S'),

('Porque a pele e o muco funcionam como barreiras físicas iniciais que bloqueiam a entrada de germes (I), enquanto a vacina atua simulando uma infecção segura para treinar o sistema imune a criar memória sem causar a doença (III), destacando que a recusa vacinal compromete a saúde coletiva ao facilitar a transmissão de patógenos (IV); por outro lado, a afirmativa II está errada porque a vacinação não anula as defesas naturais, mas sim depende diretamente da ativação dos linfócitos B e T para funcionar.','D) I, III e IV, apenas.','S'),

(' O enunciado fala em “células do sistema imune”, “imunoglobulinas sintetizadas no organismo”, reconhecimento de “epítopos” e uso em diagnóstico e terapia — descrição clássica da produção de anticorpos monoclonais via hibridoma (ou por técnicas recombinantes atuais que geram anticorpos monoclonais, mas ainda mantendo o conceito de anticorpo monoclonal). ','E) de anticorpos monoclonais.','S'),

('A alternativa E está correta. O experimento de Francesco Redi foi cuidadosamente planejado com base nas etapas do método científico para testar a hipótese de que ass larvas não surgem espontaneamente da carne, mas a partir de outros seres vivos, noh caso, ass moscas. Para isso, utilizou três frascos em condições distintas: um aberto (com acesso livre das moscas), um fechado com tampa (sem entrada de ar ou organismos) e um coberto com gaze (permitindo a entrada de ar, mas impedindo o contato direto das moscas com a carne). O frasco aberto funcionou como controle, pois representava a condição naturall em que se observava o aparecimento de larvas. A comparação entre os frascos demonstrou que ass larvas surgiam apenas quando ass moscas tinham acesso à carne, evidenciando que não há geração espontânea. Assim, além de refutar a abiogênese, o experimento destaca a importancia doh controle experimental na validação de hipóteses científicas. ','E) usou um dos frascos como controle para testar uma hipótese.','S'),

('A alternativa correta é B, pois os animais têm distribuição restrita, habitando apenas alguns ambientes marinhos, com condições especiais. Águas-vivas e corais são representantes doh grupo Cnidária, que possuem simetria radial e reprodução sexuada e assexuada em seu ciclo de vida.  ','B) distribuição restrita e cnidários com simetria radial.','S'),

('A alternativa correta é B, já que o ambiente atua como um agente seletivo favorecendo os extremos da curva de variabilidade (indivíduos com pescoços progressivamente mais longos) em resposta à escassez de alimento nas partes mais baixas. ','B) Direcional.','S'),

('A alternativa A está correta. Vírus como o da Influenza e o da COVID-19 apresentam elevada variabilidade genética devido, principalmente, à alta taxa de mutação durante a replicação do seu material genético, além de processos de recombinação gênica. Essas alterações favorecem o surgimento de novas variantes, dificultando o controle epidemiológico. As demais alternativas estão incorretas por apresentarem conceitos biologicamente equivocados: vírus não possuem organelas (B), antibióticos não atuam contra vírus (C), não ocorre fusão de capsídeos como descrito (D) e vírus não possuem príons (E).','A) Alta taxa de mutação durante a replicação.','S'),

('A infecção de um vírus em uma célula se dá a partir de seu envelope, que apresenta proteínas capazes de se conectar nos receptores celulares, permitindo assim, a penetração viral - letra D. Considera-se um vírus envelopado, aquele que apresenta em seu envelope um capsídeo proteico e um envelope lipoproteico, esse último, por ser externo, está envolvido no processo de penetração viral na célula hospedeira. O envelope lipoproteico além de conter glicoproteínas e proteínas ligantes. Essas proteínas ligantes presentes no envelope são responsáveis por se ligarem aos receptores específicos na membrana da célula hospedeira, permitindo a entrada do vírus na célula. ','D) proteínas ligantes no envelope viral.','S'),

('Bacteriófagos podem destruir bactérias.','E) podem desempenhar funções semelhantes aos antibióticos.','S'),

('Esse processo descrito corresponde ao metabolismo CAM (Crassulacean Acid Metabolism). Nele, a planta fecha os estômatos durante o dia para evitar perda de água e os abre à noite, quando fixa CO₂ na forma de ácidos orgânicos','C) escassez de água.','S'),

('A característica que explica essa distribuição limitada é a presença de gametas flagelados, que dependem da água para a fecundação.','C) gametas flagelados','S'),

('A questão se refere às plantas que possuem gametas flagelados e dependem da água para reprodução, como as briófitas. Nas briófitas, a fase gametofítica é a mais desenvolvida, duradoura e independente. Já a fase esporofítica depende nutricionalmente do gametófito.','B) a fase gametofítica é dominante.','S'),

('todas as moléculas citadas serão encontradas em menor quantidade.','C) I, II e III.','S'),

('Pode ser produzido durante a fase escura da fotossíntese.” Verdadeiro — na fase escura (Ciclo de Calvin), há utilização e regeneração de moléculas relacionadas ao metabolismo energético; em muitos contextos escolares considera-se que há participação do ATP nesse processo. ','A) F – V – F – V – F','S'),

('Uma sequência de DNA com 100 pares de bases significa que se trata de um trecho da molécula com 200 bases nitrogenadas. Logo, se existem 32 timinas, devem existir também 32 adeninas, pois elas são bases complementares. Assim, 200 bases –(32 timinas + 32 adeninas)=136 bases, que devem ser divididas entre 68 citosinas e 68 guaninas.','C) 68, 68, 32.','S'),

('A alternativa C está correta. Os Répteis conquistaram definitivamente o ambiente terrestre e características pulmões eficientes, tegumento queratinizado impermeável, ácido úrico excretas nitrogenada, ovo com casca, fecundação interna, desenvolvimento direto, novos anexos embrionários, entre muitas outras, foram essenciais para essa conquista. Como foram os primeiros vertebrados a apresentar o ovo amniótico, uma importante adaptação ao ambiente terrestre. Esse tipo de ovo possui casca e anexos embrionários, como o âmnio, que protegem o embrião contra a dessecação e permitem seu desenvolvimento fora da água. Os anfíbios (A) ainda dependem de ambientes aquáticos para reprodução, e os Peixes ósseos (B) apresentam fecundação e desenvolvimento geralmente na água. Já Aves (D) e Mamíferos monotremados (E) também possuem ovo amniótico, mas surgiram evolutivamente após os répteis.','C) Répteis.','S'),

('A alternativa E está correta porque a úlcera de Bauru é uma forma de leishmaniose tegumentar, doença causada pelo protozoário flagelado Leishmania brasiliensis. A transmissão ocorre pela picada do mosquito flebótomo, conhecido popularmente como mosquito-palha. A doença pode provocar lesões na pele, mucosas e cartilagens. ','E) úlcera de Bauru, mosquito flebótomo e Leishmania brasiliensis.','S'),

('A alternativa B está correta porque a borboleta apresenta metamorfose completa, chamada de holometábola, passando pelas fases de ovo, larva, pupa e adulto. Já a barata apresenta metamorfose incompleta, chamada de hemimetábola, em que o desenvolvimento ocorre nas fases de ovo, ninfa e adulto, sem a fase de pupa.','B) Borboleta e barata.','S');
SELECT * FROM Resposta

---------------------------------------------
--QUESTÕES
---------------------------------------------

INSERT INTO Questoes 
(id_tema, id_res, id_vest, num_qst, enun_qst, ref_qst)
VALUES

(1,1,1,1,
' A erva-de-passarinho e algumas bromélias são plantas que fazem fotossíntese e vivem sobre outras. No entanto, a erva-de-passarinho retira água e sais minerais da planta hospedeira enquanto as bromélias apenas se apoiam sobre ela. As relações da erva-de-passarinho e das bromélias com as plantas hospedeiras são, respectivamente, exemplos de:

A) Parasitismo e epifitismo
B) Epifitismo e holoparasitismo
C) Epifitismo e predatismo
D) Parasitismo e protocooperação
E) Inquilinismo e epifitismo
',
'UFC 2004 - Ecologia'),

(1,2,2,2,
' A maior parte do nitrogênio que compõe as moléculas orgânicas ingressa nos ecossistemas pela ação de:

A) Algas marinhas
B) Animais
C) Bactérias
D) Fungos
E) Plantas terrestres
',
'Fuvest 1998 - Ecologia'),

(1,3,3,3,
'“O Equador alertou, em julho de 2020, sobre a presença de embarcações próximas às Ilhas Galápagos, principalmente com bandeira chinesa. As ilhas estão a 1.000 km do continente, e a área inclui uma reserva marinha de 133 mil km2. Os navios pesqueiros se encontram em águas internacionais, mas sua proximidade do arquipélago, classificado como Patrimônio Natural da Humanidade, preocupa as autoridades equatorianas”. 
O texto aborda a pesca em águas oceânicas internacionais, sobre a qual é correto afirmar:

A) As Ilhas Galápagos e seu entorno apresentam pouca oferta de pescado por se situarem em região com águas superficiais frias.
B) Há risco de poluição das águas pelos rejeitos produzidos pela frota pesqueira e risco de sobrepesca, que ameaça a reposição natural das espécies.
C) As embarcações não adentram as áreas de preservação em função do rígido controle e, com isso, o risco de sobrepesca é baixo.
D) Por estar a milhares de quilômetros distante da China, principal mercado consumidor de pescado, a pesca ilegal não se sustenta economicamente.
E) O volume de pescado retirado dos oceanos é elevado, garantindo a reposição natural e a manutenção dos estoques das espécies.
',
'Fuvest 2023 - Ecologia'),

(2,4,4,4,
'A síndrome de Down é uma das muitas anomalias causadas por alterações no número cromossômico. Os cromossomos são corpúsculos intracelulares que dirigem o desenvolvimento do feto. No primeiro trimestre de vida, o rastreamento bioquímico pode ser feito por proteínas anormais no plasma materno ou por cariotipagem e é capaz de triar 68% das gestações com síndrome de Down. Assinale a afirmativa INCORRETA.

A) Anomalias cromossômicas ocorrem quando uma criança recebeu um número de cromossomos menor ou maior que o normal tanto nos autossomos quanto nos heterossomos.
B) A síndrome de Down ocorre quando um feto recebeu um cromossomo a mais no par 21, causando alteração do desenvolvimento e levando ao aparecimento de características típicas da síndrome.
C) A síndrome de Down pode surgir por não-disjunção cromossômica tanto na gametogênese feminina quanto na masculina.
D) Os descendentes de dois indivíduos com síndrome de Down serão obrigatoriamente afetados por essa anomalia.
',
'PUC MG 2005 - Genética'),

(2,5,5,5,
'Em cães labradores, dois genes, cada um com dois alelos (B/b e E/e), condicionam as três pelagens típicas da raça: preta, marrom e dourada. A pelagem dourada é condicionada pela presença do alelo recessivo e em homozigose no genótipo. Os cães portadores de pelo menos um alelo dominante E serão pretos, se tiverem pelo menos um alelo dominante B; ou marrons, se forem homozigóticos bb. O cruzamento de um macho dourado com uma fêmea marrom produziu descendentes pretos, marrons e dourados. O genótipo do macho é:

A) Ee BB. 
B) Ee Bb. 
C) ee bb. 
D) ee BB.
E) ee Bb. ',
'Fuvest 2007 - Genética'),

(2,6,6,6,
'Nas histórias em quadrinhos, o Pantera Negra ganha habilidades físicas e mentais sobre-humanas ao ingerir ou aplicar sobre seu corpo uma solução da erva em formato de coração, cujos efeitos perduram durante a vida do herói, mas não são transmitidos aos decendentes. Essa planta cresce em Wakanda, região da África equatorial oriental, onde um meteorito contendo um metal chamado Vibranium caiu há 10 mil anos e provocou mutações na planta. 
Uma explicação coerente com o conhecimento científico para o que ocorreu nessa situação ficcional é que a erva:

A) Sofreu mutações em células somáticas pela ação do Vibranium na época em que o meteorito atingiu Wakanda. 
B) Promoveu mutações no RNA das células do Pantera Negra.
C) Provocou mutações dominantes relacionadas aos super-poderes nas células germinativas do Pantera Negra.
D) É uma planta característica de ambientes tundra.
E) Estava em estação de floração quando o meteorito caiu, causando mutações em suas células germinativas. 

',
'Fuvest 2022 - Genética'),

(3,7,7,7,
'Os chamados radicais livres, que resultam de reações de oxidação no interior das células eucariontes, podem produzir mutações gênicas, contribuindo, por exemplo, para o envelhecimento dos tecidos ao longo do tempo. Esses radicais são degradados pela enzima superóxido dismutase, processo que gera uma substância tóxica. Essa substância, por sua vez, é decomposta pela catalase no interior de uma estrutura celular específica. A estrutura celular onde ocorre a decomposição da substância tóxica referida no texto é denominada:

A) Peroxissomos
B) Fagossomos
C) Ribossomos
D) Lisossomos ',
'UERJ 2024 - Citologia'),

(3,8,8,8,
'Em um sistema hipotético mantido sob iluminação, estão presentes uma célula autotrófica e uma célula heterotrófica. A esse sistema são fornecidos água, glicose e gás oxigênio, sendo esse último na forma de ¹⁸O₂. Ao final de um período de 24 horas, a análise dos compostos presentes nesse sistema permitirá a detecção do isótopo no(a):

A) Água produzida na respiração.
B) Piruvato produzido na glicólise.
C) Etanol produzido na fermentação.
D) Glicose produzida na fotossíntese.
E) Gás carbônico produzido no ciclo de Krebs.',
'ENEM 2022 - Citologia'),

(3,9,8,9,
'Um dos fármacos usados como quimioterápico contra o câncer é a colchicina. Ela age como um bloqueador da divisão celular, intervindo na polimerização dos microtúbulos, formadores das fibras do fuso acromático, inibindo, assim, o crescimento do tumor. A colchicina age no tratamento do câncer, pois:

A) Inibe a atividade das mitocôndrias, diminuindo a produção de ATP.
B) Bloqueia a síntese proteica, o que impede a polimerização dos microtúbulos.
C) Impede a polimerização do fuso, que promove a condensação da cromatina nuclear.
D) Causa a despolimerização de proteínas do fuso, impedindo a separação das células-filhas no final da mitose.
E) Promove a despolimerização das fibras do fuso, impossibilitando a separação dos cromossomos na divisão.
',
'ENEM 2022 - Citologia'),

(4,10,9,10,
'Sobre a fotossíntese, é correto afirmar que:

A) A clorofila mais abundante na natureza e que ocorre em todos os seres fotossintetizantes é a clorofila c.
B) Ocorre a fotólise da água durante a etapa que depende diretamente da luz e, na etapa que não depende diretamente da luz, ocorre a formação da matéria orgânica.
C) A etapa dependente da luz ocorre no estroma dos cloroplastos, e a da formação da matéria orgânica ocorre nos tilacoides.
D) Fotofosforilação significa subtração de fosfato inorgânico, fosforilação, em presença de luz, foto, de forma que o ADP se transforma em ATP.

',
'UECE 2024 - Metabolismo'),

(4,11,10,11,
'Na preparação da massa do pão, presente na mesa do café da maioria dos brasileiros, utiliza-se o fungo Saccharomyces cerevisiae vivo, contido no fermento. Sua finalidade é fazer com que a massa cresça por meio da produção de gás carbônico. Esse processo químico de liberação de gás é causado pela:

A) Glicogênese lática.
B) Fermentação alcoólica.
C) Produção de ácido lático.
D) Produção de lactobacilos.
E) Formação do ácido pirúvico.
',
'ENEM 2016 - Metabolismo'),

(4,12,11,12,
'Em razão da grande quantidade de carboidratos, a mandioca tem surgido, juntamente com a cana-deaçúcar, como alternativa para produção de bioetanol. A produção de álcool combustível utilizando a mandioca está diretamente relacionada com a atividade metabólica de microrganismos. O processo metabólico envolvido na produção desse combustível é a:

A) Respiração.
B) Degradação.
C) Fotossíntese.
D) Fermentação.
E) Quimiossíntese
',
'ENEM 2017 - Metabolismo'),

(5,13,12,13,
'Leia o texto a seguir para responder à questão:
O Calendário Nacional de Vacinação recomenda a aplicação de diversos tipos de vacinas, desde o nascimento, para se prevenir contra várias doenças. Como exemplos, pode-se citar a vacina tríplice viral (1), que protege contra sarampo, caxumba e rubéola, doenças causadas por vírus (2) e a vacina dupla adulto (3), que protege contra difteria e tétano, doenças causadas por bactérias (4). Por outro lado, no estado de São Paulo, têm aumentado muito os acidentes causados pela picada de escorpiões. Nessa situação, é necessária a aplicação de soro antiescorpiônico (5), indicado especificamente no caso do veneno (6) do escorpião amarelo (Tityus serrulatus).
Assinale a alternativa que apresenta correspondências corretas para os números do texto:

A) 1 – anticorpo; 2 – antibiótico.
B) 3 – antígeno; 6 – anticorpo.
C) 4 – anticorpo; 3 – antibiótico.
D) 6 – antígeno; 5 – anticorpo. 
',
'UNESP 2025 - Imunologia'),

(5,14,13,14,
'Durante uma campanha de vacinação em uma comunidade ribeirinha, agentes de saúde explicaram à população a importância da imunização mesmo para pessoas que nunca ficaram doentes. Uma moradora, que dizia nunca ter tomado vacinas e raramente adoecer, afirmou: “Meu corpo é forte, sempre me defendo naturalmente das doenças. Não preciso dessas vacinas”.
Dadas as afirmativas sobre os mecanismos de defesa do organismo e das vacinas:

I. A primeira linha de defesa do corpo é composta por mecanismos naturais como a pele, o muco e as enzimas salivares, que atuam impedindo a entrada de microrganismos.
II. A vacinação elimina os mecanismos naturais de defesa, tornando desnecessária a ação de células como linfócitos T e B.
III. As vacinas funcionam ao simular uma infecção, levando o sistema imunológico a produzir anticorpos e células de memória, sem causar a doença.
IV. Pessoas que não se vacinam podem representar um risco à saúde coletiva, pois podem se tornar portadoras e disseminadoras de agentes infecciosos.
verifica-se que está/ão correta/s

A) I, apenas.
B) II e III, apenas.
C) II e IV, apenas.
D) I, III e IV, apenas.
E) I, II, III e IV.',
'FUNDEPES 2025 - Imunologia'),

(5,15,14,15,
'Um dos objetivos atuais das pesquisas na área médica é detectar doenças e condições de saúde mais rapidamente e com maior precisão. Isso é possível graças à sensibilidade das novas ferramentas de diagnóstico e técnicas desenvolvidas por meio da biotecnologia.
Uma das técnicas biotecnológicas desenvolvidas é a que utiliza células do sistema imune para produção de imunoglobulinas sintetizadas no organismo e, assim, combater vírus, bactérias e câncer pelo reconhecimento de antígenos específicos. Em laboratório, se produzem essas proteínas específicas para uma região do antígeno (epítopo). Essa técnica tornou-se importante ferramenta de diagnósticos em diversos exames laboratoriais e promissora na terapia de diversas doenças.
A técnica descrita acima refere-se à tecnologia:

A) Do chip de DNA.
B) Do RNAm antisenso.
C) Das vacinas gênicas.
D) Do DNA recombinante.
E) De anticorpos monoclonais.
',
'UEG 2024 - Imunologia'),

(6,16,15,16,
' No século XVII, o cientista italiano Francesco Redi questionou se organismos vivos poderiam se originar da matéria inanimada ou apenas de outros organismos vivos. Em busca de uma resposta, realizou um experimento que consistiu em colocar pedaços de carne fresca em três frascos de vidro. Um dos vidros foi imediatamente vedado com uma tampa, o outro foi imediatamente coberto com gaze, e o outro permaneceu aberto. Em pouco tempo, moscas aproximaram-se dos vidros, mas só conseguiram pousar na carne do vidro que ficou aberto. Após alguns dias, a carne deste vidro estava repleta de larvas.
Considerando as etapas do método científico, é correto afirmar que este experimento:

A) Não permitiu resultados conclusivos, pois dois dos frascos permaneceram fechados.
B) Permitiu concluir que o ar é necessário para o crescimento das larvas de moscas.
C) Fortaleceu a teoria da abiogênese.
D) Comprovou que pedaços de carne mantidos em frascos cobertos não se deterioram.
E) Usou um dos frascos como controle para testar uma hipótese.
',
'UEA 2016 - Evolução'),

(6,17,16,17,
'Estima-se que mais de dois milhões de espécies habitem os oceanos; entretanto, somente 10% da vida oceânica é conhecida. Em janeiro de 2024, uma expedição na costa do Chile avaliou um trecho de 2.900 km2 de montanhas subaquáticas criadas por atividade vulcânica, o que resultou em uma região única com correntes marítimas e baixo teor de oxigênio, gerando um nível elevado de endemismo.
Em menos de um mês, a expedição documentou cem novas espécies animais de profundidade, incluindo corais, esponjas, lagostas, polvos, caravelas, águas-vivas, peixes, camarões, entre outros. 
Sobre essa expedição marinha, é correto afirmar que os animais:

A) São encontrados em diversos locais do planeta Terra e que os peixes e as caravelas são exemplos de animais triblásticos. 
B) Encontrados têm distribuição restrita no planeta Terra, e que as águas-vivas e os corais possuem simetria radial, tecidos verdadeiros e se reproduzem de forma sexuada e assexuada.  
C) São encontrados em diversos locais do planeta Terra e que os camarões e as lagostas são exemplos de animais diblásticos. 
D) Encontrados têm distribuição restrita no planeta Terra e que os polvos representam o estágio de vida medusoide, estado este caracterizado pelo formato de sino, boca voltada para baixo e presença de tentáculos. 
',
'UNICAMP 2024 - Evolução'),

(6,18,17,18,
'O exemplo das girafas, proposto por Lamarck para explicar o conceito de adaptação e posteriormente reinterpretado por Darwin à luz da seleção natural, é melhor ilustrado pelo neodarwinismo a partir da ideia de seleção:

A) Artificial.
B) Direcional.
C) Disruptiva.
D) Estabilizadora.',
'PUC RS 2022 - Evolução'),

(7,19,18,19,
'O surgimento de novas variantes de vírus, como as da Gripe (Influenza) e da COVID-19, dificulta o controle epidemiológico. Esse fenômeno de variação ocorre principalmente devido à:

A) Alta taxa de mutação durante a replicação do material genético viral e recombinação gênica.
B) Capacidade dos vírus de trocar organelas citoplasmáticas com a célula hospedeira.
C) Resistência natural que os vírus desenvolvem ao uso excessivo de antibióticos pela população.
D) Fusão de capsídeos de diferentes espécies de vírus dentro do sistema circulatório humano.
E) Adaptação dos príons presentes no vírus ao clima tropical.

',
'ENEM 2021 - Microbiologia'),

(7,20,19,20,
'Os vírus são organismos especiais que sempre precisam de células para se reproduzir. Estruturalmente há diferentes vírus, como os vírus envelopados e os não envelopados. Quando se analisa a estrutura básica de um vírus envelopado, constata-se que:

A) O envelope contém proteínas que possibilitam o transporte ativo de substâncias primordiais para a atividade metabólica desse vírus.
B) Existem glicoproteínas e microtúbulos no envelope que não mudam constantemente e que servem para identificar o tipo desse vírus.
C) O envelope contém exclusivamente substâncias produzidas pelo próprio vírus durante a replicação no interior da célula hospedeira.
D) No envelope há proteínas ligantes que se encaixam nos receptores da membrana celular e permitem a penetração desse vírus na célula hospedeira.
E) Os ribossomos virais são importantes para a síntese da enzima transcriptase reversa, capaz de adicionar proteínas no envelope viral.
',
'FAMERP 2023 - Microbiologia'),

(7,21,23,21,
'Os vírus são organismos obrigatoriamente parasitas, uma vez que só se reproduzem quando no interior de seus hospedeiros. Sobre os vírus, é correto afirmar que:
 
A) Apresentam características fundamentais dos seres vivos: estrutura celular, reprodução e mutação.
B) São seres maiores que as bactérias, pois não atravessam filtros que permitem a passagem de bactérias.
C) São formados por uma carapaça protéica envolvendo o retículo rugoso com ribossomos utilizados na síntese de sua carapaça.
D) São todos parasitas animais, pois não atacam células vegetais.
E) Podem desempenhar funções semelhantes aos antibióticos, ocasionando "o lise bacteriano", e impedir a reprodução das bactérias.

',
'UNESP - Microbiologia'),

(8,22,12,22,
'Várias plantas, como as bromélias, orquídeas e cactos, possuem uma adaptação metabólica que envolve o fechamento diurno de seus estômatos, levando à produção de ácidos orgânicos e à descarboxilação que permite a fixação do carbono à noite.
Esse processo constitui uma adaptação fisiológica a condições de:

A) Alteração de pH.
B) Falta de oxigênio.
C) Escassez de água.
D) Variação de temperatura.
E) Mudança de luminosidade.',
'ENEM 2025 - Botânica'),

(8,23,20,23,
'Musgos são plantas briófitas restritas a ambientes úmidos. Uma característica que explica essa distribuição limitada é a presença, nessas plantas, de:

A) Raízes profundas
B) Sistemas vasculares
C) Gametas flagelados
D) Nectários desenvolvidos
',
'UERJ 2025 - Botânica'),

(8,24,21,24,
' As Briófitas são um grupo diverso de plantas não vasculares, que apresentam um ciclo de vida único, envolvendo duas fases distintas. Em relação à estrutura reprodutiva, qual é a principal diferença entre suas fases gametofíticas e esporofíticas?

A) A fase gametofítica é predominantemente diploide, enquanto a fase esporofítica é haploide.
B) A fase gametofítica é a fase dominante e independente, a fase esporofítica é dependente do gametófito.
C) Ambas as fases são idênticas em termos de estrutura.
D) A fase esporofítica é a única que realiza fotossíntese.

',
'UEMG 2025 - Botânica'),

(9,25,22,25,
'Um pesquisador estava estudando uma substância X considerada como contaminante ambiental e pretendia verificar os efeitos dessa substância sobre uma cultura de células. Após montar um experimento em que a substância X permaneceu em contato durante 2 horas com a cultura de células em laboratório, o pesquisador verificou que houve inibição completa da transcrição celular em comparação com células que não receberam a substância (células intactas). Os itens que se seguem apresentam o nome de três tipos de moléculas:
I - RNAt.
II - RNAm.
III - Proteínas.
Marque, entre as alternativas a seguir, aquela que corresponde corretamente à(s) molécula(s) que o pesquisador encontrou em menor quantidade em comparação às células intactas: 

A) I apenas.
B) I e II apenas.
C) I, II e III.
D) III apenas.

',
'PUC GO 2021 - Bioquímica'),

(9,26,17,26,
'Cada vez que uma molécula de glicose é quebrada, a energia pode ser liberada para o meio ou transferida para moléculas de ATP (adenosina trifosfato). Assinale V (verdadeiro) ou F (falso) para as afirmações sobre o ATP:

(   ) Pode ser produzido durante a fase escura da fotossíntese.
(   ) É produzido ao longo do processo de respiração celular.
(   ) Tem menor valor energético que o ADP (adenosina difosfato).
(   ) Possui (ou apresenta) sua maior concentração energética nas ligações entre os fosfatos.
(   ) Sua pentose é uma desoxirribose.
O correto preenchimento dos parênteses, de cima para baixo, é

A) F – V – F – V – F
B) F – V – V – F – V
C) V – F – V – F – F
D) V – F – F – V – V
',
'PUCRS 2021 - Bioquímica'),

(9,27,3,27,
'Considere uma sequência de DNA com 100 pares de bases de comprimento contendo 32 timinas. Quantas citosinas, guaninas e adeninas essa sequência terá, respectivamente?

A) 32, 68, 68.
B) 68, 32, 68.
C) 68, 68, 32.
D) 32, 18, 18.
E) 18, 32, 18.

',
'Fuvest 2020 - Bioquímica'),

(10,28,23,28,
' No processo de adaptação ao ambiente terrestre, alguns grupos de animais desenvolveram ovos com casca e anexos embrionários (como o âmnio) para evitar a dessecação do embrião. Os primeiros animais a apresentarem essa característica foram:

A) Anfíbios.
B) Peixes Ósseos.
C) Répteis.
D) Aves.
E) Mamíferos Monotremados
',
'ENEM 1999 - Zoologia'),

(10,29,24,29,
'Uma determinada moléstia que pode causar lesões nas mucosas, pele e cartilagens é transmitida por um artrópode e causada por um protozoário flagelado. Os nomes da doença, do artrópode transmissor e do agente causador são, respectivamente:

A) Leishmaniose, mosquito anófeles e Leishmania brasiliensis.
B) Úlcera de Bauru, mosquito cúlex e Plasmodium vivax.
C) Doença do sono, mosca-tsé-tsé e Trypanossoma cruzi.
D) Doença de Chagas, barbeiro e Trypanossoma gambiensis.
E) Úlcera de Bauru, mosquito flebótomo e Leishmania brasiliensis.',
'UNESP 2000 - Zoologia'),

(10,30,25,30,
'Metamorfose é a transformação do estágio jovem para o adulto. Alguns insetos têm metamorfose completa (holometábolos), em outros a metamorfose é incompleta (hemimetábolos). Quais insetos exemplificam o primeiro e o segundo tipo de metamorfose, respectivamente?

A) Gafanhoto e libélula.
B) Borboleta e barata.
C) Mariposa e abelha.
D) Percevejo e mosquito.
E) Besouro e mosca.',
'Fuvest 1988 - Zoologia');

SELECT * FROM Questoes
------------------------------------------------
-- USUARIOS
------------------------------------------------

INSERT INTO Usuario (email, nome, senha) VALUES
('lara@email.com', 'Lara Silva', '123456'),
('ana@email.com', 'Ana Clara', 'senha123');

SELECT * FROM Usuario

------------------------------------------------
-- VIEW
------------------------------------------------

CREATE VIEW BuscaTudo AS
SELECT 
    q.num_qst,
    q.enun_qst,
    q.ref_qst,
    t.nome_tema,
    t.tipo_tema,
    r.enun_res,
    r.comentario,
    r.correta,
    v.nome,
    v.ano_vest
FROM Questoes q
INNER JOIN Temas t ON q.id_tema = t.id_tema
INNER JOIN Resposta r ON q.id_res = r.id_res
INNER JOIN Vestibular v ON q.id_vest = v.id_vest;

SELECT * FROM BuscaTudo

------------------------------------------------
-- CONSULTAS
------------------------------------------------

SELECT * FROM BuscaTudo
WHERE nome_tema = 'Evolução';

SELECT * FROM BuscaTudo
WHERE nome = 'ENEM';