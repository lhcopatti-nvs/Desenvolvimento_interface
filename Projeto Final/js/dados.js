/*
  =====================================================================
  dados.js — DADOS do site (separados da lógica, que fica no app.js)
  ---------------------------------------------------------------------
  "filmes" é um ARRAY (lista) de OBJETOS. Cada objeto = um filme:
    id       → identificador; também é o nome do pôster: img/<id>.jpg
    titulo   → nome do filme
    ano      → ano de lançamento
    universo → "marvel" ou "dc" (usado no filtro)
    destaque → true só no Doomsday (botão do topo usa find() para achar)
    cores    → gradiente do card quando não há pôster
    sinopse  → texto do topo do modal
    hqs      → outro array, com as HQs recomendadas:
       titulo, original, ano, autores, porque (motivo de ler)
       nivel: "essencial" (leia antes) ou "opcional" (aprofunda)
       capa da HQ: img/hqs/<id do filme>-<posição>.jpg (posição começa em 0)
  Para adicionar um filme: copiar um bloco { ... }, mudar os dados
  e colocar as imagens com o nome certo. O resto o app.js faz sozinho.
  =====================================================================
*/

const filmes = [
  {
    id: "doomsday",
    titulo: "Vingadores: Doomsday",
    ano: 2026,
    universo: "marvel",
    destaque: true,
    cores: ["#166534", "#052e16"],
    sinopse: "O Doutor Destino chega ao MCU. Vingadores, Quarteto Fantástico e X-Men no mesmo filme.",
    hqs: [
      { titulo: "Os Livros do Destino", original: "Fantastic Four: Books of Doom", ano: "2005–2006", autores: "Ed Brubaker e Pablo Raimondi", nivel: "essencial", porque: "A origem completa do Victor von Doom: Latvéria, a mãe, a rivalidade com Reed Richards e a máscara." },
      { titulo: "Guerras Secretas", original: "Marvel Super Heroes Secret Wars", ano: "1984–1985", autores: "Jim Shooter, Mike Zeck e Bob Layton", nivel: "essencial", porque: "O Beyonder leva heróis e vilões para um planeta distante e manda lutarem. O Doutor Destino rouba o poder dele e vira quase um deus. O próximo filme se chama justamente Guerras Secretas." }
    ]
  },
  {
    id: "superman",
    titulo: "Superman",
    ano: 2025,
    universo: "dc",
    cores: ["#1d4ed8", "#991b1b"],
    sinopse: "Clark Kent equilibra a herança kryptoniana com a criação humana em Smallville.",
    hqs: [
      { titulo: "Grandes Astros: Superman", original: "All-Star Superman", ano: "2005–2008", autores: "Grant Morrison e Frank Quitely", nivel: "essencial", porque: "Citada por James Gunn como grande influência. Superman otimista, gentil e cheio de ficção científica." },
      { titulo: "Superman: As Quatro Estações", original: "Superman for All Seasons", ano: "1998", autores: "Jeph Loeb e Tim Sale", nivel: "essencial", porque: "Origem contada em quatro estações do ano, de Smallville a Metrópolis. Curta e emocionante." },
      { titulo: "Superman: Ano Um", original: "Superman: Year One", ano: "2019", autores: "Frank Miller e John Romita Jr.", nivel: "opcional", porque: "Origem completa: Krypton, infância em Smallville e chegada a Metrópolis. Mesmo autor de Batman: Ano Um." }
    ]
  },
  {
    id: "supergirl",
    titulo: "Supergirl",
    ano: 2026,
    universo: "dc",
    cores: ["#1d4ed8", "#b91c1c"],
    sinopse: "Kara Zor-El, prima do Superman, atravessa o espaço numa aventura sombria ao lado de uma garota que busca vingança.",
    hqs: [
      { titulo: "Supergirl: Mulher do Amanhã", original: "Supergirl: Woman of Tomorrow", ano: "2021–2022", autores: "Tom King, Bilquis Evely e Matheus Lopes", nivel: "essencial", porque: "A base do filme: Kara cruza a galáxia com Ruthye, uma garota que quer vingar o pai. Ganhou o prêmio Eisner." },
      { titulo: "Supergirl: Poder", original: "Supergirl: Power", ano: "2005–2006", autores: "Jeph Loeb e Ian Churchill", nivel: "opcional", porque: "Kara chega à Terra e tenta achar seu lugar ao lado do Superman. Boa para entender quem ela é." }
    ]
  },
  {
    id: "batman",
    titulo: "Batman",
    ano: 2022,
    universo: "dc",
    cores: ["#7f1d1d", "#0a0a0a"],
    sinopse: "Segundo ano de Bruce Wayne como Batman, investigando uma série de crimes do Charada.",
    hqs: [
      { titulo: "Batman: Ano Um", original: "Batman: Year One", ano: "1987", autores: "Frank Miller e David Mazzucchelli", nivel: "essencial", porque: "A origem definitiva: o primeiro ano do Batman e de Jim Gordon numa Gotham corrupta." },
      { titulo: "O Longo Dia das Bruxas", original: "Batman: The Long Halloween", ano: "1996–1997", autores: "Jeph Loeb e Tim Sale", nivel: "essencial", porque: "Mistério de serial killer e a máfia de Carmine Falcone. Mesmo clima de detetive do filme." }
    ]
  },
  {
    id: "aranha",
    titulo: "Homem-Aranha: Sem Volta para Casa",
    ano: 2021,
    universo: "marvel",
    cores: ["#dc2626", "#1e3a8a"],
    sinopse: "A identidade de Peter Parker é revelada e um feitiço abre o multiverso.",
    hqs: [
      { titulo: "Amazing Fantasy #15", original: "Amazing Fantasy #15", ano: "1962", autores: "Stan Lee e Steve Ditko", nivel: "essencial", porque: "A primeira aparição e origem do Homem-Aranha: picada da aranha, tio Ben e grandes responsabilidades." },
      { titulo: "Homem-Aranha: Mais Um Dia", original: "Spider-Man: One More Day", ano: "2007", autores: "J. Michael Straczynski e Joe Quesada", nivel: "essencial", porque: "Peter faz um pacto mágico que muda o que o mundo lembra dele. Tema central do filme." },
      { titulo: "Homem-Aranha: Um Novo Dia", original: "Spider-Man: Brand New Day", ano: "2008", autores: "Dan Slott, Marc Guggenheim, Steve McNiven e outros", nivel: "opcional", porque: "Continuação de Mais Um Dia: Peter recomeça do zero depois do pacto. Parecido com o final do filme." }
    ]
  },
  {
    id: "guerra-infinita",
    titulo: "Vingadores: Guerra Infinita",
    ano: 2018,
    universo: "marvel",
    cores: ["#6b21a8", "#b45309"],
    sinopse: "Thanos busca as seis Joias do Infinito para equilibrar o universo.",
    hqs: [
      { titulo: "Desafio Infinito", original: "The Infinity Gauntlet", ano: "1991", autores: "Jim Starlin, George Pérez e Ron Lim", nivel: "essencial", porque: "A base do filme: Thanos com a Manopla completa contra todos os heróis." },
      { titulo: "A Busca de Thanos", original: "Thanos Quest", ano: "1990", autores: "Jim Starlin e Ron Lim", nivel: "opcional", porque: "Como Thanos conseguiu cada Joia. Prequela direta do Desafio Infinito." }
    ]
  },
  {
    id: "guerra-civil",
    titulo: "Capitão América: Guerra Civil",
    ano: 2016,
    universo: "marvel",
    cores: ["#1e40af", "#9a3412"],
    sinopse: "Um acordo de registro de heróis divide os Vingadores entre Capitão e Homem de Ferro.",
    hqs: [
      { titulo: "Guerra Civil", original: "Civil War", ano: "2006–2007", autores: "Mark Millar e Steve McNiven", nivel: "essencial", porque: "O conflito original: Lei de Registro e heróis lutando entre si." },
      { titulo: "Capitão América: O Soldado Invernal", original: "Captain America: Winter Soldier", ano: "2005", autores: "Ed Brubaker e Steve Epting", nivel: "essencial", porque: "Explica quem é Bucky e por que o Capitão arrisca tudo por ele." }
    ]
  },
  {
    id: "xmen",
    titulo: "X-Men: Dias de um Futuro Esquecido",
    ano: 2014,
    universo: "marvel",
    cores: ["#1e3a8a", "#b45309"],
    sinopse: "Wolverine volta para 1973 para mudar o passado e impedir um futuro em que Sentinelas caçam os mutantes.",
    hqs: [
      { titulo: "X-Men: Dias de um Futuro Esquecido", original: "Uncanny X-Men #141–142", ano: "1981", autores: "Chris Claremont e John Byrne", nivel: "essencial", porque: "A história original: num futuro com mutantes mortos ou presos, Kitty Pryde volta no tempo para impedir um assassinato. O filme adapta isso com Wolverine no lugar dela." },
      { titulo: "X-Men '97", original: "X-Men '97: Great X-Pectations", ano: "2024", autores: "Steve Foxe e Salvador Espín", nivel: "opcional", porque: "HQ da animação X-Men '97 com o time clássico: Wolverine, Ciclope, Tempestade, Vampira e Gambit. Leve e ótima para conhecer os personagens." }
    ]
  },
  {
    id: "pantera",
    titulo: "Pantera Negra",
    ano: 2018,
    universo: "marvel",
    cores: ["#4c1d95", "#0a0a0a"],
    sinopse: "T'Challa assume o trono de Wakanda e é desafiado por Killmonger.",
    hqs: [
      { titulo: "Quem é o Pantera Negra?", original: "Black Panther: Who Is the Black Panther?", ano: "2005", autores: "Reginald Hudlin e John Romita Jr.", nivel: "essencial", porque: "Origem de T'Challa e de Wakanda como nação avançada e isolada." },
      { titulo: "Uma Nação Sob Nossos Pés", original: "Black Panther: A Nation Under Our Feet", ano: "2016", autores: "Ta-Nehisi Coates e Brian Stelfreeze", nivel: "opcional", porque: "T'Challa como rei enfrentando revolta interna. Política e liderança." }
    ]
  },
  {
    id: "coringa",
    titulo: "Coringa",
    ano: 2019,
    universo: "dc",
    cores: ["#581c87", "#15803d"],
    sinopse: "Arthur Fleck, comediante fracassado em Gotham, se transforma no Coringa.",
    hqs: [
      { titulo: "A Piada Mortal", original: "Batman: The Killing Joke", ano: "1988", autores: "Alan Moore e Brian Bolland", nivel: "essencial", porque: "Possível origem do Coringa: um comediante e 'um dia ruim'. O filme é independente, mas bebe muito daqui." }
    ]
  },
  {
    id: "mulher-maravilha",
    titulo: "Mulher-Maravilha",
    ano: 2017,
    universo: "dc",
    cores: ["#b91c1c", "#a16207"],
    sinopse: "Diana deixa Themyscira e entra na Primeira Guerra Mundial.",
    hqs: [
      { titulo: "Mulher-Maravilha: Ano Um", original: "Wonder Woman: Year One", ano: "2016–2017", autores: "Greg Rucka e Nicola Scott", nivel: "essencial", porque: "Origem moderna: Steve Trevor chega à ilha e Diana vai ao mundo dos homens. Muito parecido com o filme." }
    ]
  },
  {
    id: "liga",
    titulo: "Liga da Justiça",
    ano: 2017,
    universo: "dc",
    cores: ["#1f2937", "#0369a1"],
    sinopse: "Batman reúne heróis para enfrentar o Lobo da Estepe, enviado do planeta Apokolips.",
    hqs: [
      { titulo: "Liga da Justiça: Origem", original: "Justice League: Origin", ano: "2011–2012", autores: "Geoff Johns e Jim Lee", nivel: "essencial", porque: "Os heróis se conhecem e se unem contra uma invasão de Darkseid. Mesma premissa do filme." },
      { titulo: "A Morte e o Retorno do Superman", original: "The Death and Return of Superman", ano: "1992–1993", autores: "Dan Jurgens e outros", nivel: "essencial", porque: "Contexto da ausência e do retorno do Superman." }
    ]
  }
];
