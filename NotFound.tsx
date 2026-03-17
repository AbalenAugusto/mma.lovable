import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";

const artesData: Record<string, {
  nome: string; icon: string; pais: string; origem: string;
  historia: string[]; tecnicas: { nome: string; desc: string }[];
  regras: string[]; noMMA: string[]; representantes: { nome: string; desc: string }[];
  curiosidades: string[];
}> = {
  boxing: {
    nome: "Boxing", icon: "🥊", pais: "Inglaterra 🇬🇧", origem: "Século XVIII, Inglaterra",
    historia: [
      "O boxe é uma das artes marciais mais antigas do mundo, com registros que remontam à Grécia Antiga nos Jogos Olímpicos de 688 a.C. O boxe moderno, com regras e luvas, surgiu na Inglaterra no século XVIII.",
      "As Regras do Marquês de Queensberry (1867) estabeleceram o uso de luvas, rounds de 3 minutos e a contagem de 10 segundos — moldando o esporte como conhecemos hoje.",
      "O boxe se tornou um dos esportes mais populares do mundo, com lendas como Muhammad Ali, Sugar Ray Robinson, Mike Tyson e Floyd Mayweather elevando a arte a um fenômeno global.",
    ],
    tecnicas: [
      { nome: "Jab", desc: "Golpe reto com a mão da frente. Serve para medir distância, criar aberturas e manter o oponente à distância." },
      { nome: "Cross (Direto)", desc: "Golpe reto potente com a mão de trás, girando o quadril para gerar força máxima." },
      { nome: "Hook (Gancho)", desc: "Golpe circular que atinge a lateral da cabeça ou corpo. Devastador a curta distância." },
      { nome: "Uppercut", desc: "Golpe ascendente que passa por baixo da guarda, ideal para o clinch e curta distância." },
      { nome: "Footwork", desc: "Movimentação de pés é essencial — permite controlar a distância, criar ângulos e escapar de ataques." },
      { nome: "Slip & Roll", desc: "Esquivas com movimento de cabeça e tronco para evitar golpes sem sair da distância de ataque." },
    ],
    regras: [
      "Apenas golpes com os punhos acima da cintura são permitidos",
      "Rounds de 3 minutos com 1 minuto de descanso",
      "Lutas profissionais: 10-12 rounds",
      "Contagem de 10 segundos para knockdown",
      "Luvas de 8oz (profissional) a 16oz (treino)",
      "Proibido: cabeçadas, cotoveladas, agarrões, golpes abaixo da cintura",
    ],
    noMMA: [
      "O boxe é a base do striking de pé no MMA. Praticamente todo lutador de elite treina boxe intensamente.",
      "A movimentação de pés, o timing dos golpes e a capacidade de gerar poder com socos curtos são habilidades transferíveis diretamente para o octógono.",
      "Lutadores como Max Holloway, Dustin Poirier e Cody Garbrandt são conhecidos por seu boxing excepcional dentro do MMA.",
      "O 'dirty boxing' (boxe no clinch) é uma variação muito utilizada no MMA, especialmente contra a grade do octógono.",
    ],
    representantes: [
      { nome: "Max Holloway", desc: "Volume absurdo de golpes, considerado o melhor boxer puro do UFC." },
      { nome: "Dustin Poirier", desc: "Poder e técnica nos socos, especialista em trocações intensas." },
      { nome: "Israel Adesanya", desc: "Precisão cirúrgica e contra-ataques devastadores." },
      { nome: "Jorge Masvidal", desc: "Boxe agressivo e dirty boxing contra a grade." },
    ],
    curiosidades: [
      "Muhammad Ali tinha um jab tão rápido que mal aparecia nas câmeras de TV da época.",
      "O boxe foi incluído nos Jogos Olímpicos modernos em 1904.",
      "Floyd Mayweather encerrou a carreira com 50-0, um recorde invicto impressionante.",
      "O termo 'pound for pound' (libra por libra) foi criado para comparar boxeadores de categorias diferentes.",
    ],
  },
  "muay-thai": {
    nome: "Muay Thai", icon: "🦵", pais: "Tailândia 🇹🇭", origem: "Século XVI, Tailândia",
    historia: [
      "O Muay Thai, conhecido como 'A Arte das 8 Armas', é a arte marcial nacional da Tailândia. Tem suas raízes no Muay Boran, técnicas de combate usadas pelos guerreiros siameses em batalhas.",
      "O esporte moderno se desenvolveu no século XX, com a introdução de regras, luvas, ringue e rounds cronometrados. Os estádios Lumpinee e Rajadamnern em Bangkok são os templos sagrados do esporte.",
      "O Muay Thai ganhou fama mundial nas décadas de 1990-2000, especialmente através do K-1 e do MMA, onde se provou devastadoramente eficaz.",
    ],
    tecnicas: [
      { nome: "Teep (Front Kick)", desc: "Chute frontal para manter distância e controlar o ritmo da luta." },
      { nome: "Roundhouse Kick", desc: "O chute circular com a canela — o golpe mais poderoso do Muay Thai." },
      { nome: "Elbow Strikes", desc: "Cotoveladas cortantes a curta distância — responsáveis por muitos cortes e KOs." },
      { nome: "Knee Strikes", desc: "Joelhadas no clinch são devastadoras e uma marca registrada do Muay Thai." },
      { nome: "Clinch (Plum)", desc: "Controle do oponente pelo pescoço para aplicar joelhadas e cotoveladas." },
      { nome: "Low Kick", desc: "Chute baixo na coxa que acumula dano e limita a mobilidade do oponente." },
    ],
    regras: [
      "5 rounds de 3 minutos com 2 minutos de descanso",
      "Permitido: socos, chutes, joelhadas, cotoveladas e clinch",
      "Luvas de 6-8oz",
      "Proibido: cabeçadas, golpes na virilha, ataques nas articulações",
      "Juízes valorizam chutes e joelhadas mais que socos",
      "Tradição do Wai Kru (dança ritual) antes de cada luta",
    ],
    noMMA: [
      "O Muay Thai é considerado o striking mais completo para o MMA por utilizar todas as armas: punhos, cotovelos, joelhos e canelas.",
      "O clinch do Muay Thai se adapta perfeitamente ao MMA, especialmente contra a grade do octógono.",
      "Chutes baixos (low kicks) são uma das armas mais eficazes do MMA para limitar a movimentação do oponente.",
      "Lutadores como Alex Pereira, José Aldo e Anderson Silva trouxeram o Muay Thai para o mais alto nível do MMA.",
    ],
    representantes: [
      { nome: "Alex Pereira", desc: "Ex-campeão de kickboxing/Muay Thai, trouxe poder devastador para o UFC." },
      { nome: "José Aldo", desc: "Low kicks e checagem de chutes lendários." },
      { nome: "Anderson Silva", desc: "Clinch com joelhadas e cotoveladas precisas." },
      { nome: "Valentina Shevchenko", desc: "Múltipla campeã de Muay Thai antes do MMA." },
    ],
    curiosidades: [
      "Na Tailândia, crianças começam a lutar Muay Thai profissionalmente a partir dos 8 anos.",
      "O Muay Thai é chamado de 'A Arte das 8 Armas' por usar punhos (2), cotovelos (2), joelhos (2) e canelas (2).",
      "Buakaw Banchamek é considerado o lutador de Muay Thai mais famoso internacionalmente.",
      "O ritual Wai Kru Ram Muay é uma dança realizada antes de cada luta em homenagem ao mestre e à tradição.",
    ],
  },
  wrestling: {
    nome: "Wrestling", icon: "🤼", pais: "EUA / Global 🌍", origem: "Antiguidade — civilizações grega, romana e persa",
    historia: [
      "O wrestling é uma das formas de combate mais antigas da humanidade, com registros de 15.000 anos em pinturas rupestres. Era parte central dos Jogos Olímpicos da Grécia Antiga.",
      "Nos EUA, o wrestling (folkstyle) se tornou o esporte universitário mais popular, criando uma pipeline de atletas que dominam o MMA. O wrestling olímpico (freestyle e greco-romano) é praticado globalmente.",
      "O Daguestão (Rússia) é considerado a maior potência do wrestling mundial, com uma tradição de combate milenar que produziu campeões como Khabib Nurmagomedov.",
    ],
    tecnicas: [
      { nome: "Double Leg Takedown", desc: "Queda dupla pegando as duas pernas — o takedown mais usado no MMA." },
      { nome: "Single Leg Takedown", desc: "Agarrar uma perna e derrubar o oponente com controle lateral." },
      { nome: "Body Lock Takedown", desc: "Abraçar o tronco do oponente e derrubá-lo com pressão e peso." },
      { nome: "Sprawl", desc: "Defesa de queda jogando as pernas para trás e pressionando o oponente para baixo." },
      { nome: "Chain Wrestling", desc: "Encadear tentativas de queda — se a primeira falha, transicionar para outra." },
      { nome: "Ground and Pound", desc: "Controlar o oponente no chão e aplicar golpes — fusão de wrestling com striking." },
    ],
    regras: [
      "Freestyle: pontos por quedas, exposição e controle",
      "Greco-Romano: proibido atacar abaixo da cintura",
      "Folkstyle (EUA): ênfase em controle e escape",
      "Vitória por pin (imobilização dos ombros no tatame)",
      "Rounds de 2-3 minutos dependendo do estilo",
      "Categorias de peso rigorosas",
    ],
    noMMA: [
      "O wrestling é considerado a habilidade mais importante do MMA moderno. Quem controla onde a luta acontece (pé ou chão) controla a luta.",
      "Wrestlers dominam o UFC: dos 12 campeões atuais, a maioria tem base forte em wrestling.",
      "O 'takedown defense' (defesa de queda) é tão importante quanto os takedowns ofensivos.",
      "O wrestling contra a grade (cage wrestling) é uma sub-disciplina única do MMA que não existe em outras competições.",
    ],
    representantes: [
      { nome: "Khabib Nurmagomedov", desc: "Pressão implacável com wrestling — aposentou-se invicto 29-0." },
      { nome: "Kamaru Usman", desc: "Wrestling dominante com clinch contra a grade devastador." },
      { nome: "Henry Cejudo", desc: "Medalhista olímpico que conquistou dois títulos no UFC." },
      { nome: "Daniel Cormier", desc: "Wrestling olímpico aplicado ao MMA no mais alto nível." },
    ],
    curiosidades: [
      "Henry Cejudo é o único lutador a ter medalha de ouro olímpica E cinturão do UFC.",
      "O Daguestão tem mais campeões mundiais de wrestling per capita que qualquer região do mundo.",
      "O wrestling foi parte de todas as edições dos Jogos Olímpicos modernos desde 1896.",
      "Nos EUA, mais de 250.000 estudantes praticam wrestling no ensino médio.",
    ],
  },
  bjj: {
    nome: "Brazilian Jiu-Jitsu", icon: "🥋", pais: "Brasil 🇧🇷", origem: "Início do século XX, Brasil",
    historia: [
      "O BJJ nasceu quando Mitsuyo Maeda, um judoca japonês, emigrou para o Brasil e ensinou suas técnicas à família Gracie em Belém do Pará, na década de 1910.",
      "Hélio Gracie adaptou as técnicas para um corpo menor e mais fraco, criando um sistema focado em alavancas, estrangulamentos e combate no solo — nascendo assim o Jiu-Jitsu Brasileiro.",
      "O BJJ ganhou fama mundial quando Royce Gracie venceu o UFC 1 em 1993, derrotando oponentes maiores e mais fortes com técnica pura. Isso revolucionou as artes marciais e deu origem ao MMA moderno.",
    ],
    tecnicas: [
      { nome: "Rear Naked Choke", desc: "Estrangulamento pelas costas — a finalização mais comum do MMA." },
      { nome: "Triangle Choke", desc: "Estrangulamento usando as pernas ao redor do pescoço e braço do oponente." },
      { nome: "Armbar", desc: "Chave de braço hiperestendendo o cotovelo — técnica clássica e devastadora." },
      { nome: "Guillotine Choke", desc: "Estrangulamento frontal agarrando o pescoço — comum em transições de queda." },
      { nome: "Guard (Guarda)", desc: "Posição defensiva usando as pernas para controlar o oponente por baixo." },
      { nome: "Sweep", desc: "Inversão de posição a partir da guarda — transformar desvantagem em dominância." },
    ],
    regras: [
      "Vitória por finalização (submission), pontos ou vantagens",
      "Pontos: montada (4), costas (4), passagem de guarda (3), queda (2), raspagem (2)",
      "Faixas: branca, azul, roxa, marrom e preta",
      "Tempo varia: 5 a 10 minutos dependendo da faixa",
      "Gi (com kimono) e No-Gi (sem kimono) são modalidades distintas",
      "ADCC é o principal campeonato de grappling sem kimono do mundo",
    ],
    noMMA: [
      "O BJJ é a arte fundamental do MMA. Todo lutador precisa ter pelo menos defesa de chão sólida para sobreviver.",
      "Charles Oliveira detém o recorde de mais finalizações na história do UFC (16), todas usando técnicas de BJJ.",
      "O BJJ moderno no MMA evoluiu para incluir leg locks (chaves de perna) como armas principais.",
      "A posição de guarda é única do BJJ e permite que um lutador ataque mesmo por baixo do oponente.",
    ],
    representantes: [
      { nome: "Charles Oliveira", desc: "Recordista de finalizações no UFC — mago do BJJ." },
      { nome: "Demian Maia", desc: "Faixa preta que transformou cada luta numa demonstração de Jiu-Jitsu." },
      { nome: "Mackenzie Dern", desc: "Campeã mundial de BJJ e atual campeã peso-palha do UFC." },
      { nome: "Ronaldo 'Jacaré' Souza", desc: "Múltiplo campeão mundial de BJJ com transição dominante para o MMA." },
    ],
    curiosidades: [
      "Royce Gracie pesava apenas 80kg quando derrotou oponentes de 120kg+ no UFC 1.",
      "A família Gracie tem mais de 100 membros que praticam ou praticaram BJJ competitivamente.",
      "O BJJ é a única arte marcial onde um praticante menor pode consistentemente vencer alguém maior.",
      "Gordon Ryan é considerado o maior grappler da história moderna no No-Gi.",
    ],
  },
  judo: {
    nome: "Judo", icon: "🎽", pais: "Japão 🇯🇵", origem: "1882, Japão — criado por Jigoro Kano",
    historia: [
      "O Judo foi criado em 1882 por Jigoro Kano, que selecionou e refinou técnicas do Jiu-Jitsu tradicional japonês, removendo as mais perigosas e criando um sistema seguro de treinamento.",
      "Kano fundou o Kodokan, o instituto que se tornou o berço mundial do Judo. Seu lema — 'Máxima eficiência com mínimo esforço' — define a filosofia da arte.",
      "O Judo se tornou esporte olímpico em 1964 (Tóquio) e é hoje praticado em mais de 200 países, sendo uma das artes marciais mais difundidas do mundo.",
    ],
    tecnicas: [
      { nome: "Ippon Seoi Nage", desc: "Arremesso por cima do ombro — espetacular e eficaz." },
      { nome: "Osoto Gari", desc: "Rasteira por fora — desequilibra e derruba com a perna por trás." },
      { nome: "Uchi Mata", desc: "Arremesso com a coxa interna — considerado o golpe mais bonito do Judo." },
      { nome: "Harai Goshi", desc: "Varrida de quadril com rotação completa do corpo." },
      { nome: "Ne-Waza", desc: "Técnicas de solo incluindo imobilizações, chaves e estrangulamentos." },
      { nome: "Tai Otoshi", desc: "Queda do corpo — arremesso sem contato de quadril, usando timing perfeito." },
    ],
    regras: [
      "Vitória por Ippon (arremesso perfeito, finalização ou imobilização de 20s)",
      "Waza-ari: meio ponto (dois waza-ari = ippon)",
      "Lutas de 4 minutos (masculino) e 4 minutos (feminino)",
      "Proibido: atacar as pernas diretamente (regra moderna), golpes, chutes",
      "Penalidades (shido) por passividade ou técnicas ilegais",
      "Golden Score: tempo extra sem limite até alguém pontuar",
    ],
    noMMA: [
      "Os arremessos do Judo são devastadores no MMA — jogar alguém no chão com força pode decidir uma luta.",
      "Ronda Rousey popularizou o Judo no MMA com seus arremessos e armbars letais.",
      "O trip (rasteira) do Judo é muito usado no clinch contra a grade do octógono.",
      "Judocas no MMA têm excelente equilíbrio e capacidade de lutar em pé no clinch.",
    ],
    representantes: [
      { nome: "Ronda Rousey", desc: "Medalhista olímpica de Judo e pioneira do MMA feminino." },
      { nome: "Fedor Emelianenko", desc: "Sambo/Judo aplicado — arremessos devastadores no PRIDE." },
      { nome: "Kayla Harrison", desc: "Bicampeã olímpica de Judo e campeã de MMA no PFL." },
      { nome: "Yoshihiro Akiyama", desc: "Judoca olímpico sul-coreano que competiu no UFC." },
    ],
    curiosidades: [
      "Jigoro Kano foi o primeiro membro asiático do Comitê Olímpico Internacional.",
      "O Judo é praticado em mais de 200 países e tem mais de 40 milhões de praticantes.",
      "A faixa preta de Judo requer em média 5-7 anos de prática dedicada.",
      "O Judo influenciou diretamente a criação do BJJ através de Mitsuyo Maeda.",
    ],
  },
  karate: {
    nome: "Karate", icon: "🥋", pais: "Japão / Okinawa 🇯🇵", origem: "Século XIX, Okinawa",
    historia: [
      "O Karate se originou em Okinawa, uma ilha entre o Japão e a China, como uma fusão de técnicas locais (Te) com artes marciais chinesas. Era praticado em segredo durante a ocupação japonesa.",
      "Gichin Funakoshi levou o Karate para o Japão continental na década de 1920, popularizando-o e criando o estilo Shotokan. Outros estilos como Kyokushin, Goju-Ryu e Shito-Ryu também se desenvolveram.",
      "O Karate se tornou esporte olímpico em 2020 (Tóquio) e é praticado por mais de 100 milhões de pessoas no mundo.",
    ],
    tecnicas: [
      { nome: "Mae Geri (Front Kick)", desc: "Chute frontal direto — rápido e eficaz para manter distância." },
      { nome: "Mawashi Geri (Roundhouse)", desc: "Chute circular com precisão e timing característicos." },
      { nome: "Gyaku Zuki (Reverse Punch)", desc: "Soco reverso com rotação do quadril — o golpe de potência do Karate." },
      { nome: "Ura Mawashi Geri", desc: "Chute giratório com o calcanhar — espetacular e nocauteador." },
      { nome: "Distância e Timing", desc: "O Karate enfatiza controle de distância e timing perfeito para contra-ataques." },
      { nome: "Kata", desc: "Formas pré-definidas que desenvolvem técnica, respiração e mentalidade." },
    ],
    regras: [
      "Kumite (luta): pontos por técnicas controladas à cabeça e corpo",
      "Ippon (3 pontos): chute na cabeça, arremesso seguido de golpe",
      "Waza-ari (2 pontos): chute no tronco",
      "Yuko (1 ponto): soco no tronco ou cabeça",
      "Kata: competição de formas julgada por técnica, poder e ritmo",
      "Kyokushin: luta de contato pleno sem proteção facial",
    ],
    noMMA: [
      "O Karate traz uma movimentação única ao MMA: blading do corpo, entradas explosivas e contra-ataques à distância.",
      "Lyoto Machida foi o primeiro karateca a se tornar campeão do UFC, usando um estilo elusivo e contra-ofensivo.",
      "Stephen 'Wonderboy' Thompson popularizou o Karate no MMA moderno com seu footwork incomparável.",
      "O side kick (chute lateral) e o front kick (mae geri) são armas poderosas que karatecas trouxeram para o MMA.",
    ],
    representantes: [
      { nome: "Lyoto Machida", desc: "Campeão do UFC com estilo Shotokan puro e elegante." },
      { nome: "Stephen Thompson", desc: "Footwork e contra-ataques que frustram qualquer oponente." },
      { nome: "Georges St-Pierre", desc: "Base de Kyokushin integrada ao seu jogo completo." },
      { nome: "Robert Whittaker", desc: "Karate com wrestling, criando um estilo híbrido letal." },
    ],
    curiosidades: [
      "O Karate era praticado em segredo em Okinawa — ensinar a estrangeiros era proibido.",
      "A palavra 'Karate' significa 'mão vazia' (空手) em japonês.",
      "O Kyokushin de Mas Oyama é tão intenso que os praticantes quebram pedras e tábuas nos testes de faixa.",
      "Anderson Silva praticou Karate antes de se tornar o maior peso-médio da história do UFC.",
    ],
  },
  sambo: {
    nome: "Sambo", icon: "🤼", pais: "Rússia 🇷🇺", origem: "Década de 1920, União Soviética",
    historia: [
      "O Sambo (Самбо — Самозащита Без Оружия, 'defesa pessoal sem armas') foi criado na década de 1920 na União Soviética por Viktor Spiridonov e Vasili Oshchepkov.",
      "O sistema combina técnicas de wrestling, Judo e artes marciais locais das repúblicas soviéticas. O Combat Sambo adicionou golpes (socos, chutes, cabeçadas) ao grappling.",
      "O Daguestão, república no sul da Rússia, se tornou o epicentro do Combat Sambo, produzindo uma geração de lutadores que domina o MMA mundial.",
    ],
    tecnicas: [
      { nome: "Leg Locks", desc: "Chaves de perna são a marca registrada do Sambo — especialmente knee bars e heel hooks." },
      { nome: "Throws (Arremessos)", desc: "Arremessos explosivos derivados do Judo e wrestling." },
      { nome: "Ground Control", desc: "Controle posicional no solo com pressão constante." },
      { nome: "Striking (Combat Sambo)", desc: "Golpes integrados ao grappling — socos, chutes e joelhadas durante quedas." },
      { nome: "Submission Chains", desc: "Sequências de finalizações encadeadas que não dão chance de escape." },
      { nome: "Clinch Takedowns", desc: "Quedas do clinch com controle do tronco e viagens de perna." },
    ],
    regras: [
      "Sport Sambo: pontos por quedas, imobilizações e finalizações (sem estrangulamentos)",
      "Combat Sambo: permite golpes, estrangulamentos e finalizações — o mais próximo do MMA",
      "Rounds de 5 minutos",
      "Vitória por finalização, nocaute (combat) ou pontos",
      "Uniforme: sambovka (jaqueta), shorts e sapatos de sambo",
      "Proibido (sport): estrangulamentos — a principal diferença para o Judo/BJJ",
    ],
    noMMA: [
      "O Sambo, especialmente o Combat Sambo, é considerado a arte marcial mais próxima do MMA por combinar striking e grappling.",
      "Khabib Nurmagomedov e Islam Makhachev são os maiores exemplos da eficácia do Sambo no MMA — ambos campeões do UFC.",
      "A escola do Daguestão de Sambo/Wrestling produziu a maior concentração de campeões de MMA do mundo.",
      "As leg locks do Sambo se tornaram armas cada vez mais importantes no MMA moderno.",
    ],
    representantes: [
      { nome: "Khabib Nurmagomedov", desc: "Aposentou-se invicto 29-0 — a personificação do Sambo no MMA." },
      { nome: "Islam Makhachev", desc: "Bicampeão do UFC, continuando o legado do Sambo dagestanês." },
      { nome: "Fedor Emelianenko", desc: "Considerado o GOAT do MMA — Combat Sambo puro." },
      { nome: "Umar Nurmagomedov", desc: "Nova geração do Sambo dagestanês no UFC." },
    ],
    curiosidades: [
      "O Sambo era treinamento obrigatório para as forças armadas soviéticas.",
      "No Daguestão, o wrestling/sambo é mais popular que o futebol — crianças começam a treinar aos 5 anos.",
      "Fedor Emelianenko é Mestre Honorário do Esporte em Sambo na Rússia.",
      "O Combat Sambo permite cabeçadas em algumas competições — uma das poucas artes que ainda permite isso.",
    ],
  },
  kickboxing: {
    nome: "Kickboxing", icon: "🥊", pais: "Japão / Holanda 🇳🇱", origem: "Década de 1960, Japão",
    historia: [
      "O Kickboxing surgiu no Japão na década de 1960, criado por Osamu Noguchi que combinou Karate com Muay Thai. O esporte rapidamente se espalhou pela Europa, especialmente na Holanda.",
      "O estilo holandês (Dutch Kickboxing) se tornou o mais influente, com academias como Mejiro Gym e Mike's Gym produzindo lendas como Ernesto Hoost, Peter Aerts e Semmy Schilt.",
      "O K-1 Grand Prix (1993-2012) elevou o kickboxing ao seu auge de popularidade, reunindo os melhores lutadores do mundo em eventos épicos no Japão.",
    ],
    tecnicas: [
      { nome: "Dutch Combo", desc: "Combinação clássica: jab-cross-hook-low kick — a marca registrada do estilo holandês." },
      { nome: "Low Kick", desc: "Chute baixo na coxa externa que destrói a mobilidade do oponente ao longo da luta." },
      { nome: "Left Hook", desc: "O gancho de esquerda é considerado o golpe mais perigoso do kickboxing." },
      { nome: "High Kick", desc: "Chute alto na cabeça — responsável pelos KOs mais espetaculares." },
      { nome: "Body Shot", desc: "Golpes no corpo (socos e chutes) que drenam a energia do oponente." },
      { nome: "Check (Checagem)", desc: "Defesa de chute levantando a canela — bloqueia e pode machucar o atacante." },
    ],
    regras: [
      "Rounds de 3 minutos (3-5 rounds dependendo do evento)",
      "Permitido: socos, chutes, joelhadas (em algumas regras)",
      "Proibido: cotoveladas (diferença principal para Muay Thai), clinch prolongado",
      "Luvas de 10oz",
      "Knockdown: contagem de 8 segundos (3 knockdowns = TKO em muitas organizações)",
      "K-1 Rules: o formato mais popular internacionalmente",
    ],
    noMMA: [
      "O kickboxing é uma das bases de striking mais completas para o MMA, combinando socos e chutes com alto volume.",
      "Alex Pereira é o exemplo perfeito: campeão de kickboxing no GLORY que conquistou dois cinturões no UFC.",
      "Israel Adesanya também veio do kickboxing profissional, trazendo precisão e distância excepcionais.",
      "O estilo holandês é especialmente eficaz no MMA por sua agressividade e combinações devastadoras.",
    ],
    representantes: [
      { nome: "Alex Pereira", desc: "Campeão do GLORY e bicampeão do UFC — a maior transição kickboxing→MMA." },
      { nome: "Israel Adesanya", desc: "75+ lutas de kickboxing antes do MMA, com striking cirúrgico." },
      { nome: "Alistair Overeem", desc: "Competiu no K-1 Grand Prix e foi campeão do Strikeforce." },
      { nome: "Mark Hunt", desc: "Campeão do K-1 GP 2001, conhecido pelo poder absurdo no UFC." },
    ],
    curiosidades: [
      "O K-1 Grand Prix lotava o Tokyo Dome com 70.000+ espectadores.",
      "Alex Pereira é o único homem que nocauteou Israel Adesanya no kickboxing E no MMA.",
      "O estilo holandês enfatiza mais os socos que o Muay Thai, que prioriza chutes.",
      "Rico Verhoeven é o atual reinante do GLORY, com mais de 50 vitórias profissionais.",
    ],
  },
  taekwondo: {
    nome: "Taekwondo", icon: "🦵", pais: "Coreia do Sul 🇰🇷", origem: "Década de 1940, Coreia do Sul",
    historia: [
      "O Taekwondo foi desenvolvido na Coreia do Sul nas décadas de 1940-50, combinando técnicas tradicionais coreanas (Taekkyeon) com influências do Karate japonês.",
      "Em 1966, o General Choi Hong Hi fundou a ITF (International Taekwondo Federation). Em 1973, a WTF (agora World Taekwondo) foi criada com foco esportivo e olímpico.",
      "O Taekwondo se tornou esporte olímpico oficial em 2000 (Sydney) e é hoje uma das artes marciais mais praticadas do mundo, com mais de 80 milhões de praticantes.",
    ],
    tecnicas: [
      { nome: "Roundhouse Kick (Dollyo Chagi)", desc: "Chute circular rápido — o mais usado no Taekwondo." },
      { nome: "Spinning Back Kick", desc: "Chute giratório com o calcanhar — extremamente potente e nocauteador." },
      { nome: "Axe Kick (Naeryeo Chagi)", desc: "Chute descendente que cai sobre o ombro ou cabeça do oponente." },
      { nome: "Head Kick", desc: "Chutes altos na cabeça, favorecidos pelo sistema de pontuação." },
      { nome: "Spinning Hook Kick", desc: "Chute giratório com gancho — espetacular e devastador quando conecta." },
      { nome: "Blitz (Step-Slide)", desc: "Entrada explosiva cobrindo distância instantaneamente para atacar." },
    ],
    regras: [
      "3 rounds de 2 minutos com 1 minuto de descanso",
      "Pontuação eletrônica com sensores no colete e capacete",
      "Chute no corpo: 2 pontos; chute na cabeça: 3 pontos; chute giratório: bônus de 1 ponto",
      "Soco no corpo: 1 ponto (socos na cabeça proibidos)",
      "Golden Round em caso de empate",
      "Proibido: agarrar, empurrar, atacar abaixo da cintura, socos na cabeça",
    ],
    noMMA: [
      "O Taekwondo traz chutes espetaculares e acrobáticos para o MMA, gerando alguns dos KOs mais memoráveis da história.",
      "Anthony Pettis é famoso pelo 'Showtime Kick' — um chute saltando da grade do octógono que nocauteou Ben Henderson.",
      "Yair Rodriguez utiliza chutes giratórios do Taekwondo com eficácia devastadora.",
      "A flexibilidade e agilidade do Taekwondo se traduzem em head kicks rápidos e inesperados no MMA.",
    ],
    representantes: [
      { nome: "Anthony Pettis", desc: "Chutes criativos e o icônico 'Showtime Kick' contra a grade." },
      { nome: "Yair Rodriguez", desc: "Chutes giratórios e acrobáticos que produzem KOs espetaculares." },
      { nome: "Valentina Shevchenko", desc: "Base de Taekwondo com head kicks precisos e devastadores." },
      { nome: "Cung Le", desc: "Campeão de Taekwondo e kickboxing com chutes lendários no MMA." },
    ],
    curiosidades: [
      "O Taekwondo é praticado por mais de 80 milhões de pessoas em 210 países.",
      "A palavra 'Taekwondo' significa 'o caminho dos pés e mãos' (跆拳道).",
      "Na Coreia do Sul, o Taekwondo é parte obrigatória da educação física escolar.",
      "O recorde de chutes giratórios em 1 minuto é de 83, segundo o Guinness World Records.",
    ],
  },
  capoeira: {
    nome: "Capoeira", icon: "🎵", pais: "Brasil 🇧🇷", origem: "Século XVI, Brasil — criada por africanos escravizados",
    historia: [
      "A Capoeira nasceu no Brasil durante o período colonial, criada por africanos escravizados como uma forma de resistência disfarçada de dança e brincadeira.",
      "Foi proibida por lei no Brasil até 1937, quando Mestre Bimba conseguiu reconhecimento oficial para sua academia em Salvador. Ele criou a Capoeira Regional, mais combativa, enquanto Mestre Pastinha preservou a Capoeira Angola, mais tradicional.",
      "Em 2014, a Capoeira foi declarada Patrimônio Cultural Imaterial da Humanidade pela UNESCO. Hoje é praticada em mais de 150 países.",
    ],
    tecnicas: [
      { nome: "Ginga", desc: "O movimento base — balanço constante que gera ritmo, esquivas e aberturas para ataques." },
      { nome: "Meia-Lua de Compasso", desc: "Chute giratório com a mão no chão — o golpe mais icônico da Capoeira." },
      { nome: "Armada", desc: "Chute giratório de fora para dentro com o peito do pé." },
      { nome: "Rasteira", desc: "Varredura nos pés do oponente para derrubá-lo — timing é essencial." },
      { nome: "Queixada", desc: "Chute de fora para dentro como um gancho — rápido e enganador." },
      { nome: "Esquiva / Negativa", desc: "Movimentos de defesa que permitem evasão enquanto mantêm posição para contra-atacar." },
    ],
    regras: [
      "A roda: círculo onde dois capoeiristas jogam ao ritmo da música",
      "Berimbau: instrumento principal que dita o ritmo e o estilo do jogo",
      "Sem rounds fixos — o mestre ou a música determinam o ritmo",
      "Graduação por cordas/cordéis (cores variam entre grupos)",
      "Capoeira Regional: mais combativa e acrobática",
      "Capoeira Angola: mais tradicional, próxima ao chão e ritualística",
    ],
    noMMA: [
      "A Capoeira traz movimentos imprevisíveis e não-ortodoxos que confundem oponentes treinados em artes marciais tradicionais.",
      "Anderson Silva incorporou movimentos de Capoeira em seu estilo, especialmente esquivas e front kicks.",
      "José Aldo usava o ritmo e timing da Capoeira baiana para seus contra-ataques devastadores.",
      "Chutes giratórios da Capoeira (meia-lua de compasso) são extremamente difíceis de ler e defender no MMA.",
    ],
    representantes: [
      { nome: "Anderson Silva", desc: "Incorporou ginga e movimentos de Capoeira ao seu striking lendário." },
      { nome: "José Aldo", desc: "Nascido na Bahia, trouxe o ritmo da Capoeira para o octógono." },
      { nome: "Marcus 'Lelo' Aurélio", desc: "Famoso pelo nocaute com um chute de Capoeira no MMA." },
      { nome: "Conor McGregor", desc: "Incorporou movimentos de Capoeira ao seu estilo, incluindo a ginga." },
    ],
    curiosidades: [
      "A Capoeira foi ilegal no Brasil por quase 400 anos (1500s-1937).",
      "O berimbau, instrumento de uma corda, é considerado a 'alma' da Capoeira.",
      "Mestre Bimba nunca perdeu uma luta real — desafiou lutadores de todas as artes marciais.",
      "A Capoeira é a única arte marcial que é também música, dança e expressão cultural ao mesmo tempo.",
    ],
  },
};

const ArteDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const arte = id ? artesData[id] : null;

  if (!arte) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-3xl font-heading font-bold mb-4">Arte não encontrada</h1>
          <Link to="/artes-marciais" className="text-primary hover:underline">← Voltar para Artes Marciais</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-6 py-16">
        <Link to="/artes-marciais" className="text-sm text-primary hover:underline mb-8 inline-block">← Voltar para Artes Marciais</Link>

        <div className="flex items-center gap-4 mb-2">
          <span className="text-5xl">{arte.icon}</span>
          <div>
            <SectionTitle gradient>{arte.nome}</SectionTitle>
            <div className="font-condensed text-sm text-primary uppercase tracking-wide">{arte.pais} — {arte.origem}</div>
          </div>
        </div>

        {/* História */}
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-bold mb-4 border-l-4 border-primary pl-4">História</h2>
          <div className="space-y-4">
            {arte.historia.map((p, i) => (
              <p key={i} className="text-txt-secondary leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        {/* Técnicas */}
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-bold mb-6 border-l-4 border-primary pl-4">Técnicas Principais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {arte.tecnicas.map((t) => (
              <div key={t.nome} className="bg-card/60 border border-border rounded-lg p-5">
                <h3 className="font-heading font-bold text-lg mb-1">{t.nome}</h3>
                <p className="text-sm text-txt-secondary leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Regras */}
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-bold mb-4 border-l-4 border-primary pl-4">Regras</h2>
          <ul className="space-y-2">
            {arte.regras.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-txt-secondary">
                <span className="text-primary font-bold mt-0.5">→</span> {r}
              </li>
            ))}
          </ul>
        </section>

        {/* No MMA */}
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-bold mb-4 border-l-4 border-primary pl-4">No MMA</h2>
          <div className="space-y-3">
            {arte.noMMA.map((p, i) => (
              <p key={i} className="text-txt-secondary leading-relaxed">{p}</p>
            ))}
          </div>
        </section>

        {/* Representantes */}
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-bold mb-6 border-l-4 border-primary pl-4">Representantes no MMA</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {arte.representantes.map((r) => (
              <div key={r.nome} className="bg-card/60 border border-border rounded-lg p-5">
                <h3 className="font-heading font-bold text-lg mb-1">{r.nome}</h3>
                <p className="text-sm text-txt-secondary">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Curiosidades */}
        <section className="mt-12 mb-8">
          <h2 className="font-heading text-2xl font-bold mb-4 border-l-4 border-primary pl-4">Curiosidades</h2>
          <ul className="space-y-2">
            {arte.curiosidades.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-txt-secondary">
                <span className="text-primary font-bold mt-0.5">💡</span> {c}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default ArteDetalhe;
