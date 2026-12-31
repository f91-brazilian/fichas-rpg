/* Fichas de RPG — dados e lógica do site */
class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { type: 'd20', display: 20, result: 20, rolling: false, flip: false, rolled: false, style: 'ouro', history: [], scrollY: 0, gTab: 'classes', gClass: 0, gRace: 0, gFlip: false, dndOpen: false, v5Open: false, v5Sel: 0, v5Flip: false, cocOpen: false, cocTab: 'occ', cocOcc: 0, cocCre: 0, cocFlip: false, v5Tab: 'clans', dndQ: '', v5Q: '', cocQ: '', mx: 0, my: 0, tilt: null, bFlip: [false, false, false], dragX: 0, dragY: 0, dragging: false, muted: false, quizStep: 0, quizAns: [], quizFlip: false, diceRes: null, portalSel: 0, portalFlip: false, pool: { d20: 1, d6: 2 } };
    var mk = function (rows) { return rows.map(function (r) { return { name: r[0], tag: r[1], desc: r[2] }; }); };
    this.dndSkillList = mk([
      ['Acrobacia', 'Destreza', 'Manter o equilíbrio em superfícies difíceis, fazer piruetas e cambalhotas ou escapar de uma queda, como andar sobre gelo ou numa corda bamba.'],
      ['Adestrar Animais', 'Sabedoria', 'Acalmar um animal, perceber o que ele está sentindo, controlar uma montaria assustada ou conduzi-la numa manobra arriscada.'],
      ['Arcanismo', 'Inteligência', 'Conhecimento sobre magias, itens mágicos, símbolos arcanos, tradições de magia e os planos de existência.'],
      ['Atletismo', 'Força', 'Escalar, saltar, nadar, agarrar e empurrar. Tudo o que a força bruta resolve.'],
      ['Atuação', 'Carisma', 'Entreter uma plateia com música, dança, teatro, narração ou qualquer outra apresentação.'],
      ['Enganação', 'Carisma', 'Mentir de forma convincente, esconder a verdade, aplicar golpes e se passar por outra pessoa.'],
      ['Furtividade', 'Destreza', 'Mover-se sem ser visto nem ouvido, esconder-se de inimigos e passar despercebido por guardas.'],
      ['História', 'Inteligência', 'Lembrar de eventos históricos, reinos antigos, guerras, lendas e personalidades importantes.'],
      ['Intimidação', 'Carisma', 'Influenciar alguém com ameaças, demonstrações de força ou hostilidade aberta.'],
      ['Intuição', 'Sabedoria', 'Perceber as verdadeiras intenções de alguém, notar uma mentira e prever o próximo passo de uma pessoa.'],
      ['Investigação', 'Inteligência', 'Procurar pistas, deduzir conclusões, encontrar armadilhas e passagens escondidas e analisar documentos.'],
      ['Medicina', 'Sabedoria', 'Estabilizar um aliado que está morrendo, diagnosticar doenças e entender ferimentos.'],
      ['Natureza', 'Inteligência', 'Conhecimento sobre terrenos, plantas, animais, clima e os ciclos naturais.'],
      ['Percepção', 'Sabedoria', 'Notar o que acontece ao redor: ouvir passos, ver um inimigo escondido, sentir um cheiro estranho. É a base da Percepção Passiva.'],
      ['Persuasão', 'Carisma', 'Convencer pessoas de forma honesta, com tato, educação e bons argumentos.'],
      ['Prestidigitação', 'Destreza', 'Truques de mão: bater carteiras, plantar um objeto em alguém ou esconder algo no corpo.'],
      ['Religião', 'Inteligência', 'Conhecimento sobre deuses, ritos, orações, símbolos sagrados, hierarquias religiosas e cultos.'],
      ['Sobrevivência', 'Sabedoria', 'Seguir rastros, caçar, guiar o grupo por terras selvagens, prever o tempo e evitar perigos naturais.']
    ]);
    this.v5SkillList = mk([
      ['Atletismo', 'Física', 'Correr, saltar, escalar, nadar e aguentar esforço. Também usada em perseguições a pé.'],
      ['Briga', 'Física', 'Lutar desarmado ou com garras e presas: socos, chaves, agarrões e a temida mordida.'],
      ['Ofícios', 'Física', 'Criar e consertar coisas com as mãos: arte, carpintaria, costura, culinária, mecânica básica.'],
      ['Condução', 'Física', 'Dirigir carros, motos e outros veículos em situações de risco, como fugas e perseguições.'],
      ['Armas de Fogo', 'Física', 'Usar pistolas, rifles e escopetas, cuidar das armas e reconhecer calibres.'],
      ['Ladroagem', 'Física', 'Abrir fechaduras, desarmar alarmes, bater carteiras e invadir lugares protegidos.'],
      ['Armas Brancas', 'Física', 'Lutar com facas, espadas, tacos, estacas e qualquer arma de combate corpo a corpo.'],
      ['Furtividade', 'Física', 'Mover-se sem ser notado, seguir alguém e se esconder nas sombras.'],
      ['Sobrevivência', 'Física', 'Sobreviver longe da cidade: achar abrigo do sol, rastrear, se orientar e caçar na natureza.'],
      ['Trato com Animais', 'Social', 'Entender, acalmar e treinar animais. Muitos bichos têm medo de vampiros, e essa perícia ajuda a contornar isso.'],
      ['Etiqueta', 'Social', 'Saber se comportar em qualquer ambiente, das cortes da Camarilla às festas da alta sociedade mortal.'],
      ['Intuição', 'Social', 'Ler emoções e intenções e perceber quando alguém mente ou esconde algo.'],
      ['Intimidação', 'Social', 'Assustar, ameaçar e coagir, com palavras, presença física ou violência implícita.'],
      ['Liderança', 'Social', 'Inspirar, comandar e manter a lealdade de um grupo, seja um bando de anarquistas ou uma equipe de carniçais.'],
      ['Performance', 'Social', 'Atuar, cantar, dançar, tocar instrumentos ou discursar diante de uma plateia.'],
      ['Persuasão', 'Social', 'Convencer alguém com argumentos, charme e retórica.'],
      ['Manha', 'Social', 'Conhecer as ruas: gírias, quem vende o quê e onde conseguir armas, informação e favores.'],
      ['Lábia', 'Social', 'Mentir, enganar e sustentar disfarces. Essencial para manter a Máscara.'],
      ['Erudição', 'Mental', 'Conhecimento acadêmico: história, literatura, artes, filosofia, direito e línguas.'],
      ['Prontidão', 'Mental', 'Perceber o ambiente e o perigo: notar uma emboscada, ouvir passos, sentir que algo está errado.'],
      ['Finanças', 'Mental', 'Lidar com dinheiro, investimentos, mercado e até lavagem de dinheiro. Muito útil para anciões.'],
      ['Investigação', 'Mental', 'Encontrar pistas, seguir rastros de papel, interrogar testemunhas e resolver mistérios.'],
      ['Medicina', 'Mental', 'Tratar ferimentos de mortais, diagnosticar doenças e entender o corpo, inclusive o de um vampiro.'],
      ['Ocultismo', 'Mental', 'Conhecimento sobre o sobrenatural, magia, lendas vampíricas e outras criaturas da noite.'],
      ['Política', 'Mental', 'Entender e jogar o jogo do poder, tanto entre mortais quanto entre os Membros.'],
      ['Ciência', 'Mental', 'Química, física, biologia e outras ciências, além de experimentos e pesquisas.'],
      ['Tecnologia', 'Mental', 'Computadores, redes, celulares, hacking e eletrônica moderna. Muitos anciões são péssimos nisso.']
    ]);
    this.cocSkillList = mk([
      ['Antropologia', 'Base 01%', 'Identificar e entender culturas, costumes e rituais de povos e grupos.'],
      ['Arqueologia', 'Base 01%', 'Datar e identificar artefatos antigos, reconhecer ruínas e técnicas de escavação.'],
      ['Armas de Fogo (Pistola)', 'Base 20%', 'Disparar revólveres e pistolas.'],
      ['Armas de Fogo (Rifle/Espingarda)', 'Base 25%', 'Usar rifles e espingardas de caça ou de guerra.'],
      ['Arremessar', 'Base 20%', 'Lançar objetos com precisão: facas, pedras, granadas, frascos.'],
      ['Arte/Ofício', 'Base 05%', 'Uma habilidade artística ou técnica: pintura, fotografia, atuação, carpintaria, falsificação.'],
      ['Avaliação', 'Base 05%', 'Estimar o valor de antiguidades, joias e obras de arte e perceber falsificações.'],
      ['Cavalgar', 'Base 05%', 'Montar e controlar cavalos e outros animais de montaria.'],
      ['Charme', 'Base 15%', 'Conquistar alguém com simpatia, sedução ou bajulação.'],
      ['Chaveiro', 'Base 01%', 'Abrir fechaduras, cofres e trancas, e também consertá-los.'],
      ['Ciência', 'Base 01%', 'Conhecimento científico numa especialidade: química, física, biologia, astronomia, farmácia.'],
      ['Consertos Elétricos', 'Base 10%', 'Reparar e operar equipamentos elétricos: rádios, geradores, fiação.'],
      ['Consertos Mecânicos', 'Base 10%', 'Reparar máquinas, motores e mecanismos em geral.'],
      ['Contabilidade', 'Base 05%', 'Entender livros contábeis, notar fraudes e seguir o caminho do dinheiro.'],
      ['Crédito', 'Base 00%', 'Representa a riqueza e o status do investigador. Define o padrão de vida e o que ele consegue comprar.'],
      ['Direito', 'Base 05%', 'Conhecimento de leis, tribunais e procedimentos legais.'],
      ['Dirigir Automóvel', 'Base 20%', 'Conduzir carros e caminhões, inclusive em perseguições e manobras perigosas.'],
      ['Disfarce', 'Base 05%', 'Mudar aparência, voz e trejeitos para se passar por outra pessoa.'],
      ['Encontrar', 'Base 25%', 'Notar detalhes: uma porta secreta, uma pista escondida, um rosto na janela.'],
      ['Escalar', 'Base 20%', 'Subir em paredes, árvores, penhascos e cordas.'],
      ['Escutar', 'Base 20%', 'Ouvir sons, conversas atrás da porta e passos se aproximando.'],
      ['Esquivar', 'Base DES ÷ 2', 'Desviar de ataques corpo a corpo e evitar perigos repentinos.'],
      ['Furtividade', 'Base 20%', 'Mover-se em silêncio e se esconder.'],
      ['História', 'Base 05%', 'Conhecer eventos passados, lugares e pessoas importantes.'],
      ['Intimidação', 'Base 15%', 'Assustar ou coagir alguém com ameaças ou força.'],
      ['Lábia', 'Base 05%', 'Enganar com conversa rápida, mentiras convincentes e jogo de cintura.'],
      ['Língua Nativa', 'Base EDU', 'Falar, ler e escrever o próprio idioma.'],
      ['Outra Língua', 'Base 01%', 'Falar, ler e escrever um idioma estrangeiro, inclusive línguas mortas como o latim.'],
      ['Lutar (Briga)', 'Base 25%', 'Combate corpo a corpo com punhos, chutes, cabeçadas ou armas improvisadas.'],
      ['Medicina', 'Base 01%', 'Diagnosticar e tratar doenças e ferimentos graves. Ajuda a recuperar pontos de vida com o tempo.'],
      ['Mythos de Cthulhu', 'Base 00%', 'Conhecimento sobre os horrores cósmicos. Não pode ser comprada na criação: cresce com experiências e tomos, e reduz a Sanidade máxima.'],
      ['Mundo Natural', 'Base 10%', 'Conhecimento popular sobre plantas, animais, clima e a vida no campo.'],
      ['Nadar', 'Base 20%', 'Nadar e evitar o afogamento.'],
      ['Navegação', 'Base 10%', 'Encontrar o caminho com mapas, bússola, estrelas e pontos de referência.'],
      ['Ocultismo', 'Base 05%', 'Conhecer magia popular, sociedades secretas, alquimia e superstições. Não é o mesmo que o Mythos verdadeiro.'],
      ['Operar Maquinário Pesado', 'Base 01%', 'Usar tratores, guindastes, escavadeiras e máquinas industriais.'],
      ['Persuasão', 'Base 10%', 'Convencer alguém com argumentos lógicos e conversa paciente.'],
      ['Pilotar', 'Base 01%', 'Pilotar aviões, barcos ou dirigíveis, conforme a especialidade.'],
      ['Prestidigitação', 'Base 10%', 'Truques de mão, bater carteiras e esconder objetos.'],
      ['Primeiros Socorros', 'Base 30%', 'Tratar ferimentos rapidamente e estabilizar quem está morrendo. Recupera 1 ponto de vida.'],
      ['Psicanálise', 'Base 01%', 'Tratar traumas mentais e ajudar outro investigador a recuperar Sanidade.'],
      ['Psicologia', 'Base 10%', 'Perceber as intenções e o estado emocional de uma pessoa e se ela está mentindo.'],
      ['Rastrear', 'Base 10%', 'Seguir pegadas e rastros de pessoas e animais.'],
      ['Saltar', 'Base 20%', 'Pular obstáculos e valas e cair de alturas sem se machucar.'],
      ['Sobrevivência', 'Base 10%', 'Sobreviver em ambientes hostis: deserto, mar, ártico, selva.'],
      ['Usar Bibliotecas', 'Base 20%', 'Encontrar livros, jornais e documentos em bibliotecas e arquivos.']
    ]);
    this.occupations = [
      { name: 'Antiquário', sub: 'Todo objeto antigo guarda uma história, e algumas não deveriam ser contadas.', tag: 'Ocupação clássica', story: 'Colecionadores e negociantes de antiguidades vivem cercados de livros raros, estatuetas e relíquias de origem duvidosa. É exatamente esse o tipo de pessoa que um dia compra a caixa errada num leilão e começa a ouvir sussurros vindos de dentro dela.', extra: 'Ótimo para campanhas na Nova Inglaterra dos anos 1920, com acesso natural a objetos do Mythos e a uma rede de contatos de colecionadores, acadêmicos e receptadores.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '30 – 70', listATitle: 'Perícias da ocupação', listA: ['Avaliação', 'Arte/Ofício', 'História', 'Usar Bibliotecas', 'Outra Língua', 'Uma perícia social (Charme, Lábia, Intimidação ou Persuasão)', 'Encontrar', 'Uma perícia pessoal à escolha'], listBTitle: 'Exemplos de investigador', listB: ['Dono de loja de antiguidades em Arkham', 'Herdeira que cuida da coleção do avô desaparecido', 'Leiloeiro que vende peças roubadas de museus'] },
      { name: 'Arqueólogo', sub: 'Algumas ruínas foram enterradas de propósito.', tag: 'Ocupação clássica', story: 'Escavam civilizações esquecidas em desertos, selvas e geleiras. Muitas vezes são os primeiros a encontrar provas de que a humanidade não foi a primeira a dominar a Terra, e de que talvez não seja a última.', extra: 'Perfeito para aventuras de expedição: Egito, Antártida, Austrália, Amazônia. Combina com cenários como Nas Montanhas da Loucura e as Máscaras de Nyarlathotep.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '10 – 40', listATitle: 'Perícias da ocupação', listA: ['Avaliação', 'Arqueologia', 'História', 'Outra Língua', 'Usar Bibliotecas', 'Encontrar', 'Mecânica', 'Navegação ou Ciência'], listBTitle: 'Exemplos de investigador', listB: ['Professor da Universidade Miskatonic em expedição', 'Caçador de relíquias com fama duvidosa', 'Pesquisadora que estuda inscrições impossíveis'] },
      { name: 'Artista', sub: 'Quem cria, às vezes enxerga demais.', tag: 'Ocupação criativa', story: 'Pintores, escultores, músicos e escritores são sensíveis ao que os outros não percebem. Nas histórias de Lovecraft, são muitas vezes os primeiros a sonhar com cidades submersas e geometrias impossíveis.', extra: 'Ótimo para quem quer um investigador sensível a sonhos, visões e cultos que se escondem em círculos boêmios e galerias.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (POD × 2 ou DES × 2)', bLabel: 'Crédito', bValue: '9 – 50', listATitle: 'Perícias da ocupação', listA: ['Arte/Ofício', 'História ou Ciências Naturais', 'Uma perícia social', 'Outra Língua', 'Psicologia', 'Encontrar', 'Duas perícias pessoais'], listBTitle: 'Exemplos de investigador', listB: ['Pintor que retrata criaturas dos próprios pesadelos', 'Violinista que toca músicas que não deveriam existir', 'Escritora de contos de horror que descobre que eram reais'] },
      { name: 'Detetive Particular', sub: 'O caso parecia simples. Nunca é.', tag: 'Ocupação investigativa', story: 'Contratados para encontrar pessoas desaparecidas, provar traições ou recuperar objetos roubados. O problema é que, às vezes, a pessoa desaparecida não quer, ou não pode mais, ser encontrada.', extra: 'O investigador mais versátil para iniciantes: sabe seguir pistas, lidar com polícia e criminosos e se defender quando necessário.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (DES × 2 ou FOR × 2)', bLabel: 'Crédito', bValue: '9 – 30', listATitle: 'Perícias da ocupação', listA: ['Arte/Ofício (Fotografia)', 'Disfarce', 'Direito', 'Usar Bibliotecas', 'Uma perícia social', 'Psicologia', 'Encontrar', 'Uma perícia pessoal (Chaveiro ou Armas de Fogo)'], listBTitle: 'Exemplos de investigador', listB: ['Ex-policial com escritório em Boston', 'Detetive contratada por uma viúva rica', 'Investigador de seguros que desconfia de tudo'] },
      { name: 'Jornalista', sub: 'A verdade é a melhor manchete. Às vezes, a última.', tag: 'Ocupação investigativa', story: 'Repórteres caçam histórias, entrevistam testemunhas e entram onde não deveriam. São ótimos em juntar pedaços de informação espalhados em jornais antigos, arquivos e conversas de bar.', extra: 'Ideal para campanhas urbanas e conspirações: tem acesso a arquivos de jornal, contatos e uma desculpa para fazer perguntas em qualquer lugar.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '9 – 30', listATitle: 'Perícias da ocupação', listA: ['Arte/Ofício (Fotografia)', 'História', 'Usar Bibliotecas', 'Língua Nativa', 'Uma perícia social', 'Psicologia', 'Encontrar', 'Duas perícias pessoais'], listBTitle: 'Exemplos de investigador', listB: ['Repórter policial do Arkham Advertiser', 'Fotógrafa de jornal sensacionalista', 'Correspondente de guerra que voltou diferente'] },
      { name: 'Médico', sub: 'Já viu muitos corpos. Nenhum como aquele.', tag: 'Ocupação acadêmica', story: 'Clínicos, cirurgiões e legistas trazem conhecimento que salva vidas na mesa: Medicina e Primeiros Socorros. Também são chamados para examinar mortes estranhas e pacientes com sintomas impossíveis.', extra: 'Peça essencial em qualquer grupo. Médicos ajudam a recuperar pontos de vida e podem identificar quando algo não é natural.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '30 – 80', listATitle: 'Perícias da ocupação', listA: ['Primeiros Socorros', 'Medicina', 'Outra Língua (Latim)', 'Psicologia', 'Ciência (Biologia)', 'Ciência (Farmácia)', 'Duas perícias acadêmicas ou pessoais'], listBTitle: 'Exemplos de investigador', listB: ['Legista que examina corpos sem sangue', 'Médico de interior com pacientes que sonham igual', 'Cirurgiã de guerra com nervos de aço'] },
      { name: 'Policial', sub: 'Proteger e servir. Mesmo contra o que não tem nome.', tag: 'Ocupação de ação', story: 'Detetives de polícia e patrulheiros estão sempre na linha de frente dos crimes estranhos: assassinatos ritualísticos, desaparecimentos em massa, cultos escondidos. Têm autoridade e armas, mas pouca resposta para o que encontram.', extra: 'Dá acesso a cenas de crime, registros e reforço policial. Também pode trazer conflitos com superiores que querem o caso encerrado rápido.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (DES × 2 ou FOR × 2)', bLabel: 'Crédito', bValue: '9 – 30 (Detetive 20 – 50)', listATitle: 'Perícias da ocupação', listA: ['Lutar (Briga)', 'Armas de Fogo', 'Primeiros Socorros', 'Uma perícia social', 'Direito', 'Psicologia', 'Encontrar', 'Dirigir Automóvel ou Cavalgar'], listBTitle: 'Exemplos de investigador', listB: ['Detetive de homicídios de Chicago', 'Xerife de cidadezinha costeira', 'Agente federal da Lei Seca'] },
      { name: 'Professor', sub: 'O conhecimento é perigoso. O conhecimento proibido, mais ainda.', tag: 'Ocupação acadêmica', story: 'Acadêmicos da Universidade Miskatonic e de outras instituições estão no centro de muitas histórias do Mythos. Leem textos antigos, traduzem inscrições e, cedo ou tarde, encontram o Necronomicon ou algo pior.', extra: 'Excelente para quem quer pesquisar, decifrar tomos do Mythos e resolver enigmas. Menos útil quando as coisas partem para a violência.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '20 – 70', listATitle: 'Perícias da ocupação', listA: ['Usar Bibliotecas', 'Outra Língua', 'Língua Nativa', 'Psicologia', 'Quatro perícias da especialidade (História, Ciência, Arqueologia...)'], listBTitle: 'Exemplos de investigador', listB: ['Professor de línguas mortas da Miskatonic', 'Antropóloga que estuda cultos rurais', 'Físico obcecado por geometrias impossíveis'] },
      { name: 'Diletante', sub: 'Dinheiro, tempo livre e curiosidade demais.', tag: 'Ocupação social', story: 'Ricos herdeiros que não precisam trabalhar e gastam o tempo em viagens, festas e hobbies excêntricos. Têm dinheiro para financiar expedições, subornar quem for preciso e entrar em qualquer clube fechado.', extra: 'O Crédito alto resolve muitos problemas na mesa. É uma ótima escolha para quem gosta de interpretar personagens carismáticos e cheios de contatos.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + APA × 2', bLabel: 'Crédito', bValue: '50 – 99', listATitle: 'Perícias da ocupação', listA: ['Arte/Ofício', 'Armas de Fogo', 'Outra Língua', 'Cavalgar', 'Uma perícia social', 'Três perícias pessoais'], listBTitle: 'Exemplos de investigador', listB: ['Herdeiro que financia a expedição do grupo', 'Socialite que coleciona ocultismo por diversão', 'Aviador aventureiro de família rica'] },
      { name: 'Clérigo', sub: 'A fé é um escudo. Até encontrar um deus de verdade.', tag: 'Ocupação social', story: 'Padres, pastores e rabinos acompanham suas comunidades nas horas mais escuras. Ouvem confissões, conhecem segredos de todos e são chamados quando algo parece estar além da compreensão humana.', extra: 'Bom para histórias de cidade pequena e para interpretar o choque entre a fé e o horror cósmico.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '9 – 60', listATitle: 'Perícias da ocupação', listA: ['Contabilidade', 'História', 'Usar Bibliotecas', 'Escutar', 'Outra Língua', 'Uma perícia social', 'Psicologia', 'Uma perícia pessoal'], listBTitle: 'Exemplos de investigador', listB: ['Padre de uma paróquia em Innsmouth', 'Pastor que ouviu uma confissão impossível', 'Freira encarregada dos arquivos da diocese'] },
      { name: 'Soldado', sub: 'Sobreviveu à Grande Guerra. Agora enfrenta algo maior.', tag: 'Ocupação de ação', story: 'Veteranos da Primeira Guerra Mundial ou militares em serviço. Sabem lutar, atirar e manter a calma sob fogo. Muitos voltaram das trincheiras com traumas e histórias que ninguém acredita.', extra: 'O músculo do grupo. Ótimo para proteger os investigadores mais frágeis e interpretar um personagem marcado pela guerra.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (DES × 2 ou FOR × 2)', bLabel: 'Crédito', bValue: '9 – 30', listATitle: 'Perícias da ocupação', listA: ['Escalar ou Nadar', 'Esquivar', 'Lutar', 'Armas de Fogo', 'Furtividade', 'Sobrevivência', 'Primeiros Socorros ou Mecânica', 'Outra Língua'], listBTitle: 'Exemplos de investigador', listB: ['Veterano das trincheiras com pesadelos recorrentes', 'Sargento que liderou uma patrulha que nunca voltou', 'Enfermeira militar acostumada ao caos'] },
      { name: 'Bibliotecário', sub: 'Guardião dos livros. Inclusive dos que não deveriam ser lidos.', tag: 'Ocupação acadêmica', story: 'Organizam acervos, conhecem cada estante e sabem exatamente onde está aquele livro que alguém pediu de forma suspeita. Na Biblioteca da Miskatonic, guardam alguns dos tomos mais perigosos do mundo.', extra: 'O mestre da pesquisa. Encontra a pista que o grupo precisa em minutos, mas sofre quando precisa sair dos corredores silenciosos.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '9 – 35', listATitle: 'Perícias da ocupação', listA: ['Contabilidade', 'Usar Bibliotecas', 'Outra Língua', 'Língua Nativa', 'Quatro perícias pessoais ou de especialidade'], listBTitle: 'Exemplos de investigador', listB: ['Guardião da seção restrita da Miskatonic', 'Arquivista de jornal que lembra de tudo', 'Bibliotecária de cidade pequena com diários estranhos'] },
      { name: 'Alienista', sub: 'Estuda a mente. Até ela começar a desmoronar.', tag: 'Ocupação acadêmica', story: 'Os psiquiatras dos anos 1920 trabalham em sanatórios como o de Arkham, cuidando de pacientes que viram coisas inomináveis. Ouvem histórias de seres de outras dimensões e precisam decidir se é loucura ou verdade.', extra: 'Pode tratar a perda de Sanidade dos colegas com Psicanálise, algo muito valioso em campanhas longas.', aLabel: 'Pontos de perícia', aValue: 'EDU × 4', bLabel: 'Crédito', bValue: '10 – 60', listATitle: 'Perícias da ocupação', listA: ['Direito', 'Escutar', 'Medicina', 'Outra Língua', 'Psicanálise', 'Psicologia', 'Ciência (Biologia ou Farmácia)', 'Uma perícia pessoal'], listBTitle: 'Exemplos de investigador', listB: ['Diretor do Sanatório de Arkham', 'Psiquiatra que estuda sonhos compartilhados', 'Médica que acredita nos pacientes'] },
      { name: 'Motorista', sub: 'Conhece todas as estradas. Até as que não estão no mapa.', tag: 'Ocupação prática', story: 'Chofers, taxistas e motoristas de caminhão levam pessoas e cargas para todo lado. Ouvem conversas no banco de trás, conhecem atalhos e sabem quando é hora de pisar fundo.', extra: 'Útil em fugas e perseguições. Ótimo para quem quer um investigador do povo, com contatos nas ruas.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (DES × 2 ou FOR × 2)', bLabel: 'Crédito', bValue: '9 – 20', listATitle: 'Perícias da ocupação', listA: ['Contabilidade', 'Dirigir Automóvel', 'Escutar', 'Uma perícia social', 'Mecânica', 'Navegação', 'Psicologia', 'Uma perícia pessoal'], listBTitle: 'Exemplos de investigador', listB: ['Chofer de uma família rica e cheia de segredos', 'Taxista que pegou o passageiro errado', 'Caminhoneiro que viu luzes estranhas na estrada'] },
      { name: 'Criminoso', sub: 'Conhece o submundo. Mas existe um submundo ainda mais fundo.', tag: 'Ocupação de ação', story: 'Contrabandistas, ladrões e capangas da Lei Seca vivem à margem da lei. Têm contatos no crime organizado e habilidades que investigadores respeitáveis não admitem ter, como abrir fechaduras e sumir na multidão.', extra: 'Excelente para invadir mansões de cultistas e conseguir armas sem perguntas. Bom para interpretar alguém em busca de redenção.', aLabel: 'Pontos de perícia', aValue: 'EDU × 2 + (DES × 2 ou FOR × 2)', bLabel: 'Crédito', bValue: '5 – 65', listATitle: 'Perícias da ocupação', listA: ['Uma perícia social', 'Psicologia', 'Encontrar', 'Furtividade', 'Avaliação, Disfarce, Lutar, Armas de Fogo, Chaveiro, Mecânica ou Prestidigitação (4)'], listBTitle: 'Exemplos de investigador', listB: ['Contrabandista de bebida pelos portos', 'Arrombadora que roubou o livro errado', 'Capanga da máfia que quer sair da vida'] }
    ];
    this.creatures = [
      { name: 'Profundo', sub: 'Eles vieram do mar, e sempre voltam para ele.', tag: 'Raça servidora', story: 'Humanoides anfíbios com escamas, guelras e olhos que nunca piscam. Vivem em cidades submersas e servem a Dagon e Hidra, adorando o Grande Cthulhu. Fazem pactos com vilarejos costeiros: peixes e ouro em troca de casamentos com os humanos.', extra: 'Os filhos desses pactos parecem humanos, mas com o tempo ganham o "aspecto de Innsmouth" e um dia sentem o chamado do oceano. Profundos são imortais e só morrem de forma violenta.', aLabel: 'Perda de Sanidade', aValue: '0 / 1D6', bLabel: 'Onde aparece', bValue: 'Vilarejos costeiros', listATitle: 'Características', listA: ['Fortes e resistentes, atacam em grupo', 'Respiram na água e no ar', 'Cultuam Dagon, Hidra e Cthulhu', 'Formam famílias híbridas com humanos'], listBTitle: 'Ganchos de aventura', listB: ['Uma cidadezinha onde todos têm o mesmo olhar', 'Um investigador descobre que tem sangue de Profundo', 'Navios desaparecendo perto de um recife'] },
      { name: 'Carniçal', sub: 'Eles comem os mortos. E às vezes já foram humanos.', tag: 'Raça servidora', story: 'Criaturas de rosto canino, pele borrachuda e unhas afiadas, que vivem em túneis sob cemitérios e se alimentam de cadáveres. Muitos já foram pessoas que, por gosto ou maldição, foram mudando aos poucos.', extra: 'Nem sempre são inimigos: alguns negociam com investigadores e conhecem passagens para as Terras dos Sonhos.', aLabel: 'Perda de Sanidade', aValue: '0 / 1D6', bLabel: 'Onde aparece', bValue: 'Cemitérios e túneis', listATitle: 'Características', listA: ['Mordida e garras', 'Enxergam no escuro', 'Comunicam-se com uivos e sussurros', 'Ligados às Terras dos Sonhos'], listBTitle: 'Ganchos de aventura', listB: ['Covas vazias no cemitério da cidade', 'Um artista pinta retratos de carniçais com perfeição', 'Um parente desaparecido reaparece mudado'] },
      { name: 'Mi-Go', sub: 'Os fungos de Yuggoth querem seus cérebros. Literalmente.', tag: 'Raça independente', story: 'Seres alienígenas parecidos com crustáceos rosados de asas membranosas e cabeça coberta de antenas. Vêm de Yuggoth (Plutão) para minerar metais raros nas montanhas da Terra.', extra: 'São cientistas brilhantes: conseguem retirar o cérebro de uma pessoa e guardá-lo vivo num cilindro para levá-lo pelas estrelas.', aLabel: 'Perda de Sanidade', aValue: '0 / 1D6', bLabel: 'Onde aparece', bValue: 'Montanhas isoladas', listATitle: 'Características', listA: ['Voam pelo espaço sem nave', 'Tecnologia muito avançada', 'Imitam vozes humanas com zumbidos', 'Não aparecem bem em fotografias'], listBTitle: 'Ganchos de aventura', listB: ['Pegadas estranhas nas montanhas de Vermont', 'Um amigo manda cartas, mas a letra mudou', 'Um cilindro de metal que pede ajuda'] },
      { name: 'Shoggoth', sub: 'Tekeli-li! Tekeli-li!', tag: 'Raça servidora', story: 'Massas de protoplasma negro e borbulhante, cheias de olhos que surgem e desaparecem. Foram criados pelas Coisas Ancestrais como escravos, mas se rebelaram e destruíram seus criadores.', extra: 'Uma das criaturas mais aterrorizantes do jogo: enormes, quase impossíveis de ferir e capazes de esmagar um grupo inteiro.', aLabel: 'Perda de Sanidade', aValue: '1D6 / 1D20', bLabel: 'Onde aparece', bValue: 'Ruínas antigas e subterrâneos', listATitle: 'Características', listA: ['Moldam o próprio corpo à vontade', 'Regeneram ferimentos', 'Engolem e esmagam vítimas', 'Imitam os sons de seus antigos mestres'], listBTitle: 'Ganchos de aventura', listB: ['Uma expedição à Antártida encontra uma cidade morta', 'Um túnel de metrô onde o ar cheira a algo vivo', 'O último sobrevivente só repete uma palavra'] },
      { name: 'Coisa Ancestral', sub: 'Eles governavam a Terra quando ela ainda era jovem.', tag: 'Raça independente', story: 'Seres com corpo em forma de barril, asas e tentáculos, que vieram das estrelas há bilhões de anos. Construíram cidades colossais na Antártida e criaram a vida na Terra, incluindo os shoggoths.', extra: 'Não são exatamente maus: são cientistas antigos, curiosos e alienígenas. Mas encontrar um vivo é um choque para qualquer investigador.', aLabel: 'Perda de Sanidade', aValue: '0 / 1D6', bLabel: 'Onde aparece', bValue: 'Antártida e ruínas', listATitle: 'Características', listA: ['Sobrevivem no gelo e no fundo do mar', 'Voam com asas membranosas', 'Inteligência científica avançada', 'Odiavam e temiam os shoggoths'], listBTitle: 'Ganchos de aventura', listB: ['Fósseis que não deveriam existir', 'Murais que contam a história da Terra', 'Uma criatura congelada que desperta'] },
      { name: 'Byakhee', sub: 'Montaria das estrelas, servos de Hastur.', tag: 'Raça servidora', story: 'Criaturas aladas meio inseto, meio ave e meio cadáver, que voam pelo espaço entre as estrelas. Servem a Hastur e podem ser invocados para levar feiticeiros até mundos distantes.', extra: 'Úteis tanto como inimigos quanto como montaria para investigadores desesperados, desde que tenham o hidromel espacial que protege o corpo no vácuo.', aLabel: 'Perda de Sanidade', aValue: '1 / 1D6', bLabel: 'Onde aparece', bValue: 'Céus noturnos', listATitle: 'Características', listA: ['Voam no espaço', 'Garras e mordida que sugam sangue', 'Atendem a um apito mágico', 'Ligados a Hastur e ao Rei de Amarelo'], listBTitle: 'Ganchos de aventura', listB: ['Um feiticeiro some do telhado numa noite sem lua', 'Um apito de pedra encontrado num túmulo', 'Viagem forçada até Aldebarã'] },
      { name: 'Cão de Tíndalos', sub: 'Eles caçam pelos ângulos do tempo.', tag: 'Raça independente', story: 'Predadores que vivem nas profundezas do tempo, onde tudo é feito de ângulos. Quem viaja pelo passado ou mexe com o tempo chama a atenção deles, e eles nunca param de caçar a vítima.', extra: 'Surgem como fumaça saindo de cantos de paredes. A única defesa conhecida é viver num quarto sem cantos, todo arredondado.', aLabel: 'Perda de Sanidade', aValue: '1D3 / 1D20', bLabel: 'Onde aparece', bValue: 'Qualquer canto, em qualquer época', listATitle: 'Características', listA: ['Atravessam o tempo e o espaço', 'Língua que drena a vida', 'Impossível de escapar sem magia', 'Não suportam superfícies curvas'], listBTitle: 'Ganchos de aventura', listB: ['Um cientista que tomou uma droga para ver o passado', 'Um quarto todo arredondado e coberto de gesso', 'Cheiro horrível que vem dos cantos da casa'] },
      { name: 'Grande Raça de Yith', sub: 'Eles trocam de corpo com você. Para estudar a história.', tag: 'Raça independente', story: 'Mentes de uma raça antiga que escapou da destruição projetando a consciência através do tempo. Trocam de corpo com pessoas de várias épocas para estudar a história do universo e montar uma biblioteca colossal.', extra: 'A vítima passa meses ou anos "fora de si", e quem estava no corpo dela age de forma estranha. Quando volta, sonha com uma cidade de pedra cheia de cones gigantes.', aLabel: 'Perda de Sanidade', aValue: '0 / 1D6', bLabel: 'Onde aparece', bValue: 'Mentes de qualquer época', listATitle: 'Características', listA: ['Troca de mentes através do tempo', 'Arquivo de toda a história', 'Tecnologia muito avançada', 'Inimigos de seres chamados Pólipos Voadores'], listBTitle: 'Ganchos de aventura', listB: ['Um professor que esqueceu os últimos cinco anos', 'Ruínas no deserto australiano', 'Um amigo que de repente fala línguas mortas'] },
      { name: 'Vampiro Estelar', sub: 'Invisível, até ficar cheio de sangue.', tag: 'Raça servidora', story: 'Criaturas invisíveis que vivem entre as estrelas e podem ser invocadas por feiticeiros. Só se tornam visíveis depois de se alimentar, quando o sangue da vítima enche o corpo e revela uma massa de tentáculos e garras.', extra: 'Perfeitos para cenas de horror: risadas no ar, uma vítima sendo erguida e o sangue revelando a forma do monstro.', aLabel: 'Perda de Sanidade', aValue: '1 / 1D10', bLabel: 'Onde aparece', bValue: 'Invocado por feiticeiros', listATitle: 'Características', listA: ['Invisível até se alimentar', 'Suga sangue com garras e tentáculos', 'Ri de forma aguda e terrível', 'Invocado com tomos do Mythos'], listBTitle: 'Ganchos de aventura', listB: ['Um escritor de horror morre de forma impossível', 'Um tomo emprestado que nunca deveria ser lido', 'Uma risada no escuro antes da tragédia'] },
      { name: 'Cthulhu', sub: 'Na sua casa em R\'lyeh, o morto Cthulhu espera sonhando.', tag: 'Grande Antigo', story: 'O mais famoso dos Grandes Antigos. Gigantesco, com cabeça de polvo, corpo humanoide e asas de dragão, ele dorme na cidade submersa de R\'lyeh, no Pacífico. Seus sonhos atravessam o mundo e enlouquecem artistas e sensíveis.', extra: 'Quando as estrelas estiverem certas, R\'lyeh vai emergir e ele vai acordar. Cultos espalhados pelo mundo trabalham para esse dia chegar.', aLabel: 'Perda de Sanidade', aValue: '1D10 / 1D100', bLabel: 'Onde aparece', bValue: 'R\'lyeh, no Pacífico Sul', listATitle: 'Características', listA: ['Envia sonhos a quem é sensível', 'Regenera o corpo mesmo quando destruído', 'Servido por Profundos e cultos humanos', 'Encontrá-lo costuma ser o fim da campanha'], listBTitle: 'Ganchos de aventura', listB: ['Artistas do mundo todo sonham com a mesma cidade', 'Um navio encontra uma ilha que não existe nos mapas', 'Um culto nos pântanos da Louisiana'] },
      { name: 'Nyarlathotep', sub: 'O Caos Rastejante. O único que sorri de volta.', tag: 'Deus Exterior', story: 'O mensageiro dos Deuses Exteriores, e o único que gosta de andar entre os humanos. Tem mil formas: um faraó sombrio, um homem negro de olhar penetrante, um monstro sem rosto. Adora manipular, enganar e ver a humanidade se destruir.', extra: 'É o vilão perfeito para campanhas longas, porque pode aparecer como aliado, conselheiro ou patrono, até revelar quem realmente é.', aLabel: 'Perda de Sanidade', aValue: 'Varia pela forma (até 1D100)', bLabel: 'Onde aparece', bValue: 'Em qualquer lugar', listATitle: 'Características', listA: ['Mil máscaras e formas', 'Manipula pessoas e cultos', 'Oferece conhecimento em troca de ruína', 'Mais interessado no sofrimento do que na destruição'], listBTitle: 'Ganchos de aventura', listB: ['Um conferencista que faz demonstrações "científicas"', 'Um patrono generoso demais', 'Cultos diferentes ao redor do mundo que servem ao mesmo mestre'] },
      { name: 'Hastur', sub: 'O Inominável. Não diga o nome três vezes.', tag: 'Grande Antigo', story: 'Uma entidade ligada ao lago de Hali e à cidade de Carcosa, perto da estrela Aldebarã. Muitas vezes aparece como o Rei de Amarelo, uma figura de manto esfarrapado e máscara pálida.', extra: 'Sua influência se espalha por uma peça de teatro proibida, O Rei de Amarelo, que leva à loucura quem lê o segundo ato.', aLabel: 'Perda de Sanidade', aValue: '1D10 / 1D100', bLabel: 'Onde aparece', bValue: 'Carcosa e a peça proibida', listATitle: 'Características', listA: ['Servido pelos byakhee', 'Ligado ao Signo Amarelo', 'Inimigo de Cthulhu', 'Corrompe por meio da arte proibida'], listBTitle: 'Ganchos de aventura', listB: ['Uma companhia de teatro estreia uma peça nova', 'Um símbolo amarelo pichado pela cidade', 'Atores que somem depois da apresentação'] },
      { name: 'Shub-Niggurath', sub: 'A Cabra Negra dos Bosques com Mil Filhotes.', tag: 'Deus Exterior', story: 'Uma deusa da fertilidade monstruosa, cultuada em bosques escuros e rituais rurais. É uma massa de tentáculos, bocas e cascos que gera criaturas sem parar.', extra: 'Seus filhotes, os Jovens Sombrios, parecem árvores retorcidas que andam. Cultos rurais costumam adorá-la em clareiras durante festivais antigos.', aLabel: 'Perda de Sanidade', aValue: '1D10 / 1D100', bLabel: 'Onde aparece', bValue: 'Bosques e clareiras', listATitle: 'Características', listA: ['Gera criaturas sem parar', 'Cultuada em rituais de fertilidade', 'Servida pelos Jovens Sombrios', 'Ligada a festivais rurais antigos'], listBTitle: 'Ganchos de aventura', listB: ['Uma colheita farta demais numa cidade pobre', 'Árvores que mudam de lugar à noite', 'Um festival de primavera com cantos estranhos'] },
      { name: 'Azathoth', sub: 'O Sultão Demoníaco no centro do caos.', tag: 'Deus Exterior', story: 'O senhor de todos os Deuses Exteriores, uma massa cega e idiota de caos que borbulha no centro do universo, cercado por flautas e tambores enlouquecedores. Dizem que a realidade inteira é apenas um sonho dele.', extra: 'Não age por vontade própria: é invocado por feiticeiros loucos. Encontrar Azathoth é quase sempre o fim, não só do investigador, mas de tudo à volta.', aLabel: 'Perda de Sanidade', aValue: '1D10 / 1D100', bLabel: 'Onde aparece', bValue: 'Centro do universo', listATitle: 'Características', listA: ['Poder absoluto e sem mente', 'Cercado de flautistas cósmicos', 'Nyarlathotep é seu mensageiro', 'Sua invocação pode destruir uma cidade'], listBTitle: 'Ganchos de aventura', listB: ['Um culto que quer "acordar o sonhador"', 'Sons de flauta que ninguém mais ouve', 'Um ritual que precisa ser impedido a qualquer custo'] }
    ];
    this.clans = [
      { name: 'Brujah', nick: 'Os Rebeldes · "Ralé"', sect: 'Anarquistas', disciplines: ['Rapidez', 'Potência', 'Presença'], story: 'Nas noites antigas, os Brujah eram filósofos e guerreiros que sonhavam com uma sociedade perfeita entre vampiros e mortais, e dizem que essa utopia chegou a existir em Cartago antes de ser destruída por seus rivais. A perda nunca foi esquecida. Hoje são idealistas, punks, ativistas e brigões que desafiam toda autoridade.', role: 'Formam a espinha dorsal do Movimento Anarquista e foram decisivos para romper com a Camarilla. Onde há uma revolta, um protesto ou uma briga de bar, provavelmente há um Brujah no meio dela.', baneName: 'Fúria Violenta', bane: 'O sangue ferve com facilidade. Resistir a um frenesi de fúria fica mais difícil, com penalidade igual à Severidade da Perdição.', compName: 'Rebelião', comp: 'O vampiro precisa se opor a alguém ou algo, seja uma ordem, uma regra ou o líder do grupo, até conseguir desafiá-lo de verdade.', examples: ['Professor de filosofia expulso da universidade', 'Líder de um coletivo punk que protege o bairro', 'Ex-boxeador que luta contra os anciões da cidade'] },
      { name: 'Gangrel', nick: 'Os Selvagens · "Animais"', sect: 'Anarquistas / Independentes', disciplines: ['Animalismo', 'Fortitude', 'Metamorfose'], story: 'Andarilhos que sempre preferiram estradas, florestas e becos às cortes dos anciões. São os vampiros mais próximos da Besta interior e a enxergam como parte de si, não como inimiga. Em 2011 abandonaram oficialmente a Camarilla, cansados das políticas de salão.', role: 'Sobreviventes natos, servem como batedores, guarda-costas e mensageiros entre cidades. Viram lobos, morcegos ou névoa e dormem na própria terra.', baneName: 'Traços Animais', bane: 'Cada frenesi deixa uma marca física ou de comportamento animal: olhos de gato, pelos, rosnados. Elas reduzem atributos e duram uma noite ou mais.', compName: 'Sentimento Feral', comp: 'A Besta toma o controle da comunicação: o vampiro só consegue rosnar, agir por instinto e tem dificuldade com fala e raciocínio complexo.', examples: ['Motociclista que vive entre uma cidade e outra', 'Guarda-parque que nunca volta para casa', 'Sobrevivente de rua que fala com os cães'] },
      { name: 'Malkaviano', nick: 'Os Videntes · "Lunáticos"', sect: 'Camarilla', disciplines: ['Auspícios', 'Dominação', 'Ofuscação'], story: 'Todo Malkaviano carrega uma forma de loucura no sangue. Em troca, enxerga verdades que os outros ignoram: profecias, padrões ocultos, segredos sussurrados pelo próprio mundo. Muitos acreditam estar ligados uns aos outros por uma espécie de rede mental compartilhada.', role: 'Oráculos e conselheiros temidos da Camarilla, e também seus agentes mais imprevisíveis. Ninguém sabe se as previsões deles são loucura ou visão.', baneName: 'Perturbação', bane: 'O vampiro sofre de um distúrbio mental permanente. Quando ele se manifesta, sofre penalidades em testes, conforme a Severidade da Perdição.', compName: 'Delírio', comp: 'A percepção se distorce. O vampiro confunde realidade e visão e sofre penalidade em Destreza, Manipulação, Autocontrole e Raciocínio até agir sobre o que acha que viu.', examples: ['Psiquiatra que ouve os pacientes nos sonhos', 'Influencer que prevê tragédias nos stories', 'Detetive que encontra pistas em padrões absurdos'] },
      { name: 'Nosferatu', nick: 'Os Ocultos · "Ratos"', sect: 'Camarilla / Anarquistas', disciplines: ['Animalismo', 'Ofuscação', 'Potência'], story: 'O Abraço os deforma de maneira monstruosa, e nenhuma máscara humana disfarça isso por muito tempo. Expulsos da superfície, aprenderam a viver nos esgotos, túneis e redes de computador. Desde que alguém precisa de um segredo, alguém precisa de um Nosferatu.', role: 'Mantêm a maior rede de informações dos Membros. Vendem segredos, vigiam tudo e trocam favores, e quase sempre sabem mais do que admitem.', baneName: 'Repulsivos', bane: 'Aparência monstruosa: falham automaticamente em se disfarçar de humanos e sofrem penalidade em testes Sociais de aparência.', compName: 'Criptofilia', comp: 'Obsessão por segredos: o vampiro se recusa a compartilhar informação e precisa descobrir algo escondido antes de seguir em frente.', examples: ['Hacker que mora nos túneis do metrô', 'Colecionador de chantagens da cidade', 'Ex-modelo que perdeu tudo no Abraço'] },
      { name: 'Toreador', nick: 'Os Estetas · "Degenerados"', sect: 'Camarilla', disciplines: ['Auspícios', 'Rapidez', 'Presença'], story: 'Amantes da arte, da beleza e da paixão. Muitos foram Abraçados por serem artistas talentosos ou simplesmente lindos, e transformam a eternidade numa busca obsessiva pela obra perfeita. São o coração social da Camarilla: dão as festas, definem modas e lembram a todos por que vale a pena manter a Máscara.', role: 'Mestres de salões, galerias e casas noturnas. Sua influência entre mortais famosos é enorme, e seu dom mais perigoso é fazer as pessoas desejarem agradá-los.', baneName: 'Estetas', bane: 'Ambientes feios ou sem beleza afetam o vampiro: sofre penalidade nos testes de disciplina enquanto estiver em um lugar assim.', compName: 'Obsessão', comp: 'O vampiro fica hipnotizado por algo belo e não consegue fazer mais nada até se afastar ou registrar aquela beleza de alguma forma.', examples: ['Estrela de música que nunca envelhece', 'Curadora de galeria de arte que manipula a cena', 'Fotógrafo que procura a imagem perfeita há 80 anos'] },
      { name: 'Tremere', nick: 'Os Feiticeiros · "Bruxos"', sect: 'Camarilla (abalada)', disciplines: ['Auspícios', 'Dominação', 'Feitiçaria de Sangue'], story: 'Começaram como uma ordem de magos humanos que, temendo perder a magia, roubaram a imortalidade dos vampiros por meio de rituais. Durante séculos foram rigidamente organizados em uma Pirâmide comandada de Viena, até que a Segunda Inquisição destruiu a sede. Hoje o clã está dividido em casas que disputam o legado.', role: 'Especialistas em magia de sangue, rituais e proteção. A Camarilla depende dos feitiços deles, mas nunca confia totalmente.', baneName: 'Sangue Deficiente', bane: 'O vitae do clã enfraqueceu: é muito mais difícil criar Laços de Sangue em outros vampiros e mortais.', compName: 'Perfeccionismo', comp: 'Nada é bom o bastante. O vampiro sofre penalidade em tudo até conseguir executar uma tarefa sem nenhum erro.', examples: ['Bibliotecário de um arquivo oculto', 'Pesquisadora que estuda o próprio sangue', 'Aprendiz que sobreviveu à queda da Pirâmide'] },
      { name: 'Ventrue', nick: 'Os Reis · "Sangue Azul"', sect: 'Camarilla', disciplines: ['Dominação', 'Fortitude', 'Presença'], story: 'Nobres, reis e magnatas desde as noites antigas. Os Ventrue acreditam ter nascido para governar e se consideram os guardiões da ordem vampírica. Foram os principais arquitetos da Camarilla e hoje ocupam cargos de Príncipe, comandam empresas, bancos e partidos.', role: 'Líderes e administradores. Onde houver poder, dinheiro e hierarquia, há um Ventrue puxando os fios com elegância.', baneName: 'Paladar Exigente', bane: 'Só conseguem se alimentar de um tipo específico de mortal (por exemplo: virgens, músicos, pessoas com sangue tipo O). Os outros não alimentam.', compName: 'Arrogância', comp: 'O vampiro precisa que alguém obedeça a uma ordem sua, e sofre penalidade em tudo até que isso aconteça.', examples: ['CEO de um banco centenário', 'Senador que governa à noite', 'Herdeira de uma família tradicional'] },
      { name: 'Banu Haqim', nick: 'Os Juízes · "Assassinos"', sect: 'Camarilla (recente)', disciplines: ['Rapidez', 'Feitiçaria de Sangue', 'Ofuscação'], story: 'Fundados como juízes e guardiões que puniam vampiros que caçavam outros vampiros. Por séculos foram temidos como assassinos de aluguel, mas hoje buscam um lugar respeitável e entraram na Camarilla. Seguem códigos rígidos de justiça e honra.', role: 'Executores, investigadores e guarda-costas. Quando a Camarilla precisa de alguém para julgar e punir, chama um Banu Haqim.', baneName: 'Viciados em Sangue', bane: 'O sangue de outros vampiros é irresistível. Ao provar vitae de um Membro, precisa testar para conseguir parar de beber.', compName: 'Julgamento', comp: 'O vampiro precisa punir quem violou o seu código moral, e só se acalma quando a justiça é feita.', examples: ['Advogada criminalista que julga à noite', 'Caçador de vampiros que quebraram a Máscara', 'Guarda-costas silencioso de um Príncipe'] },
      { name: 'Ministério', nick: 'Os Tentadores · "Serpentes"', sect: 'Independente', disciplines: ['Ofuscação', 'Presença', 'Metamorfose'], story: 'Antes conhecidos como Seguidores de Set, os Ministros acreditam que todas as amarras são correntes a serem quebradas: a moral, a fé, a lei. Organizam-se como uma religião e oferecem libertação para quem se dispõe a pagar o preço. São mestres dos vícios, da sedução e do comércio de pecados.', role: 'Pregadores, traficantes de desejos e conselheiros sedutores. Corrompem com gentileza e sempre têm o que você precisa.', baneName: 'Abominam a Luz', bane: 'Luz forte os incomoda: sofrem penalidade sob iluminação intensa e recebem dano extra da luz do sol.', compName: 'Transgressão', comp: 'O vampiro precisa levar alguém próximo a quebrar uma regra, um princípio ou uma convicção pessoal.', examples: ['Pastor de uma igreja que só abre à noite', 'Dono de um cassino clandestino', 'Coach de "liberdade pessoal" com seguidores fanáticos'] },
      { name: 'Lasombra', nick: 'Os Senhores das Sombras · "Guardiões"', sect: 'Ex-Sabá, buscando a Camarilla', disciplines: ['Dominação', 'Oblívio', 'Potência'], story: 'Aristocratas sombrios que lideraram o Sabá durante séculos. Seu sangue os liga ao Abismo, uma escuridão viva que eles moldam como garras e tentáculos. Recentemente abandonaram o Sabá e negociam uma entrada na Camarilla, trazendo ambição e desconfiança.', role: 'Estrategistas, sacerdotes e líderes cruéis. Avaliam tudo pelo poder que podem conquistar.', baneName: 'Distorção', bane: 'Não aparecem direito em espelhos, câmeras e reflexos, e têm dificuldade em usar tecnologia moderna, como celulares e computadores.', compName: 'Ambição', comp: 'O vampiro precisa provar que é superior: conquistar algo, vencer uma disputa ou tomar o lugar de alguém.', examples: ['Cardeal que perdeu a fé, mas não o poder', 'Chefe de família mafiosa', 'Diplomata negociando com a Camarilla'] },
      { name: 'Tzimisce', nick: 'Os Dragões · "Demônios"', sect: 'Ex-Sabá / Independentes', disciplines: ['Animalismo', 'Dominação', 'Metamorfose'], story: 'Antigos senhores feudais da Europa Oriental, apegados aos seus domínios. Os Tzimisce veem a carne como argila e a transformam em obras de arte grotescas. Possessivos, eruditos e alienígenas, tratam seus territórios e servos como extensões de si mesmos.', role: 'Senhores de domínio, cientistas do corpo e guardiões de tradições antigas. São hospitaleiros com convidados e implacáveis com invasores.', baneName: 'Apegados', bane: 'Precisam dormir junto ao seu "domínio" (um lugar, um grupo de pessoas ou um objeto). Longe dele, acordam com penalidades.', compName: 'Cobiça', comp: 'O vampiro se fixa em algo que quer possuir e precisa tomá-lo para si de alguma forma.', examples: ['Cirurgião plástico de clínica exclusiva', 'Antigo boiardo dono de um prédio inteiro', 'Biohacker que modifica o próprio corpo'] },
      { name: 'Hecata', nick: 'Os Necromantes · "Clã da Morte"', sect: 'Independente', disciplines: ['Auspícios', 'Fortitude', 'Oblívio'], story: 'Uma aliança de famílias necromantes, como os Giovanni, que se uniram após uma guerra interna. Estudam a morte, falam com fantasmas e usam os espíritos como recurso. São reservados e agem em família, onde negócios e laços de sangue se misturam.', role: 'Comerciantes de segredos dos mortos. Negociam com todas as seitas, mas não pertencem a nenhuma.', baneName: 'Beijo Doloroso', bane: 'A mordida deles causa dor intensa, não prazer. Alimentar-se sem violência é muito mais difícil.', compName: 'Fascínio Mórbido', comp: 'O vampiro fica obcecado em entender a morte de algo ou alguém e não descansa até descobrir.', examples: ['Agente funerária herdeira de família', 'Banqueiro que consulta fantasmas', 'Médium que trabalha para a polícia'] },
      { name: 'Ravnos', nick: 'Os Andarilhos · "Trapaceiros"', sect: 'Independente', disciplines: ['Animalismo', 'Ofuscação', 'Presença'], story: 'Nômades, ilusionistas e trapaceiros. O clã quase foi destruído num evento catastrófico em 1999, e os sobreviventes se espalharam pelo mundo. Vivem em movimento constante, enganando os poderosos e testando a própria sorte.', role: 'Contrabandistas, artistas de rua e golpistas. Ninguém sabe se o que viu foi real ou ilusão.', baneName: 'Condenados', bane: 'O sol os persegue: se dormirem no mesmo lugar várias vezes, o risco de serem queimados aumenta. Precisam sempre mudar de refúgio.', compName: 'Ousadia', comp: 'O vampiro precisa arriscar tudo, tentando o caminho mais perigoso e chamativo para resolver o problema.', examples: ['Ilusionista de cassino', 'Contrabandista que nunca fica numa cidade', 'Golpista que engana Príncipes por diversão'] },
      { name: 'Salubri', nick: 'Os Curandeiros · "Ciclopes"', sect: 'Caçados / Independentes', disciplines: ['Auspícios', 'Dominação', 'Fortitude'], story: 'Um dos clãs mais raros. Têm um terceiro olho na testa e são conhecidos como curandeiros e guerreiros santos. Foram quase exterminados pelos Tremere, que roubaram a imortalidade do fundador do clã. Hoje vivem escondidos.', role: 'Curandeiros e buscadores da salvação. Muitos acreditam que é possível transcender a condição vampírica.', baneName: 'Caçados', bane: 'Seu sangue é irresistível para outros vampiros, e o terceiro olho se abre e sangra quando usam disciplinas, denunciando o que são.', compName: 'Empatia Afetiva', comp: 'O vampiro se sente compelido a ajudar quem está sofrendo, mesmo colocando a si mesmo em risco.', examples: ['Enfermeira do turno da noite', 'Monge que vive escondido num mosteiro', 'Fugitivo protegido pelos Anarquistas'] },
      { name: 'Caitiff', nick: 'Os Sem-Clã', sect: 'Anarquistas (geralmente)', disciplines: ['Qualquer uma', 'Sem disciplinas fixas'], story: 'Vampiros cujo sangue não mostra a marca de nenhum clã. Muitas vezes foram Abraçados por acidente ou abandonados pelo senhor. A sociedade vampírica os trata como cidadãos de segunda classe, mas eles aprendem a sobreviver sem padrinhos.', role: 'Soldados, ajudantes e sobreviventes. Os Anarquistas os aceitam mais do que qualquer outra seita.', baneName: 'Desprezo', bane: 'Sem perdição de clã, mas sofrem preconceito: penalidade social entre Membros e custo maior para aprender disciplinas.', compName: 'Nenhuma própria', comp: 'Não têm compulsão de clã. Ainda assim sofrem as compulsões comuns a todos os vampiros.', examples: ['Entregador Abraçado por acaso', 'Artista de rua abandonada pelo senhor', 'Veterano que aprendeu tudo sozinho'] },
      { name: 'Sangue-Ralo', nick: 'Os Quase-Humanos', sect: 'Anarquistas (tolerados)', disciplines: ['Alquimia de Sangue-Ralo', 'Uma disciplina fraca'], story: 'Vampiros de gerações muito distantes dos fundadores, com sangue fraco demais para os dons tradicionais. Em compensação, ainda conseguem comer, sair por pouco tempo ao sol e às vezes se passar por humanos. Os anciões os veem como sinal do fim dos tempos.', role: 'Alquimistas de rua que criam fórmulas com sangue. Caçados pela Camarilla, protegidos (às vezes) pelos Anarquistas.', baneName: 'Sangue Fraco', bane: 'Fome máxima menor, poderes limitados e vulnerabilidade a quem os persegue. Mas também algumas vantagens humanas.', compName: 'Nenhuma própria', comp: 'Não têm compulsão de clã, e muitos nem sabem direito o que são.', examples: ['Universitário que só descobriu que é vampiro semanas depois', 'Bartender que faz poções no balcão', 'Influencer que tenta esconder a condição'] }
    ];
    this.classes = [
      { name: 'Bárbaro', tag: 'd12 · Força', motto: 'A fúria que vem dos ancestrais.', story: 'Guerreiros das terras selvagens, onde a civilização nunca chegou. Em vez de treino formal, eles confiam numa fúria primitiva que muitos acreditam vir dos espíritos ancestrais ou dos deuses da natureza. Nas tribos são protetores e lendas vivas; nas cidades, são olhados com medo e fascínio.', traits: ['Fúria: mais dano e resistência a golpes', 'Defesa sem Armadura (Constituição na CA)', 'Ataque Descuidado para acertar com vantagem'], examples: ['Caminho do Berserker', 'Caminho do Guerreiro Totêmico (urso, águia, lobo)', 'Conceito: último sobrevivente de uma tribo das montanhas geladas'] },
      { name: 'Bardo', tag: 'd8 · Carisma', motto: 'Toda magia começou com uma canção.', story: 'Segundo os bardos, o mundo foi criado por uma canção, e as palavras de poder dela ainda ecoam. Viajantes, contadores de histórias e guardiões de segredos, eles se reúnem em colégios informais e usam música e discurso para inspirar aliados, encantar plateias e confundir inimigos.', traits: ['Inspiração de Bardo para aliados', 'Pau para Toda Obra: metade da proficiência em tudo', 'Magias de cura, encantamento e ilusão'], examples: ['Colégio do Conhecimento', 'Colégio da Bravura', 'Conceito: menestrel que coleciona canções proibidas'] },
      { name: 'Bruxo', tag: 'd8 · Carisma', motto: 'Todo poder tem um preço.', story: 'Buscadores de saber oculto que fizeram um pacto com uma entidade poderosa: uma arquifada, um senhor infernal ou algo vindo de além das estrelas. Em troca do poder, o bruxo deve servir, e o patrono raramente é generoso. Muitos passam a vida tentando entender o que, exatamente, prometeram.', traits: ['Magia de Pacto: espaços que voltam no descanso curto', 'Invocações Místicas personalizáveis', 'Rajada Mística, o truque mais temido do jogo'], examples: ['Patrono Arquifada', 'Patrono Corruptor (Infernal)', 'Patrono Grande Antigo'] },
      { name: 'Clérigo', tag: 'd8 · Sabedoria', motto: 'A voz dos deuses entre os mortais.', story: 'Intermediários entre o mundo mortal e os planos divinos. O poder do clérigo não vem de estudo, mas da fé e da vontade de seu deus. Existem clérigos curandeiros, guerreiros de templo e até sacerdotes da trapaça: tudo depende da divindade a quem eles servem.', traits: ['Canalizar Divindade', 'Expulsar Mortos-Vivos', 'Domínio divino que define o estilo de jogo'], examples: ['Domínio da Vida (o curandeiro clássico)', 'Domínio da Guerra', 'Domínio da Trapaça'] },
      { name: 'Druida', tag: 'd8 · Sabedoria', motto: 'O equilíbrio acima de tudo.', story: 'Guardiões do equilíbrio natural, os druidas reverenciam a natureza acima de qualquer deus. Formam círculos secretos e protegem florestas, pântanos e montanhas contra quem ameaça a ordem selvagem, seja um necromante, seja um rei que quer derrubar a floresta inteira.', traits: ['Forma Selvagem: virar animal', 'Druídico, a língua secreta dos círculos', 'Magias de natureza, clima e cura'], examples: ['Círculo da Terra', 'Círculo da Lua (formas de combate)', 'Conceito: eremita que conversa com os corvos'] },
      { name: 'Feiticeiro', tag: 'd6 · Carisma', motto: 'A magia está no sangue.', story: 'Ao contrário do mago, o feiticeiro não estuda magia: ela corre nas veias. Pode vir de um ancestral dragão, de um evento caótico ou de forças estranhas que tocaram a família. Muitas vezes o poder desperta sem aviso, e aprender a controlá-lo é o desafio de uma vida.', traits: ['Pontos de Feitiçaria', 'Metamagia: alterar magias no momento', 'Origem que molda o poder e a aparência'], examples: ['Linhagem Dracônica', 'Magia Selvagem (efeitos imprevisíveis)', 'Conceito: camponesa cujos olhos brilham quando sente raiva'] },
      { name: 'Guerreiro', tag: 'd10 · Força ou Destreza', motto: 'Técnica, treino e aço.', story: 'Cavaleiros, mercenários, soldados e campeões de arena: o guerreiro é o mestre das armas e das armaduras. Não depende de magia nem de fúria, mas de disciplina e de anos de prática. Em qualquer mesa, é quem segura a linha de frente quando tudo dá errado.', traits: ['Surto de Ação: uma ação extra', 'Retomar o Fôlego para se curar', 'Até 4 ataques por turno no nível 20'], examples: ['Campeão', 'Mestre de Batalha (manobras)', 'Cavaleiro Arcano (espada e magia)'] },
      { name: 'Ladino', tag: 'd8 · Destreza', motto: 'Acerte onde ninguém espera.', story: 'Especialistas em furtividade, fechaduras, armadilhas e golpes precisos. Alguns são ladrões de guilda, outros espiões, batedores ou caçadores de tesouros. O ladino vence pela astúcia: espera o momento certo e acerta onde o inimigo está desprotegido.', traits: ['Ataque Furtivo', 'Ação Ardilosa (esconder, correr, desengajar)', 'Especialização: dobro de proficiência em perícias'], examples: ['Ladrão', 'Assassino', 'Trapaceiro Arcano'] },
      { name: 'Mago', tag: 'd6 · Inteligência', motto: 'O conhecimento é o maior poder.', story: 'Estudiosos da magia arcana que passam a vida debruçados sobre grimórios. Cada magia é uma fórmula precisa, anotada no livro e preparada a cada manhã. Os grandes magos moldam a realidade; os iniciantes torcem para não explodir a biblioteca.', traits: ['Grimório que cresce com o personagem', 'Recuperação Arcana', 'A maior lista de magias do jogo'], examples: ['Escola de Evocação', 'Escola de Necromancia', 'Escola de Ilusão'] },
      { name: 'Monge', tag: 'd8 · Destreza e Sabedoria', motto: 'O corpo é a arma, a mente é o mestre.', story: 'Disciplinados nos mosteiros, os monges canalizam o ki, a energia vital que flui por todos os seres. Com ele, correm por paredes, desviam flechas e golpeiam mais rápido do que o olho consegue acompanhar.', traits: ['Pontos de Ki', 'Artes Marciais e golpes desarmados', 'Movimento sem Armadura (cada vez mais rápido)'], examples: ['Caminho da Mão Aberta', 'Caminho da Sombra', 'Caminho dos Quatro Elementos'] },
      { name: 'Paladino', tag: 'd10 · Força e Carisma', motto: 'O juramento é a fonte do poder.', story: 'Guerreiros sagrados unidos por um juramento. O poder do paladino vem da convicção: enquanto mantiver o voto, sua arma brilha com luz divina. Quebrar o juramento tem consequências sérias, e alguns acabam trilhando caminhos sombrios.', traits: ['Destruição Divina: dano radiante extra', 'Cura pelas Mãos', 'Aura de Proteção para o grupo'], examples: ['Juramento de Devoção', 'Juramento dos Anciões', 'Juramento de Vingança'] },
      { name: 'Patrulheiro', tag: 'd10 · Destreza e Sabedoria', motto: 'Onde a estrada acaba, ele começa.', story: 'Caçadores e batedores das fronteiras, onde as estradas acabam e os monstros começam. Conhecem trilhas, rastros e as fraquezas de seus inimigos favoritos, protegendo vilarejos que nem sabem que estão sendo protegidos.', traits: ['Inimigo Favorito', 'Explorador Natural', 'Magias de caça e natureza'], examples: ['Caçador', 'Mestre das Feras (companheiro animal)', 'Conceito: guia que perdeu a família para um bando de orcs'] }
    ];
    this.races = [
      { name: 'Humano', tag: '+1 em todos os atributos', motto: 'Vidas curtas, ambições enormes.', story: 'A raça mais jovem e mais numerosa dos mundos de D&D. Como vivem pouco, têm pressa: constroem impérios, fazem guerras e exploram tudo com uma ambição que as outras raças acham exaustiva. A diversidade é o seu maior trunfo.', traits: ['+1 em todos os atributos', 'Variante: duas perícias e um talento', 'Combina com qualquer classe'], examples: ['Humano Variante com talento', 'Conceito: soldado que virou aventureiro', 'Conceito: nobre exilado buscando o trono'] },
      { name: 'Anão', tag: '+2 Constituição', motto: 'Duro como a pedra da montanha.', story: 'Segundo a lenda, foram forjados por Moradin em sua bigorna. Vivem séculos em fortalezas nas montanhas, mestres da pedra, do metal e da cerveja. Lembram cada ofensa por gerações e honram o clã acima de tudo.', traits: ['Visão no escuro', 'Resiliência Anã contra venenos', 'Treino com machados e martelos'], examples: ['Anão da Colina (mais vida e Sabedoria)', 'Anão da Montanha (Força e armadura média)', 'Conceito: ferreiro em busca de uma forja perdida'] },
      { name: 'Elfo', tag: '+2 Destreza', motto: 'Eles viram os impérios nascerem.', story: 'Povo antigo e mágico ligado ao deus Corellon. Vivem mais de 700 anos e não dormem: entram em transe por quatro horas. Graciosos e pacientes, assistem aos reinos humanos nascerem e caírem como estações do ano.', traits: ['Transe no lugar do sono', 'Sentidos aguçados (Percepção)', 'Ancestral Feérico: resistem a encantamentos'], examples: ['Alto Elfo (ganha um truque de mago)', 'Elfo da Floresta (rápido e furtivo)', 'Drow, o elfo das profundezas'] },
      { name: 'Halfling', tag: '+2 Destreza', motto: 'Pequeno no tamanho, grande na sorte.', story: 'Pequenos, alegres e surpreendentemente corajosos. Gostam de casa, comida boa e paz, mas quando a aventura bate à porta, a sorte parece andar ao lado deles. Muitos viajam em caravanas e fazem amigos em todo lugar.', traits: ['Sortudo: rola de novo um 1 natural', 'Bravura contra o medo', 'Passa pelo espaço de criaturas maiores'], examples: ['Halfling Pés-Leves (se esconde atrás dos outros)', 'Halfling Robusto (resiste a veneno)', 'Conceito: cozinheiro de caravana que virou herói'] },
      { name: 'Draconato', tag: '+2 Força · +1 Carisma', motto: 'O sangue dos dragões não se esquece.', story: 'Descendentes de dragões, com escamas e o orgulho dos ancestrais. Valorizam a honra do clã e a excelência pessoal acima de tudo. Muitos veneram Bahamut, o dragão de platina, enquanto outros temem a sombra de Tiamat.', traits: ['Arma de Sopro do elemento ancestral', 'Resistência ao mesmo elemento', 'Presença imponente'], examples: ['Ancestral vermelho (fogo)', 'Ancestral azul (relâmpago)', 'Ancestral prateado (frio)'] },
      { name: 'Gnomo', tag: '+2 Inteligência', motto: 'Curiosidade é uma forma de magia.', story: 'Inventores curiosos e risonhos que vivem séculos. Fazem tudo com entusiasmo: estudar, pregar peças e construir engenhocas que, às vezes, funcionam. Para um gnomo, a vida é curta demais para ser chata.', traits: ['Esperteza Gnômica contra magia mental', 'Visão no escuro', 'Talento para ilusões e invenções'], examples: ['Gnomo da Floresta (fala com animais pequenos)', 'Gnomo das Rochas (constrói engenhocas)', 'Conceito: inventor cujo projeto nunca conseguiu voar'] },
      { name: 'Meio-Elfo', tag: '+2 Carisma · +1 em dois', motto: 'Entre dois mundos.', story: 'Filhos de humanos e elfos, vivem entre dois mundos sem pertencer totalmente a nenhum. Têm a curiosidade humana e a graça élfica, e muitos se tornam diplomatas, viajantes e mediadores de conflitos.', traits: ['Duas perícias extras', 'Ancestral Feérico', 'Visão no escuro'], examples: ['Conceito: bardo que une as duas culturas', 'Conceito: emissário entre reinos rivais', 'Combina com Bardo, Bruxo e Paladino'] },
      { name: 'Meio-Orc', tag: '+2 Força · +1 Constituição', motto: 'Provar o próprio valor, golpe a golpe.', story: 'Carregam a força dos orcs e a marca de Gruumsh. Vivem entre a desconfiança dos humanos e a brutalidade das tribos, e muitos dedicam a vida a provar que são mais do que o sangue que herdaram.', traits: ['Resistência Implacável: fica com 1 PV', 'Ataques Selvagens: críticos mais fortes', 'Perícia Intimidação'], examples: ['Conceito: gladiador libertado', 'Conceito: caçador de recompensas', 'Combina com Bárbaro e Guerreiro'] },
      { name: 'Tiefling', tag: '+2 Carisma · +1 Inteligência', motto: 'O pacto foi dos antepassados.', story: 'Uma linhagem humana marcada por um antigo pacto infernal com Asmodeus. Chifres, cauda e olhos sem pupila fazem deles alvo de desconfiança. Muitos aprendem cedo a se virar sozinhos e a provar quem são pelas próprias escolhas.', traits: ['Resistência a fogo', 'Legado Infernal: magias inatas', 'Visão no escuro'], examples: ['Conceito: bruxa tentando romper o pacto da família', 'Conceito: artista de rua carismático', 'Combina com Bruxo e Feiticeiro'] }
    ];
    this._timer = null;
    this._raf = null;
    this.state.rots = [this._aim(this._geo('d20'), 20, null, null)];
    this._onScroll = this._onScroll.bind(this);
    this._onPointer = this._onPointer.bind(this);
    try { if (window.localStorage && localStorage.getItem('frpg_site_muted') === '1') { this.state.muted = true; } } catch (e) {}
    this._muted = this.state.muted;
  }
  _onPointer(e) {
    var self = this;
    if (e.pointerType === 'touch') return;
    if ((this.state.scrollY || 0) > 1300) return;
    this._pt = [e.clientX, e.clientY];
    if (this._praf) return;
    this._praf = requestAnimationFrame(function () {
      self._praf = null;
      var w = window.innerWidth || 1, h = window.innerHeight || 1;
      self.setState({ mx: (self._pt[0] / w) * 2 - 1, my: (self._pt[1] / h) * 2 - 1 });
    });
  }
  _ac() {
    if (this._muted || !window.__frpgGest) return null;
    try {
      if (!this._ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; this._ctx = new AC(); }
      if (this._ctx.state === 'suspended') this._ctx.resume();
      return this._ctx;
    } catch (e) { return null; }
  }
  _noise(c, dur) {
    var len = Math.max(1, Math.floor(c.sampleRate * dur)), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource(); src.buffer = b; return src;
  }
  _knock(c, t, vol, freq) {
    try {
      var n = this._noise(c, 0.09), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'bandpass'; f.frequency.value = freq || 1700; f.Q.value = 1.4;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      n.connect(f); f.connect(g); g.connect(c.destination); n.start(t); n.stop(t + 0.1);
      var o = c.createOscillator(), og = c.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(190 + Math.random() * 60, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.07);
      og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      o.connect(og); og.connect(c.destination); o.start(t); o.stop(t + 0.1);
    } catch (e) {}
  }
  _rollSound() {
    var c = this._ac(); if (!c) return;
    var t = c.currentTime + 0.02, self = this;
    [[0.45, 0.5, 1500], [0.99, 0.32, 1800], [1.38, 0.18, 2100]].forEach(function (k) { self._knock(c, t + k[0], k[1], k[2]); });
    for (var i = 0; i < 6; i++) this._knock(c, t + 0.5 + Math.random() * 0.45, 0.05 + Math.random() * 0.06, 2400 + Math.random() * 1200);
  }
  _whoosh() {
    var c = this._ac(); if (!c) return;
    try {
      var t = c.currentTime, n = this._noise(c, 0.6), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'bandpass'; f.Q.value = 0.9; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2200, t + 0.45);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      n.connect(f); f.connect(g); g.connect(c.destination); n.start(t); n.stop(t + 0.6);
    } catch (e) {}
  }
  _tick(freq) {
    var c = this._ac(); if (!c) return;
    try {
      var t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq || 660, t); o.frequency.exponentialRampToValueAtTime((freq || 660) * 1.5, t + 0.08);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.2);
    } catch (e) {}
  }
  _chime() {
    var self = this;
    [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { self._tick(f); }, i * 110); });
  }
  _extraVals(scrollTo) {
    var self = this, st = this.state;
    var y = Math.min(st.scrollY || 0, 1400), mx = st.mx || 0, my = st.my || 0;
    var L = function (k, f) { return 'transform: translate3d(' + (mx * -k).toFixed(1) + 'px, ' + (y * f + my * -k * 0.6).toFixed(1) + 'px, 0)'; };
    var accents = ['#e8b64c', '#e0485e', '#5fd3bf'];
    var sys = {};
    [0, 1, 2].forEach(function (i) {
      var t = st.tilt && st.tilt.i === i ? st.tilt : null;
      var rx = t ? t.rx : 0, ry = t ? t.ry : 0;
      sys['sys' + i] = {
        tf: 'transform: rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(' + (t ? 16 : 0) + 'px); transition: transform ' + (t ? '.12s' : '.6s') + ' ease-out, box-shadow .3s ease; box-shadow: ' + (t ? (-ry * 1.3).toFixed(1) + 'px ' + (rx * 1.3 + 22).toFixed(1) + 'px 44px rgba(0,0,0,.55), 0 0 36px ' + accents[i] + '40' : '0 10px 30px rgba(0,0,0,.3)'),
        glare: 'background: radial-gradient(circle at ' + (t ? t.gx : 50) + '% ' + (t ? t.gy : 50) + '%, rgba(255,255,255,.2), rgba(255,255,255,0) 55%); opacity: ' + (t ? 1 : 0),
        move: function (e) {
          var el = e && e.currentTarget; if (!el || !el.getBoundingClientRect) return;
          var now = Date.now(); if (self._tiltT && now - self._tiltT < 24) return; self._tiltT = now;
          var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / (r.width || 1), py = (e.clientY - r.top) / (r.height || 1);
          px = Math.max(0, Math.min(1, px)); py = Math.max(0, Math.min(1, py));
          self.setState({ tilt: { i: i, rx: (0.5 - py) * 16, ry: (px - 0.5) * 20, gx: Math.round(px * 100), gy: Math.round(py * 100) } });
        },
        leave: function () { if (self.state.tilt && self.state.tilt.i === i) self.setState({ tilt: null }); }
      };
    });
    var bf = st.bFlip || [false, false, false], bst = {};
    [0, 1, 2].forEach(function (i) {
      var on = !!bf[i];
      bst['b' + i] = {
        inner: 'transform: rotateY(' + (on ? 180 : 0) + 'deg)',
        frontHidden: on ? 'true' : 'false',
        backHidden: on ? 'false' : 'true',
        flip: function () { var a = (self.state.bFlip || [false, false, false]).slice(); a[i] = !a[i]; self.setState({ bFlip: a }); self._whoosh(); }
      };
    });
    var Q = [
      { q: 'Numa noite livre, você prefere…', o: [['d', 'Explorar uma masmorra atrás de tesouro'], ['v', 'Uma festa cheia de intrigas e segredos'], ['c', 'Investigar um caso que ninguém consegue explicar']] },
      { q: 'Seu personagem ideal é…', o: [['d', 'Um herói que fica mais forte a cada aventura'], ['v', 'Um monstro tentando não perder a humanidade'], ['c', 'Uma pessoa comum diante do impossível']] },
      { q: 'O que mais te empolga numa sessão?', o: [['d', 'Combates épicos e magias'], ['v', 'Política, alianças e traições'], ['c', 'Pistas, mistério e suspense']] },
      { q: 'Escolha um cenário:', o: [['d', 'Reinos de fantasia com dragões e castelos'], ['v', 'Uma cidade grande à noite, nos dias de hoje'], ['c', 'Os anos 1920, numa cidadezinha da Nova Inglaterra']] }
    ];
    var R = {
      d: { name: 'Dungeons & Dragons 5e', color: '#f6d488', bd: '#6b5022', bg: 'linear-gradient(160deg, #2a1d0a, #15100a)', btn: '#e8b64c', ink: '#1a1206', cta: 'Explorar classes e raças', desc: 'Você quer aventura, heróis e magia. Masmorras, dragões e um grupo que cresce junto a cada sessão.' },
      v: { name: 'Vampiro: A Máscara V5', color: '#ff8a9a', bd: '#6e1a26', bg: 'linear-gradient(160deg, #2b0a10, #120609)', btn: '#e0485e', ink: '#1a0509', cta: 'Explorar os clãs', desc: 'Você gosta de drama, intriga e escolhas difíceis. A noite é cheia de política, e a Besta nunca dorme.' },
      c: { name: 'Call of Cthulhu 7e', color: '#8ff0de', bd: '#1f5a52', bg: 'linear-gradient(160deg, #0b2220, #070f0e)', btn: '#5fd3bf', ink: '#04201c', cta: 'Explorar o Mythos', desc: 'Você curte mistério e terror. Pistas, documentos antigos e a certeza de que algumas verdades custam a Sanidade.' }
    };
    var step = st.quizStep || 0, ans = st.quizAns || [], done = step >= Q.length;
    var resKey = 'd';
    if (done) {
      var cnt = { d: 0, v: 0, c: 0 }, best = -1;
      ans.forEach(function (k) { cnt[k]++; });
      ans.forEach(function (k) { if (cnt[k] >= best) { best = cnt[k]; resKey = k; } });
    }
    var res = R[resKey], cq = Q[Math.min(step, Q.length - 1)];
    var openGuide = function (k) {
      var map = { d: ['dndOpen', 'guia-dnd'], v: ['v5Open', 'guia-v5'], c: ['cocOpen', 'guia-coc'] };
      var ns = { dndOpen: false, v5Open: false, cocOpen: false }; ns[map[k][0]] = true;
      self.setState(ns); self._whoosh(); scrollTo(map[k][1]);
    };
    var P = [
      { key: 'd', tab: 'D&D 5e', name: 'Escudo do Aventureiro', desc: 'Espadas cruzadas, ouro e coragem. Classes, raças e magias com cálculo automático na ficha.', cta: 'Explorar classes e raças', color: '#e8b64c', ink: '#1a1206' },
      { key: 'v', tab: 'Vampiro V5', name: 'Castelo do Príncipe', desc: 'A corte da noite, onde cada janela acesa esconde uma intriga e a Besta espera a sua vez.', cta: 'Explorar os clãs', color: '#e0485e', ink: '#1a0509' },
      { key: 'c', tab: 'Call of Cthulhu', name: 'Ídolo do Grande Antigo', desc: 'Uma estátua que ninguém deveria ter encontrado. Só de olhar, a Sanidade já começa a cair.', cta: 'Explorar o Mythos', color: '#5fd3bf', ink: '#04201c' }
    ];
    var ps = st.portalSel || 0;
    var portalPick = function (i) {
      if (self._portal3d) self._portal3d.select(i);
      self.setState({ portalSel: i, portalFlip: !self.state.portalFlip }); self._whoosh();
    };
    var DT = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'], pool = st.pool || {}, bodies = 0, poolN = 0;
    DT.forEach(function (t) { bodies += (pool[t] || 0) * (t === 'd100' ? 2 : 1); poolN += pool[t] || 0; });
    var dr = st.diceRes, diceText = 'Toque na mesa para jogar', diceColor = '#bfb6cc', diceTotal = null;
    if (dr === 'rolling') { diceText = 'Rolando...'; diceColor = '#bfb6cc'; }
    else if (dr && dr.length) {
      var d20s = dr.filter(function (x) { return x.die === 'd20'; }), d20v = d20s.length === 1 && dr.length === 1 ? d20s[0].v : (d20s.length ? d20s[0].v : 0), tot = 0;
      dr.forEach(function (x) { tot += x.v; });
      if (dr.length > 1) diceTotal = tot;
      diceText = dr.map(function (x) { return x.die + ': ' + x.v; }).join(' · ');
      diceColor = '#f6d488';
      if (d20v === 20) { diceText = 'Crítico! ' + diceText; }
      else if (d20v === 1) { diceText = 'Falha crítica · ' + diceText; diceColor = '#ff6b7f'; }
    }
    var quizOpts = cq.o.map(function (o) {
      return { text: o[1], pick: function () {
        var a = (self.state.quizAns || []).concat([o[0]]), ns = (self.state.quizStep || 0) + 1;
        self.setState({ quizAns: a, quizStep: ns, quizFlip: !self.state.quizFlip });
        if (ns >= Q.length) self._chime(); else self._tick(560 + ns * 80);
      } };
    });
    return Object.assign({
      plx: { stars: L(6, 0.12), moon: L(14, 0.3), far: L(22, 0.38), fog: L(34, 0.46), near: L(48, 0.56) },
      dragStyle: 'position: relative; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX(' + (st.dragY || 0).toFixed(1) + 'deg) rotateY(' + (st.dragX || 0).toFixed(1) + 'deg)' + (st.dragging ? '' : '; transition: transform .7s cubic-bezier(.2,.8,.2,1)'),
      dDown: function (e) {
        if (self.state.rolling) return;
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
        self._drag = { x: e.clientX, y: e.clientY, bx: self.state.dragX || 0, by: self.state.dragY || 0 };
        self.setState({ dragging: true });
      },
      dMove: function (e) {
        var d = self._drag; if (!d) return;
        self.setState({ dragX: d.bx + (e.clientX - d.x) * 0.7, dragY: d.by - (e.clientY - d.y) * 0.7 });
      },
      dUp: function () { if (!self._drag) return; self._drag = null; self.setState({ dragging: false }); },
      soundOn: !st.muted,
      soundOff: !!st.muted,
      mutedAria: st.muted ? 'true' : 'false',
      muteLabel: st.muted ? 'Ativar sons' : 'Silenciar sons',
      toggleMute: function () {
        var m = !self.state.muted; self._muted = m;
        try { localStorage.setItem('frpg_site_muted', m ? '1' : '0'); } catch (e) {}
        self.setState({ muted: m });
        if (!m) self._tick(700);
      },
      quizAsking: !done,
      quizDone: done,
      quizNum: Math.min(step + 1, Q.length),
      quizBar: 'height: 100%; width: ' + Math.round((step / Q.length) * 100) + '%; background: linear-gradient(90deg, #e8b64c, #e0485e, #5fd3bf); transition: width .4s ease',
      quizAnim: st.quizFlip ? 'inA' : 'inB',
      quizQ: cq.q,
      quizOpts: quizOpts,
      quizRes: res,
      quizResBox: 'text-align: center; padding: 32px 24px; border-radius: 18px; border: 1px solid ' + res.bd + '; background: ' + res.bg,
      quizResTitle: 'margin: 0 0 14px; font-family: Cinzel, serif; font-size: clamp(28px, 4vw, 40px); color: ' + res.color,
      quizGoStyle: 'min-height: 48px; padding: 0 24px; border-radius: 10px; border: none; background: ' + res.btn + '; color: ' + res.ink + '; font-family: Cinzel, serif; font-weight: 700; font-size: 15px; letter-spacing: 1px; cursor: pointer',
      quizGo: function () {
        openGuide(resKey);
      },
      quizReset: function () { self.setState({ quizStep: 0, quizAns: [], quizFlip: !self.state.quizFlip }); },
      diceResText: diceText,
      diceResStyle: 'margin: 0; min-height: 28px; padding: 0 12px; text-align: center; font-family: Cinzel, serif; font-weight: 700; font-size: 18px; color: ' + diceColor + '; text-shadow: 0 2px 12px #000, 0 0 2px #000',
      throw3d: function () { var ex = self._expandPool(); if (self._dice3d && ex.length) self._dice3d.throwDice(ex); },
      diceHasTotal: diceTotal !== null,
      diceTotal: diceTotal,
      diceChoices: DT.map(function (t) {
        var full = bodies + (t === 'd100' ? 2 : 1) > 10;
        return { label: t, aria: 'Adicionar um ' + t, add: function () {
            var pp = Object.assign({}, self.state.pool || {}), b = 0;
            Object.keys(pp).forEach(function (k) { b += (pp[k] || 0) * (k === 'd100' ? 2 : 1); });
            if (b + (t === 'd100' ? 2 : 1) > 10) return;
            pp[t] = (pp[t] || 0) + 1; self.setState({ pool: pp }); self._tick(520 + DT.indexOf(t) * 60);
          },
          style: 'min-height: 44px; min-width: 52px; padding: 0 12px; border-radius: 10px; cursor: ' + (full ? 'not-allowed' : 'pointer') + '; font-family: Cinzel, serif; font-weight: 700; font-size: 15px; border: 1px solid #3a2c52; background: #19131f; color: ' + (full ? '#5a5266' : '#ece6f3') };
      }),
      poolItems: DT.filter(function (t) { return (pool[t] || 0) > 0; }).map(function (t) {
        return { label: pool[t] + '× ' + t, aria: 'Remover um ' + t, remove: function () {
          var pp = Object.assign({}, self.state.pool || {}); pp[t] = Math.max(0, (pp[t] || 0) - 1); if (!pp[t]) delete pp[t]; self.setState({ pool: pp });
        } };
      }),
      poolEmpty: bodies === 0,
      poolCount: bodies,
      poolClear: function () { self.setState({ pool: {} }); },
      throwText: bodies === 0 ? 'Escolha um dado' : (st.diceRes === 'rolling' ? 'Rolando...' : 'Jogar ' + poolN + (poolN === 1 ? ' dado' : ' dados')),
      portal: P[ps],
      portalAria: 'Portal dos mundos em 3D. Artefato em destaque: ' + P[ps].name + '. Arraste para girar.',
      portalAnim: st.portalFlip ? 'inA' : 'inB',
      portalTabs: P.map(function (it, i) {
        var on = i === ps;
        return { label: it.tab, on: on ? 'true' : 'false', pick: function () { portalPick(i); },
          style: 'min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 600; font-family: Inter, sans-serif; border: 1px solid ' + (on ? it.color : '#3a2c52') + '; background: ' + (on ? it.color : '#19131f') + '; color: ' + (on ? it.ink : '#ece6f3') };
      }),
      portalPrev: function () { portalPick((self.state.portalSel + 2) % 3); },
      portalNext: function () { portalPick((self.state.portalSel + 1) % 3); },
      portalTitleStyle: 'margin: 0 0 10px; font-family: Cinzel, serif; font-size: clamp(26px, 3.4vw, 34px); color: ' + P[ps].color,
      portalGoStyle: 'min-height: 48px; padding: 0 24px; border-radius: 10px; border: none; background: ' + P[ps].color + '; color: ' + P[ps].ink + '; font-family: Cinzel, serif; font-weight: 700; font-size: 15px; letter-spacing: 1px; cursor: pointer',
      portalGo: function () { openGuide(P[self.state.portalSel].key); }
    }, sys, bst);
  }
  componentDidMount() {
    try {
      window.addEventListener('scroll', this._onScroll, { passive: true });
      window.addEventListener('pointermove', this._onPointer, { passive: true });
      document.addEventListener('scroll', this._onScroll, { capture: true, passive: true });
    } catch (e) {}
    this._init3d();
  }
  _expandPool() {
    var p = this.state.pool || {}, out = [];
    ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'].forEach(function (t) { for (var i = 0; i < (p[t] || 0); i++) out.push(t); });
    return out;
  }
  _init3d() {
    var self = this, tries = 0;
    var go = function () {
      self._t3 = null;
      var F = window.FRPG3D;
      var c1 = document.getElementById('frpg-dice3d'), c2 = document.getElementById('frpg-portal3d');
      if (F) {
        try {
          if (c1 && !self._dice3d) self._dice3d = F.dice(c1, {
            getPool: function () { return self._expandPool(); },
            onStart: function () { self.setState({ diceRes: 'rolling' }); },
            onResult: function (r) { self.setState({ diceRes: r }); },
            onImpact: function (v) { var c = self._ac(); if (c) self._knock(c, c.currentTime + 0.005, 0.08 + v * 0.45, 1400 + Math.random() * 900); }
          });
          if (c2 && !self._portal3d) self._portal3d = F.portal(c2, {
            onSelect: function (i) { self.setState({ portalSel: i, portalFlip: !self.state.portalFlip }); self._whoosh(); }
          });
        } catch (e) { try { console.warn('3D', e); } catch (x) {} }
      }
      if ((!self._dice3d || !self._portal3d) && ++tries < 80) self._t3 = setTimeout(go, 250);
    };
    go();
  }
  componentWillUnmount() {
    try {
      window.removeEventListener('scroll', this._onScroll);
      window.removeEventListener('pointermove', this._onPointer);
      document.removeEventListener('scroll', this._onScroll, { capture: true });
    } catch (e) {}
    if (this._t3) clearTimeout(this._t3);
    try { if (this._dice3d) this._dice3d.destroy(); if (this._portal3d) this._portal3d.destroy(); } catch (e) {}
    this._dice3d = null; this._portal3d = null;
    if (this._timer) clearTimeout(this._timer);
  }
  _onScroll(e) {
    var self = this;
    if (this._raf) return;
    this._raf = requestAnimationFrame(function () {
      self._raf = null;
      var y = window.scrollY || 0;
      if (!y && e && e.target && typeof e.target.scrollTop === 'number') y = e.target.scrollTop;
      if (!y && document.scrollingElement) y = document.scrollingElement.scrollTop;
      self.setState({ scrollY: y });
    });
  }
  _geo(type) {
    if (!this._geoCache) this._geoCache = {};
    var key = type === 'd100' ? 'd10' : type;
    if (this._geoCache[key]) return this._geoCache[key];
    var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
    var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
    var cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
    var nrm = function (a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    var P = (1 + Math.sqrt(5)) / 2, V = [], i, j, k, s1, s2, s3;
    if (key === 'd4') V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    else if (key === 'd6') { for (i = 0; i < 8; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); }
    else if (key === 'd8') V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    else if (key === 'd10') {
      var z0 = 0.105, c36 = Math.cos(Math.PI / 5), H = z0 * (1 + c36) / (1 - c36);
      V.push([0, -H, 0], [0, H, 0]);
      for (i = 0; i < 10; i++) { var an = i * Math.PI / 5; V.push([Math.cos(an), i % 2 ? z0 : -z0, Math.sin(an)]); }
    } else if (key === 'd12') {
      var q = 1 / P;
      for (s1 = -1; s1 <= 1; s1 += 2) for (s2 = -1; s2 <= 1; s2 += 2) {
        for (s3 = -1; s3 <= 1; s3 += 2) V.push([s1, s2, s3]);
        V.push([0, s1 * q, s2 * P], [s1 * q, s2 * P, 0], [s1 * P, 0, s2 * q]);
      }
    } else {
      for (s1 = -1; s1 <= 1; s1 += 2) for (s2 = -1; s2 <= 1; s2 += 2) V.push([0, s1, s2 * P], [s1, s2 * P, 0], [s1 * P, 0, s2]);
    }
    var R = 0; V.forEach(function (v) { R = Math.max(R, Math.sqrt(dot(v, v))); });
    V = V.map(function (v) { return [v[0] / R, v[1] / R, v[2] / R]; });
    var faces = [], seen = {}, eps = 1e-6;
    for (i = 0; i < V.length; i++) for (j = i + 1; j < V.length; j++) for (k = j + 1; k < V.length; k++) {
      var n = cross(sub(V[j], V[i]), sub(V[k], V[i]));
      if (dot(n, n) < 1e-9) continue;
      n = nrm(n);
      var d = dot(n, V[i]), pos = 0, neg = 0, on = [];
      for (var m = 0; m < V.length; m++) {
        var t = dot(n, V[m]) - d;
        if (t > eps) pos++; else if (t < -eps) neg++; else on.push(m);
      }
      if (pos && neg) continue;
      if (pos) n = [-n[0], -n[1], -n[2]];
      var id = on.join(',');
      if (seen[id]) continue;
      seen[id] = 1;
      var c = [0, 0, 0];
      on.forEach(function (m) { c[0] += V[m][0] / on.length; c[1] += V[m][1] / on.length; c[2] += V[m][2] / on.length; });
      var ax = nrm(sub(V[on[0]], c)), ay = cross(n, ax);
      var pts = on.map(function (m) { return V[m]; }).sort(function (A, B) {
        var pa = sub(A, c), pb = sub(B, c);
        return Math.atan2(dot(pa, ay), dot(pa, ax)) - Math.atan2(dot(pb, ay), dot(pb, ax));
      });
      var up;
      if (pts.length === 4 && key === 'd6') up = nrm(sub([(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2, (pts[0][2] + pts[1][2]) / 2], c));
      else {
        var far = pts[0], fd = 0;
        pts.forEach(function (p) { var dd = dot(sub(p, c), sub(p, c)); if (dd > fd + 1e-9) { fd = dd; far = p; } });
        up = nrm(sub(far, c));
      }
      var vv = [-up[0], -up[1], -up[2]], uu = cross(vv, n);
      var p2 = pts.map(function (p) { var r = sub(p, c); return [dot(r, uu), dot(r, vv)]; });
      var rin = 9;
      for (m = 0; m < p2.length; m++) {
        var A2 = p2[m], B2 = p2[(m + 1) % p2.length], ex = B2[0] - A2[0], ey = B2[1] - A2[1];
        rin = Math.min(rin, Math.abs(A2[0] * ey - A2[1] * ex) / Math.sqrt(ex * ex + ey * ey));
      }
      faces.push({ n: n, c: c, u: uu, v: vv, up: up, p2: p2, rin: rin, val: 0 });
    }
    var next = 1, N = faces.length;
    faces.forEach(function (f, fi) {
      if (f.val) return;
      f.val = next;
      var opp = null;
      faces.forEach(function (g) { if (!g.val && dot(f.n, g.n) < -0.999) opp = g; });
      if (opp) opp.val = N + 1 - next;
      next++;
    });
    if (next <= N && faces.some(function (f) { return f.val > N; })) faces.forEach(function (f, fi) { f.val = fi + 1; });
    var L = nrm([-0.45, -0.7, 0.55]);
    faces.forEach(function (f) { f.light = dot(f.n, L); });
    var g = { faces: faces, N: N };
    this._geoCache[key] = g;
    return g;
  }
  _aim(g, val, prev, spins) {
    var f = g.faces.filter(function (x) { return x.val === val; })[0] || g.faces[0];
    var n = f.n, up = f.up;
    var b = Math.atan2(-n[0], n[2]);
    var ry = function (p) { return [Math.cos(b) * p[0] + Math.sin(b) * p[2], p[1], -Math.sin(b) * p[0] + Math.cos(b) * p[2]]; };
    var n1 = ry(n), u1 = ry(up);
    var a = Math.atan2(n1[1], n1[2]);
    var u2 = [u1[0], Math.cos(a) * u1[1] - Math.sin(a) * u1[2]];
    var c = -Math.PI / 2 - Math.atan2(u2[1], u2[0]);
    var D = 180 / Math.PI, out = {}, base = { a: a * D, b: b * D, c: c * D };
    ['a', 'b', 'c'].forEach(function (key) {
      var p = prev ? prev[key] : 0, want = base[key];
      var t = p + (spins ? spins[key] * 360 : 0);
      var delta = ((want - t) % 360 + 360) % 360;
      if (!prev) delta = ((want % 360) + 360) % 360 - (((want % 360) + 360) % 360 > 180 ? 360 : 0);
      out[key] = prev ? t + delta : delta;
    });
    return out;
  }
  _hex(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  _shade(hex, light) {
    var c = this._hex(hex), t = light;
    var mix = t >= 0 ? c.map(function (x) { return Math.round(x + (255 - x) * t * 0.28); }) : c.map(function (x) { return Math.round(x * (1 + t * 0.45)); });
    return 'rgb(' + mix.join(',') + ')';
  }
  _faces(type, S, pal, labelFn) {
    var self = this, g = this._geo(type);
    return g.faces.map(function (f) {
      var minX = 9, minY = 9, maxX = -9, maxY = -9;
      f.p2.forEach(function (p) { minX = Math.min(minX, p[0]); minY = Math.min(minY, p[1]); maxX = Math.max(maxX, p[0]); maxY = Math.max(maxY, p[1]); });
      var w = (maxX - minX) * S, h = (maxY - minY) * S;
      var T = [0, 1, 2].map(function (i) { return f.c[i] * S + minX * S * f.u[i] + minY * S * f.v[i]; });
      var mx = [f.u[0], f.u[1], f.u[2], 0, f.v[0], f.v[1], f.v[2], 0, f.n[0], f.n[1], f.n[2], 0, T[0], T[1], T[2], 1].map(function (x) { return +x.toFixed(4); });
      var label = labelFn(f.val);
      var fs = Math.min(f.rin * S * 0.95, S * 0.4) * (label.length > 1 ? 0.8 : 1);
      if (type === 'd4') fs = f.rin * S * 0.8;
      return {
        style: 'position: absolute; left: 0; top: 0; width: ' + w.toFixed(2) + 'px; height: ' + h.toFixed(2) + 'px; transform-origin: 0 0; transform: matrix3d(' + mx.join(',') + '); backface-visibility: hidden; -webkit-backface-visibility: hidden',
        vb: '0 0 ' + w.toFixed(2) + ' ' + h.toFixed(2),
        pts: f.p2.map(function (p) { return ((p[0] - minX) * S).toFixed(2) + ',' + ((p[1] - minY) * S).toFixed(2); }).join(' '),
        tx: (-minX * S).toFixed(2),
        ty: (-minY * S + fs * 0.36).toFixed(2),
        fs: fs.toFixed(1),
        label: label,
        numStyle: 'position: absolute; left: ' + (-minX * S).toFixed(2) + 'px; top: ' + (-minY * S).toFixed(2) + 'px; transform: translate(-50%, -50%); font-family: Cinzel, Georgia, serif; font-weight: 900; font-size: ' + fs.toFixed(1) + 'px; line-height: 1; color: ' + pal.text + '; white-space: nowrap; pointer-events: none; user-select: none',
        fill: self._shade(pal.fill, f.light),
        edge: pal.edge,
        ink: pal.text
      };
    });
  }
  shapeFor(t) {
    if (t === 'd4') return { pts: '50,8 94,88 6,88', y: 72, fs: 22 };
    if (t === 'd6') return { pts: '14,14 86,14 86,86 14,86', y: 59, fs: 26 };
    if (t === 'd8') return { pts: '50,4 94,50 50,96 6,50', y: 58, fs: 22 };
    if (t === 'd10') return { pts: '50,4 92,42 50,96 8,42', y: 56, fs: 22 };
    if (t === 'd12') return { pts: '50,5 95,38 78,92 22,92 5,38', y: 63, fs: 22 };
    if (t === 'd100') {
      var a = [];
      for (var i = 0; i < 24; i++) { var ang = (Math.PI * 2 * i) / 24; a.push((50 + 44 * Math.cos(ang)).toFixed(1) + ',' + (50 + 44 * Math.sin(ang)).toFixed(1)); }
      return { pts: a.join(' '), y: 58, fs: 20 };
    }
    return { pts: '50,4 92,27 92,73 50,96 8,73 8,27', y: 57, fs: 18 };
  }
  renderVals() {
    var self = this;
    var palettes = {
      ouro: { label: 'Ouro', fill: '#d9a43a', face: '#b7842a', edge: '#fff1c7', text: '#2a1b05' },
      sangue: { label: 'Sangue', fill: '#9e1b2c', face: '#7a1220', edge: '#ffb3bd', text: '#fff0f2' },
      osso: { label: 'Osso', fill: '#e9e0cc', face: '#cfc3a8', edge: '#7b6f58', text: '#2c2416' },
      obsidiana: { label: 'Obsidiana', fill: '#2a2533', face: '#1a1620', edge: '#a99bc4', text: '#efe8fb' },
      abismo: { label: 'Abismo', fill: '#1f6b60', face: '#154c45', edge: '#a9f0e4', text: '#eafffb' },
      gelo: { label: 'Gelo', fill: '#9fd6ef', face: '#78bcdb', edge: '#ffffff', text: '#0b2a38' }
    };
    var sidesMap = { d4: 4, d6: 6, d8: 8, d10: 10, d12: 12, d20: 20, d100: 100 };
    var pill = function (on, fill, edge, text) {
      return 'min-height: 44px; min-width: 44px; padding: 0 16px; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 600; font-family: Inter, sans-serif; border: 1px solid ' + (on ? edge : '#3a2c52') + '; background: ' + (on ? fill : '#19131f') + '; color: ' + (on ? text : '#ece6f3');
    };
    var cur = palettes[this.state.style];
    var styles = Object.keys(palettes).map(function (k) {
      var on = k === self.state.style;
      return { label: palettes[k].label, pick: function () { self.setState({ style: k }); }, btnStyle: pill(on, palettes[k].fill, palettes[k].edge, palettes[k].text) };
    });
    var types = Object.keys(sidesMap).map(function (k) {
      var on = k === self.state.type;
      return {
        label: k,
        pick: function () { if (!self.state.rolling) { var gk = self._geo(k), mv = k === 'd100' ? [1, 1] : [sidesMap[k]]; self.setState({ type: k, display: sidesMap[k], result: sidesMap[k], rolled: false, rots: mv.map(function (fv, i) { return self._aim(gk, fv, self.state.rots[i] || self.state.rots[0], null); }) }); } },
        btnStyle: pill(on, '#e8b64c', '#fff1c7', '#1a1206')
      };
    });
    var sides = sidesMap[this.state.type];
    var dtype = this.state.type, single = dtype !== 'd100';
    var S = single ? ({ d4: 82, d6: 64, d8: 74, d10: 76, d12: 72, d20: 76 })[dtype] : 54;
    var labFor = function (which) {
      return function (v) {
        if (!single) return which === 0 ? (v === 1 ? '00' : String((v - 1) * 10)) : String(v - 1) + ((v === 7 || v === 10) ? '.' : '');
        var s = String(v);
        if ((v === 6 || v === 9) && sides >= 9) s += '.';
        return s;
      };
    };
    var dice = [];
    for (var di = 0; di < (single ? 1 : 2); di++) {
      var rt = this.state.rots[di] || this.state.rots[0];
      dice.push({
        dropClass: this.state.rolled ? (this.state.flip ? 'dropA' : 'dropB') : 'floaty',
        rotStyle: 'position: relative; width: 0; height: 0; transform-style: preserve-3d; transform: rotateZ(' + rt.c.toFixed(1) + 'deg) rotateX(' + rt.a.toFixed(1) + 'deg) rotateY(' + rt.b.toFixed(1) + 'deg); transition: transform 1.5s cubic-bezier(.15,.75,.25,1)',
        faces: this._faces(dtype, S, cur, labFor(di))
      });
    }
    if (!this._heroFaces) this._heroFaces = this._faces('d20', 100, { fill: '#d9a43a', edge: '#fff1c7', text: '#2a1b05' }, function (v) { return v === 6 || v === 9 ? v + '.' : String(v); });
    var sh = this.shapeFor(this.state.type);
    var r = this.state.result;
    var label, color;
    if (this.state.type === 'd20' && r === 20) { label = 'Crítico!'; color = '#f6d488'; }
    else if (this.state.type === 'd20' && r === 1) { label = 'Falha crítica'; color = '#ff6b7f'; }
    else if (this.state.type === 'd100' && r <= 5) { label = 'Sucesso extremo!'; color = '#8ff0de'; }
    else if (this.state.type === 'd100' && r >= 96) { label = 'Desastre'; color = '#ff6b7f'; }
    else if (r === sides) { label = 'Valor máximo!'; color = '#f6d488'; }
    else if (r === 1) { label = 'Valor mínimo'; color = '#ff6b7f'; }
    else { label = 'Resultado: ' + r; color = '#ece6f3'; }
    var history = this.state.history.map(function (h, i) {
      return { text: h.t + ' · ' + h.v, chip: 'padding: 6px 12px; border-radius: 999px; font-size: 13px; background: #1f1729; border: 1px solid #3a2c52; color: ' + (i === 0 ? '#f6d488' : '#bfb6cc') };
    });
    var y = this.state.scrollY || 0;
    var onClasses = this.state.gTab === 'classes';
    var list = onClasses ? this.classes : this.races;
    var selIdx = onClasses ? this.state.gClass : this.state.gRace;
    var sel = list[selIdx];
    var tabStyle = function (on) {
      return 'min-height: 48px; padding: 0 28px; border-radius: 12px; cursor: pointer; font-family: Cinzel, serif; font-weight: 700; font-size: 17px; letter-spacing: 1px; border: 1px solid ' + (on ? '#f6d488' : '#6b5022') + '; background: ' + (on ? '#e8b64c' : 'transparent') + '; color: ' + (on ? '#1a1206' : '#f6d488');
    };
    var guideItems = list.map(function (it, i) {
      var on = i === selIdx;
      return {
        name: it.name,
        pick: function () {
          if (onClasses) self.setState({ gClass: i, gFlip: !self.state.gFlip });
          else self.setState({ gRace: i, gFlip: !self.state.gFlip });
        },
        chipStyle: 'min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; font-size: 15px; font-weight: 600; font-family: Inter, sans-serif; border: 1px solid ' + (on ? '#f6d488' : '#4a3818') + '; background: ' + (on ? '#3a2a10' : '#17110a') + '; color: ' + (on ? '#f6d488' : '#d9cdb6')
      };
    });
    var dndOpen = this.state.dndOpen;
    var v5Open = this.state.v5Open;
    var cl = this.clans[this.state.v5Sel];
    var clanItems = this.clans.map(function (it, i) {
      var on = i === self.state.v5Sel;
      return {
        name: it.name,
        pick: function () { self.setState({ v5Sel: i, v5Flip: !self.state.v5Flip }); },
        chipStyle: 'min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; font-size: 15px; font-weight: 600; font-family: Inter, sans-serif; border: 1px solid ' + (on ? '#ff8a9a' : '#4a121c') + '; background: ' + (on ? '#3a0d16' : '#16070b') + '; color: ' + (on ? '#ffd6dc' : '#e3c6cb')
      };
    });
    var scrollTo = function (id) {
      setTimeout(function () {
        try { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      }, 80);
    };
    var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var filt = function (arr, q) {
      var n = norm(q).trim();
      if (!n) return arr;
      return arr.filter(function (s) { return norm(s.name + ' ' + s.tag + ' ' + s.desc).indexOf(n) !== -1; });
    };
    var dndSk = filt(this.dndSkillList, this.state.dndQ);
    var v5Sk = filt(this.v5SkillList, this.state.v5Q);
    var cocSk = filt(this.cocSkillList, this.state.cocQ);
    var gTab = this.state.gTab;
    var v5Tab = this.state.v5Tab;
    var cTab = this.state.cocTab;
    var v5TabStyle = function (on) {
      return 'min-height: 48px; padding: 0 28px; border-radius: 12px; cursor: pointer; font-family: Cinzel, serif; font-weight: 700; font-size: 17px; letter-spacing: 1px; border: 1px solid ' + (on ? '#ffb3bd' : '#6e1a26') + '; background: ' + (on ? '#e0485e' : 'transparent') + '; color: ' + (on ? '#1a0509' : '#ff8a9a');
    };
    var skillVals = {
      onDndSkills: gTab === 'pericias' ? 'true' : 'false',
      showDndSkills: function () { if (self.state.gTab !== 'pericias') self.setState({ gTab: 'pericias' }); },
      tabDndSkillsStyle: tabStyle(gTab === 'pericias'),
      dndSkillsOn: gTab === 'pericias',
      dndSkillsOff: gTab !== 'pericias',
      dndQ: this.state.dndQ,
      dndQSet: function (e) { self.setState({ dndQ: e && e.target ? e.target.value : '' }); },
      dndSkills: dndSk,
      dndEmpty: dndSk.length === 0,
      v5OnClans: v5Tab === 'clans' ? 'true' : 'false',
      v5OnSkills: v5Tab === 'pericias' ? 'true' : 'false',
      showClans: function () { if (self.state.v5Tab !== 'clans') self.setState({ v5Tab: 'clans', v5Flip: !self.state.v5Flip }); },
      showV5Skills: function () { if (self.state.v5Tab !== 'pericias') self.setState({ v5Tab: 'pericias' }); },
      tabClansStyle: v5TabStyle(v5Tab === 'clans'),
      tabV5SkillsStyle: v5TabStyle(v5Tab === 'pericias'),
      v5SkillsOn: v5Tab === 'pericias',
      v5SkillsOff: v5Tab !== 'pericias',
      v5Q: this.state.v5Q,
      v5QSet: function (e) { self.setState({ v5Q: e && e.target ? e.target.value : '' }); },
      v5Skills: v5Sk,
      v5Empty: v5Sk.length === 0,
      cocOnSkills: cTab === 'pericias' ? 'true' : 'false',
      showCocSkills: function () { if (self.state.cocTab !== 'pericias') self.setState({ cocTab: 'pericias' }); },
      cocSkillsOn: cTab === 'pericias',
      cocSkillsOff: cTab !== 'pericias',
      cocQ: this.state.cocQ,
      cocQSet: function (e) { self.setState({ cocQ: e && e.target ? e.target.value : '' }); },
      cocSkills: cocSk,
      cocEmpty: cocSk.length === 0
    };
    var cocOpen = this.state.cocOpen;
    var onOcc = this.state.cocTab === 'occ';
    var cList = onOcc ? this.occupations : this.creatures;
    var cIdx = onOcc ? this.state.cocOcc : this.state.cocCre;
    var cs = cList[cIdx];
    var cocTabStyle = function (on) {
      return 'min-height: 48px; padding: 0 28px; border-radius: 12px; cursor: pointer; font-family: Cinzel, serif; font-weight: 700; font-size: 17px; letter-spacing: 1px; border: 1px solid ' + (on ? '#a9f0e4' : '#1f5a52') + '; background: ' + (on ? '#5fd3bf' : 'transparent') + '; color: ' + (on ? '#04201c' : '#8ff0de');
    };
    var cocItems = cList.map(function (it, i) {
      var on = i === cIdx;
      return {
        name: it.name,
        pick: function () {
          if (onOcc) self.setState({ cocOcc: i, cocFlip: !self.state.cocFlip });
          else self.setState({ cocCre: i, cocFlip: !self.state.cocFlip });
        },
        chipStyle: 'min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer; font-size: 15px; font-weight: 600; font-family: Inter, sans-serif; border: 1px solid ' + (on ? '#8ff0de' : '#154c45') + '; background: ' + (on ? '#0f2f2b' : '#071311') + '; color: ' + (on ? '#eafffb' : '#c3dcd7')
      };
    });
    return {
      ...skillVals,
      tabCocSkillsStyle: cocTabStyle(cTab === 'pericias'),
      cocOpen: cocOpen,
      cocExpanded: cocOpen ? 'true' : 'false',
      cocBtnText: cocOpen ? 'Fechar guia' : 'Explorar o Mythos',
      cocBtnBg: cocOpen ? 'transparent' : '#5fd3bf',
      cocBtnColor: cocOpen ? '#8ff0de' : '#04201c',
      toggleCoc: function () {
        var open = !self.state.cocOpen;
        if (open) { self.setState({ cocOpen: true, dndOpen: false, v5Open: false }); scrollTo('guia-coc'); }
        else self.setState({ cocOpen: false });
      },
      closeCoc: function () { self.setState({ cocOpen: false }); scrollTo('sistemas'); },
      cocOnOcc: onOcc ? 'true' : 'false',
      cocOnCre: cTab === 'cre' ? 'true' : 'false',
      showOcc: function () { if (self.state.cocTab !== 'occ') self.setState({ cocTab: 'occ', cocFlip: !self.state.cocFlip }); },
      showCre: function () { if (self.state.cocTab !== 'cre') self.setState({ cocTab: 'cre', cocFlip: !self.state.cocFlip }); },
      tabOccStyle: cocTabStyle(cTab === 'occ'),
      tabCreStyle: cocTabStyle(cTab === 'cre'),
      cocItems: cocItems,
      cocAnim: this.state.cocFlip ? 'inA' : 'inB',
      coc: { name: cs.name, sub: cs.sub, tag: cs.tag, story: cs.story, extra: cs.extra, aLabel: cs.aLabel, aValue: cs.aValue, bLabel: cs.bLabel, bValue: cs.bValue, listATitle: cs.listATitle, listA: cs.listA, listBTitle: cs.listBTitle, listB: cs.listB, initial: cs.name.charAt(0) },
      v5Open: v5Open,
      v5Expanded: v5Open ? 'true' : 'false',
      v5BtnText: v5Open ? 'Fechar clãs' : 'Explorar os clãs',
      v5BtnBg: v5Open ? 'transparent' : '#e0485e',
      v5BtnColor: v5Open ? '#ff8a9a' : '#1a0509',
      toggleV5: function () {
        var open = !self.state.v5Open;
        self.setState({ v5Open: open, dndOpen: open ? false : self.state.dndOpen, cocOpen: open ? false : self.state.cocOpen });
        if (open) scrollTo('guia-v5');
      },
      closeV5: function () { self.setState({ v5Open: false }); scrollTo('sistemas'); },
      clanItems: clanItems,
      v5Anim: this.state.v5Flip ? 'inA' : 'inB',
      clan: { name: cl.name, nick: cl.nick, sect: cl.sect, disciplines: cl.disciplines, story: cl.story, role: cl.role, baneName: cl.baneName, bane: cl.bane, compName: cl.compName, comp: cl.comp, examples: cl.examples, initial: cl.name.charAt(0) },
      dndOpen: dndOpen,
      dndExpanded: dndOpen ? 'true' : 'false',
      dndBtnText: dndOpen ? 'Fechar guia' : 'Explorar classes e raças',
      dndBtnBg: dndOpen ? 'transparent' : '#e8b64c',
      dndBtnColor: dndOpen ? '#f6d488' : '#1a1206',
      toggleDnd: function () {
        var open = !self.state.dndOpen;
        self.setState({ dndOpen: open, v5Open: open ? false : self.state.v5Open, cocOpen: open ? false : self.state.cocOpen });
        if (open) {
          setTimeout(function () {
            try { var el = document.getElementById('guia-dnd'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
          }, 80);
        }
      },
      closeDnd: function () {
        self.setState({ dndOpen: false });
        try { var s = document.getElementById('sistemas'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
      },
      onClasses: onClasses ? 'true' : 'false',
      onRaces: gTab === 'racas' ? 'true' : 'false',
      showClasses: function () { if (self.state.gTab !== 'classes') self.setState({ gTab: 'classes', gFlip: !self.state.gFlip }); },
      showRaces: function () { if (self.state.gTab !== 'racas') self.setState({ gTab: 'racas', gFlip: !self.state.gFlip }); },
      tabClassesStyle: tabStyle(onClasses),
      tabRacesStyle: tabStyle(gTab === 'racas'),
      guideItems: guideItems,
      guideAnim: this.state.gFlip ? 'inA' : 'inB',
      guide: { name: sel.name, tag: sel.tag, motto: sel.motto, story: sel.story, traits: sel.traits, examples: sel.examples, initial: sel.name.charAt(0) },
      ...this._extraVals(scrollTo),
      heroDieClass: 'fixDie ' + (y > 220 ? 'dieDock' : 'dieHero'),
      heroRotate: 'transform-style: preserve-3d; transform: rotateX(' + Math.round(y * 0.3) + 'deg) rotateY(' + Math.round(y * 0.45) + 'deg); transition: transform .2s linear',
      heroFaces: this._heroFaces,
      dice: dice,
      shadowClass: this.state.rolled ? (this.state.flip ? 'shA' : 'shB') : '',
      styles: styles,
      types: types,
      shape: sh.pts,
      textY: sh.y,
      fontSize: sh.fs,
      isD20: this.state.type === 'd20',
      display: this.state.display,
      dieAria: this.state.type + ': ' + this.state.display,
      rollClass: this.state.rolled ? (this.state.flip ? 'rollA' : 'rollB') : 'floaty',
      popClass: this.state.flip ? 'popA' : 'popB',
      dieFill: cur.fill, dieFace: cur.face, dieEdge: cur.edge, dieText: cur.text,
      hasLabel: this.state.rolled && !this.state.rolling,
      label: label,
      labelStyle: 'margin: 0; font-family: Cinzel, serif; font-weight: 700; font-size: 20px; color: ' + color,
      rollText: this.state.rolling ? 'Rolando...' : 'Rolar ' + this.state.type,
      history: history,
      roll: function () {
        if (self.state.rolling) return;
        var t = self.state.type, n = sides;
        var v = 1 + Math.floor(Math.random() * n);
        var targets = t === 'd100' ? [Math.floor((v % 100) / 10) + 1, (v % 10) + 1] : [v];
        var gg = self._geo(t);
        var rots = targets.map(function (fv, i) {
          var prev = self.state.rots[i] || self.state.rots[0];
          return self._aim(gg, fv, prev, { a: 2 + Math.floor(Math.random() * 2), b: 1 + Math.floor(Math.random() * 2), c: Math.floor(Math.random() * 2) });
        });
        self.setState({ rolling: true, rolled: true, flip: !self.state.flip, rots: rots, dragX: 0, dragY: 0 });
        self._rollSound();
        if (self._timer) clearTimeout(self._timer);
        self._timer = setTimeout(function () {
          self._timer = null;
          var hist = [{ t: t, v: v }].concat(self.state.history).slice(0, 6);
          self.setState({ display: v, result: v, rolling: false, history: hist });
        }, 1550);
      }
    };
  }
}
window.mountSite(Component);
