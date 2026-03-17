// MMA Data - centralized data store
export const DATA = {
  campeoes_atuais: {
    masculino: [
      { nome: "Joshua Van", divisao: "Peso-Mosca", peso: "125 lbs", pais: "🇰🇷", p4p: 12, record: "15-3-0", slug: "joshua-van" },
      { nome: "Petr Yan", divisao: "Peso-Galo", peso: "135 lbs", pais: "🇷🇺", p4p: 11, record: "18-5-0", slug: "petr-yan" },
      { nome: "Alexander Volkanovski", divisao: "Peso-Pena", peso: "145 lbs", pais: "🇦🇺", p4p: 4, record: "27-4-0", slug: "alexander-volkanovski" },
      { nome: "Ilia Topuria", divisao: "Peso-Leve", peso: "155 lbs", pais: "🇬🇪", p4p: 2, record: "16-0-0", slug: "ilia-topuria" },
      { nome: "Islam Makhachev", divisao: "Peso Meio-Médio", peso: "170 lbs", pais: "🇷🇺", p4p: 1, record: "28-1-0", slug: "islam-makhachev" },
      { nome: "Khamzat Chimaev", divisao: "Peso-Médio", peso: "185 lbs", pais: "🇸🇪", p4p: 3, record: "14-0-0", slug: "khamzat-chimaev" },
      { nome: "Alex Poatan Pereira", divisao: "Peso Meio-Pesado", peso: "205 lbs", pais: "🇧🇷", p4p: 7, record: "12-2-0", slug: "alex-pereira" },
      { nome: "Tom Aspinall", divisao: "Peso-Pesado", peso: "265 lbs", pais: "🇬🇧", p4p: 6, record: "15-3-0", slug: "tom-aspinall" },
      { nome: "Max Holloway", divisao: "BMF", peso: "---", pais: "🇺🇸", p4p: null, record: "26-7-0", slug: "max-holloway" },
    ],
    feminino: [
      { nome: "Mackenzie Dern", divisao: "Peso-Palha", peso: "115 lbs", pais: "🇧🇷", p4p: 10, record: "14-4-0", slug: "mackenzie-dern" },
      { nome: "Valentina Shevchenko", divisao: "Peso-Mosca", peso: "125 lbs", pais: "🇰🇬", p4p: 1, record: "24-4-0", slug: "valentina-shevchenko" },
      { nome: "Julianna Peña", divisao: "Peso-Galo", peso: "135 lbs", pais: "🇺🇸", p4p: 9, record: "13-5-0", slug: "julianna-pena" },
    ],
  },
  p4p: {
    masculino: [
      { pos: 1, nome: "Islam Makhachev", divisao: "Peso Meio-Médio", champ: true },
      { pos: 2, nome: "Ilia Topuria", divisao: "Peso-Leve", champ: true },
      { pos: 3, nome: "Khamzat Chimaev", divisao: "Peso-Médio", champ: true },
      { pos: 4, nome: "Alexander Volkanovski", divisao: "Peso-Pena", champ: true },
      { pos: 5, nome: "Charles Oliveira", divisao: "Peso-Leve", champ: false },
      { pos: 6, nome: "Tom Aspinall", divisao: "Peso-Pesado", champ: true },
      { pos: 7, nome: "Alex Pereira", divisao: "Peso Meio-Pesado", champ: true },
      { pos: 8, nome: "Dricus du Plessis", divisao: "Peso-Médio", champ: false },
      { pos: 9, nome: "Leon Edwards", divisao: "Peso Meio-Médio", champ: false },
      { pos: 10, nome: "Max Holloway", divisao: "BMF", champ: true },
    ],
    feminino: [
      { pos: 1, nome: "Valentina Shevchenko", divisao: "Peso-Mosca", champ: true },
      { pos: 2, nome: "Zhang Weili", divisao: "Peso-Palha", champ: false },
      { pos: 3, nome: "Tatiana Suarez", divisao: "Peso-Palha", champ: false },
      { pos: 4, nome: "Amanda Nunes", divisao: "Peso-Galo", champ: false },
      { pos: 5, nome: "Alexa Grasso", divisao: "Peso-Mosca", champ: false },
    ],
  },
  divisoes: {
    masculino: [
      { nome: "Peso-Mosca", lbs: "125 lbs", kg: "56.7 kg", campeao: "Joshua Van", contendores: ["Alexandre Pantoja", "Brandon Moreno", "Manel Kape", "Amir Albazi", "Tatsuro Taira"] },
      { nome: "Peso-Galo", lbs: "135 lbs", kg: "61.2 kg", campeao: "Petr Yan", contendores: ["Merab Dvalishvili", "Sean O'Malley", "Cory Sandhagen", "Umar Nurmagomedov", "Song Yadong"] },
      { nome: "Peso-Pena", lbs: "145 lbs", kg: "65.8 kg", campeao: "A. Volkanovski", contendores: ["Ilia Topuria", "Max Holloway", "Yair Rodriguez", "Brian Ortega", "Arnold Allen"] },
      { nome: "Peso-Leve", lbs: "155 lbs", kg: "70.3 kg", campeao: "Ilia Topuria", contendores: ["Charles Oliveira", "Dustin Poirier", "Justin Gaethje", "Beneil Dariush", "Michael Chandler"] },
      { nome: "Peso Meio-Médio", lbs: "170 lbs", kg: "77.1 kg", campeao: "Islam Makhachev", contendores: ["Leon Edwards", "Belal Muhammad", "Jack Della Maddalena", "Shavkat Rakhmonov", "Sean Brady"] },
      { nome: "Peso-Médio", lbs: "185 lbs", kg: "83.9 kg", campeao: "Khamzat Chimaev", contendores: ["Dricus du Plessis", "Israel Adesanya", "Sean Strickland", "Robert Whittaker", "Paulo Costa"] },
      { nome: "Peso Meio-Pesado", lbs: "205 lbs", kg: "93.0 kg", campeao: "Alex Pereira", contendores: ["Magomed Ankalaev", "Jamahal Hill", "Jiri Prochazka", "Aleksandar Rakic", "Jan Blachowicz"] },
      { nome: "Peso-Pesado", lbs: "265 lbs", kg: "120.2 kg", campeao: "Tom Aspinall", contendores: ["Jon Jones", "Ciryl Gane", "Curtis Blaydes", "Sergei Pavlovich", "Jailton Almeida"] },
    ],
    feminino: [
      { nome: "Peso-Palha", lbs: "115 lbs", kg: "52.2 kg", campeao: "Mackenzie Dern", contendores: ["Zhang Weili", "Tatiana Suarez", "Virna Jandiroba", "Yan Xiaonan", "Amanda Lemos"] },
      { nome: "Peso-Mosca", lbs: "125 lbs", kg: "56.7 kg", campeao: "V. Shevchenko", contendores: ["Alexa Grasso", "Manon Fiorot", "Taila Santos", "Erin Blanchfield", "Amanda Ribas"] },
      { nome: "Peso-Galo", lbs: "135 lbs", kg: "61.2 kg", campeao: "Julianna Peña", contendores: ["Raquel Pennington", "Mayra Bueno Silva", "Holly Holm", "Irene Aldana", "Karol Rosa"] },
    ],
  },
  artes: [
    { id: "boxing", nome: "Boxing", pais: "Inglaterra 🇬🇧", icon: "🥊", desc: "A arte nobre. Golpes de soco com precisão, timing e movimento — a base do striking de pé no MMA.", tags: ["Striking", "Distância", "Jab/Cross", "Footwork"], representantes: ["Israel Adesanya", "Max Holloway", "Dustin Poirier", "Jorge Masvidal"] },
    { id: "muay-thai", nome: "Muay Thai", pais: "Tailândia 🇹🇭", icon: "🦵", desc: "A arte das 8 armas: punhos, cotovelos, joelhos e canelas.", tags: ["Cotovelos", "Joelhos", "Clinch", "Canelas"], representantes: ["Alex Pereira", "Israel Adesanya", "Max Holloway", "Anderson Silva"] },
    { id: "wrestling", nome: "Wrestling", pais: "EUA / Global 🌍", icon: "🤼", desc: "Quedas, controle e dominância. O wrestling dita onde a luta acontece.", tags: ["Quedas", "Takedowns", "Ground Control", "Cage Work"], representantes: ["Khabib Nurmagomedov", "Kamaru Usman", "Cain Velasquez", "Henry Cejudo"] },
    { id: "bjj", nome: "Brazilian Jiu-Jitsu", pais: "Brasil 🇧🇷", icon: "🥋", desc: "A arte suave que subjuga pelo solo. O BJJ transformou o MMA.", tags: ["Chokes", "Locks", "Guard", "Submissions"], representantes: ["Charles Oliveira", "Demian Maia", "Ronaldo Souza", "Roger Gracie"] },
    { id: "judo", nome: "Judo", pais: "Japão 🇯🇵", icon: "🎽", desc: "Arremessos elegantes que desequilibram o adversário com mínimo de força.", tags: ["Arremessos", "Osoto Gari", "Uchi Mata", "Ne-waza"], representantes: ["Ronda Rousey", "Fedor Emelianenko", "Dong Hyun Kim", "Shinya Aoki"] },
    { id: "karate", nome: "Karate", pais: "Japão / Okinawa 🇯🇵", icon: "🥋", desc: "Striking à distância com timing e precisão. Footwork único e controle de distância.", tags: ["Distância", "Counter", "Chutes Retos", "Timing"], representantes: ["Lyoto Machida", "Stephen Thompson", "Georges St-Pierre", "Bas Rutten"] },
    { id: "sambo", nome: "Sambo", pais: "Rússia 🇷🇺", icon: "🤼", desc: "Arte marcial soviética que combina wrestling com submissions perigosas.", tags: ["Leg Locks", "Combat Sambo", "Throws", "Ground Fighting"], representantes: ["Khabib Nurmagomedov", "Islam Makhachev", "Fedor Emelianenko", "Umar Nurmagomedov"] },
    { id: "kickboxing", nome: "Kickboxing", pais: "Japão / Holanda 🇳🇱", icon: "🥊", desc: "Soco e chute com ritmo acelerado e potência máxima.", tags: ["Low Kicks", "K-1 Style", "Dutch Style", "Combinações"], representantes: ["Israel Adesanya", "Alex Pereira", "Alistair Overeem", "Rico Verhoeven"] },
    { id: "taekwondo", nome: "Taekwondo", pais: "Coreia do Sul 🇰🇷", icon: "🦵", desc: "Chutes espetaculares e técnicas acrobáticas que produzem nocautes memoráveis.", tags: ["Spinning Kicks", "Head Kicks", "Jump Kicks", "Flexibilidade"], representantes: ["Anthony Pettis", "Yair Rodriguez", "Valentina Shevchenko", "Larissa Pacheco"] },
    { id: "capoeira", nome: "Capoeira", pais: "Brasil 🇧🇷", icon: "🎵", desc: "A dança-luta afro-brasileira. Movimentos fluidos e imprevisíveis.", tags: ["Rasteira", "Meia-Lua", "Esquivas", "Imprevisibilidade"], representantes: ["José Aldo", "Anderson Silva", "Conor McGregor", "Wanderlei Silva"] },
  ],
  campeoes_historico: {
    masculino: [
      {
        badge: "BMF", titulo: "BADDEST MOTHERF*****", champs: [
          { n: "JORGE MASVIDAL", p: "(2019-2020)", d: "Derrotou Nate Diaz no UFC 244." },
          { n: "JUSTIN GAETHJE", p: "(2023-2024)", d: "Derrotou Dustin Poirier no UFC 291." },
          { n: "MAX HOLLOWAY", p: "(2024 - atualmente)", d: "Derrotou Justin Gaethje no UFC 300.", c: true },
        ]
      },
      {
        badge: "125 LBS", titulo: "PESO-MOSCA", champs: [
          { n: "DEMETRIOUS JOHNSON", p: "(2012-2018)", d: "11 defesas — recorde histórico." },
          { n: "HENRY CEJUDO", p: "(2018-2020)", d: "Derrotou DJ no UFC 227." },
          { n: "DEIVESON FIGUEIREDO", p: "(2020-2021)", d: "Derrotou Benavidez." },
          { n: "BRANDON MORENO", p: "(2021-2022)", d: "Derrotou Deiveson no UFC 263." },
          { n: "ALEXANDRE PANTOJA", p: "(2023-2025)", d: "4 defesas." },
          { n: "JOSHUA VAN", p: "(2025 - atualmente)", d: "Derrotou Pantoja.", c: true },
        ]
      },
      {
        badge: "135 LBS", titulo: "PESO-GALO", champs: [
          { n: "DOMINICK CRUZ", p: "(2010-2014)", d: "Campeão inaugural. 3 defesas." },
          { n: "TJ DILLASHAW", p: "(2014-2016)", d: "Derrotou Renan Barão." },
          { n: "CODY GARBRANDT", p: "(2016-2017)", d: "Derrotou Cruz no UFC 207." },
          { n: "ALJAMAIN STERLING", p: "(2021-2023)", d: "3 defesas." },
          { n: "SEAN O'MALLEY", p: "(2023-2024)", d: "Derrotou Sterling." },
          { n: "PETR YAN", p: "(2025 - atualmente)", d: "Reconquistou.", c: true },
        ]
      },
      {
        badge: "145 LBS", titulo: "PESO-PENA", champs: [
          { n: "JOSÉ ALDO", p: "(2010-2015)", d: "7 defesas." },
          { n: "CONOR MCGREGOR", p: "(2015-2016)", d: "KO em 13 segundos." },
          { n: "MAX HOLLOWAY", p: "(2017-2019)", d: "3 defesas." },
          { n: "ALEXANDER VOLKANOVSKI", p: "(2019 - atualmente)", d: "6 defesas.", c: true },
        ]
      },
      {
        badge: "155 LBS", titulo: "PESO-LEVE", champs: [
          { n: "BJ PENN", p: "(2008-2010)", d: "3 defesas." },
          { n: "KHABIB NURMAGOMEDOV", p: "(2018-2020)", d: "Invicto, 3 defesas." },
          { n: "CHARLES OLIVEIRA", p: "(2021-2022)", d: "3 defesas." },
          { n: "ISLAM MAKHACHEV", p: "(2022-2025)", d: "4 defesas, moveu para 170lbs." },
          { n: "ILIA TOPURIA", p: "(2025 - atualmente)", d: "Campeão atual.", c: true },
        ]
      },
      {
        badge: "170 LBS", titulo: "PESO MEIO-MÉDIO", champs: [
          { n: "GEORGES ST-PIERRE", p: "(2006-2013)", d: "9 defesas — lenda." },
          { n: "KAMARU USMAN", p: "(2019-2022)", d: "5 defesas." },
          { n: "LEON EDWARDS", p: "(2022-2025)", d: "2 defesas." },
          { n: "ISLAM MAKHACHEV", p: "(2025 - atualmente)", d: "Bicampeão.", c: true },
        ]
      },
      {
        badge: "185 LBS", titulo: "PESO-MÉDIO", champs: [
          { n: "ANDERSON SILVA", p: "(2006-2013)", d: "10 defesas — recorde." },
          { n: "ISRAEL ADESANYA", p: "(2019-2023)", d: "5 defesas." },
          { n: "SEAN STRICKLAND", p: "(2023-2024)", d: "1 defesa." },
          { n: "DRICUS DU PLESSIS", p: "(2024-2025)", d: "1 defesa." },
          { n: "KHAMZAT CHIMAEV", p: "(2025 - atualmente)", d: "Campeão atual.", c: true },
        ]
      },
      {
        badge: "205 LBS", titulo: "PESO MEIO-PESADO", champs: [
          { n: "JON JONES", p: "(2011-2020)", d: "11 defesas — GOAT." },
          { n: "GLOVER TEIXEIRA", p: "(2022)", d: "Campeão aos 42 anos." },
          { n: "ALEX PEREIRA", p: "(2023 - atualmente)", d: "4 defesas.", c: true },
        ]
      },
      {
        badge: "265 LBS", titulo: "PESO-PESADO", champs: [
          { n: "STIPE MIOCIC", p: "(2016-2021)", d: "3 defesas." },
          { n: "FRANCIS NGANNOU", p: "(2021-2023)", d: "1 defesa. Saiu do UFC." },
          { n: "TOM ASPINALL", p: "(2024 - atualmente)", d: "Campeão atual.", c: true },
        ]
      },
    ],
    feminino: [
      {
        badge: "115 LBS", titulo: "PESO-PALHA", champs: [
          { n: "CARLA ESPARZA", p: "(2014-2015)", d: "Campeã inaugural." },
          { n: "JOANNA JEDRZEJCZYK", p: "(2015-2017)", d: "5 defesas." },
          { n: "ROSE NAMAJUNAS", p: "(2017-2019)", d: "2 defesas." },
          { n: "ZHANG WEILI", p: "(2019-2024)", d: "Múltiplos reinados." },
          { n: "MACKENZIE DERN", p: "(2025 - atualmente)", d: "Campeã atual.", c: true },
        ]
      },
      {
        badge: "125 LBS", titulo: "PESO-MOSCA", champs: [
          { n: "NICCO MONTAÑO", p: "(2017-2018)", d: "Campeã inaugural." },
          { n: "VALENTINA SHEVCHENKO", p: "(2019 - atualmente)", d: "8 defesas.", c: true },
        ]
      },
      {
        badge: "135 LBS", titulo: "PESO-GALO", champs: [
          { n: "RONDA ROUSEY", p: "(2012-2015)", d: "6 defesas." },
          { n: "AMANDA NUNES", p: "(2016-2021)", d: "5 defesas. GOAT feminina." },
          { n: "JULIANNA PEÑA", p: "(2021 - atualmente)", d: "Campeã atual.", c: true },
        ]
      },
    ],
  },
  lendas: {
    ativos: [
      { nome: "Charles Oliveira", divisao: "Peso-Leve", record: "35-10-0", pais: "🇧🇷" },
      { nome: "Dustin Poirier", divisao: "Peso-Leve", record: "30-9-0", pais: "🇺🇸" },
      { nome: "Leon Edwards", divisao: "Peso Meio-Médio", record: "22-3-0", pais: "🇬🇧" },
      { nome: "Israel Adesanya", divisao: "Peso-Médio", record: "24-4-0", pais: "🇳🇬" },
      { nome: "Max Holloway", divisao: "Peso-Pena", record: "26-7-0", pais: "🇺🇸" },
      { nome: "Conor McGregor", divisao: "Peso-Leve", record: "22-6-0", pais: "🇮🇪" },
    ],
    aposentados: [
      { nome: "Khabib Nurmagomedov", divisao: "Peso-Leve", record: "29-0-0", pais: "🇷🇺" },
      { nome: "Georges St-Pierre", divisao: "Peso Meio-Médio", record: "26-2-0", pais: "🇨🇦" },
      { nome: "Anderson Silva", divisao: "Peso-Médio", record: "34-11-0", pais: "🇧🇷" },
      { nome: "Jon Jones", divisao: "Peso-Pesado", record: "27-1-0", pais: "🇺🇸" },
      { nome: "Ronda Rousey", divisao: "Peso-Galo", record: "12-2-0", pais: "🇺🇸" },
      { nome: "Amanda Nunes", divisao: "Peso-Galo", record: "23-5-0", pais: "🇧🇷" },
    ],
  },
};
