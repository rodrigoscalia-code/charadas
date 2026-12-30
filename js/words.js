const list = text => text.trim().split(/\s*,\s*/);
const lines = text => text.trim().split('\n'); // para frases que têm vírgula

export const categories = [
  { id: 'animais', name: 'Animais', icon: 'paw-print', words: list(`
Canguru, Elefante, Girafa, Pinguim, Tartaruga, Macaco, Jacaré, Borboleta, Tubarão, Coruja,
Cavalo, Polvo, Leão, Papagaio, Cachorro, Gato, Bicho-preguiça, Golfinho, Formiga, Galinha,
Cobra, Urso-polar, Coelho, Sapo, Tigre, Zebra, Hipopótamo, Rinoceronte, Camelo, Lobo,
Raposa, Onça-pintada, Capivara, Tamanduá, Tatu, Anta, Arara, Tucano, Beija-flor, Pavão,
Avestruz, Flamingo, Águia, Urubu, Pombo, Pato, Cisne, Peru, Galo, Vaca,
Boi, Porco, Ovelha, Cabra, Burro, Rato, Hamster, Porquinho-da-índia, Esquilo, Castor,
Porco-espinho, Gambá, Morcego, Baleia, Foca, Morsa, Lontra, Orca, Cavalo-marinho, Estrela-do-mar,
Água-viva, Caranguejo, Camarão, Lagosta, Lula, Ostra, Arraia, Piranha, Baiacu, Peixe-palhaço,
Abelha, Vespa, Mosca, Pernilongo, Barata, Aranha, Escorpião, Joaninha, Grilo, Gafanhoto,
Libélula, Vaga-lume, Louva-a-deus, Besouro, Lagarta, Minhoca, Caracol, Lagartixa, Camaleão, Iguana,
Gorila, Chimpanzé, Orangotango, Coala, Panda, Ornitorrinco, Suricato, Hiena, Guepardo, Pantera,
Lhama, Alpaca, Búfalo, Alce, Rena, Javali, Guaxinim, Quati, Mico-leão-dourado, Centopeia,
Leopardo, Lince, Puma, Jaguatirica, Lobo-guará, Coiote, Cachorro-do-mato, Doninha,
Furão, Texugo, Marmota, Chinchila, Preá, Cutia, Paca, Ariranha,
Peixe-boi, Leão-marinho, Boto-cor-de-rosa, Narval, Peixe-espada, Atum, Sardinha, Dourado,
Pirarucu, Enguia, Peixe-elétrico, Bagre, Truta, Carpa, Siri, Mexilhão,
Ouriço-do-mar, Sanguessuga, Lesma, Mariposa, Cigarra, Cupim, Percevejo, Pulga,
Carrapato, Piolho, Cascavel, Jiboia, Sucuri, Naja, Jararaca, Perereca,
Salamandra, Jabuti, Cágado, Dragão-de-komodo, Falcão, Gavião, Carcará, Condor,
Pelicano, Gaivota, Garça, Tuiuiú, Quero-quero, João-de-barro, Bem-te-vi, Sabiá,
Canário, Calopsita, Periquito, Andorinha, Pardal, Corvo, Pica-pau, Ema,
Seriema, Codorna, Faisão, Ganso, Marreco, Carneiro, Bode, Mula,
Pônei, Jumento, Bisão, Iaque, Gnu, Antílope, Gazela, Veado,
Dromedário, Lêmure, Babuíno, Mandril, Bugio, Panda-vermelho, Demônio-da-tasmânia, Equidna,
Mangusto, Poodle, Vira-lata, Pastor-alemão`) },

  { id: 'filmes-e-series', name: 'Filmes e Séries', icon: 'film-slate', words: list(`
Titanic, Avatar, O Rei Leão, Frozen, Toy Story, Procurando Nemo, Shrek, Os Incríveis, Up: Altas Aventuras, Divertida Mente,
Moana, Encanto, Viva: A Vida é uma Festa, Ratatouille, Wall-E, Monstros S.A., Carros, A Bela e a Fera, A Pequena Sereia, Aladdin,
Branca de Neve, Cinderela, A Bela Adormecida, Rapunzel, Mulan, Pocahontas, Peter Pan, Pinóquio, Dumbo, Bambi,
Os 101 Dálmatas, Alice no País das Maravilhas, Mogli, Lilo e Stitch, Zootopia, Meu Malvado Favorito, Minions, Madagascar, Kung Fu Panda, Como Treinar o Seu Dragão,
A Era do Gelo, Rio, Star Wars, Indiana Jones, Jurassic Park, De Volta para o Futuro, E.T., Tubarão, King Kong, Godzilla,
Matrix, Homem-Aranha, Batman, Superman, Mulher-Maravilha, Vingadores, Homem de Ferro, Pantera Negra, Capitão América, Thor,
Hulk, Deadpool, Guardiões da Galáxia, X-Men, Coringa, Piratas do Caribe, Missão Impossível, Velozes e Furiosos, 007, Top Gun,
Rocky, Karatê Kid, Forrest Gump, O Poderoso Chefão, Gladiador, Interestelar, A Origem, Náufrago, O Exterminador do Futuro, Robocop,
Os Caça-Fantasmas, MIB: Homens de Preto, Esqueceram de Mim, Uma Babá Quase Perfeita, O Máskara, Jumanji, Uma Noite no Museu, A Fantástica Fábrica de Chocolate, Matilda, Edward Mãos de Tesoura,
O Mágico de Oz, Mary Poppins, A Noviça Rebelde, Grease, Dirty Dancing, Ghost, Uma Linda Mulher, O Diabo Veste Prada, Barbie, La La Land,
Jogos Vorazes, Crepúsculo, As Crônicas de Nárnia, Wicked, O Auto da Compadecida, Central do Brasil, Minha Mãe é uma Peça, Lisbela e o Prisioneiro, Friends, Stranger Things,
Os Simpsons, Chaves, Chapolin, A Grande Família, Sítio do Picapau Amarelo, Castelo Rá-Tim-Bum, Bob Esponja, Scooby-Doo, Wandinha, La Casa de Papel,
O Senhor dos Anéis, Harry Potter, O Hobbit, Duna, Oppenheimer, Parasita, Tropa de Elite, Cidade de Deus,
Ainda Estou Aqui, Dois Filhos de Francisco, Se Eu Fosse Você, De Pernas pro Ar, Os Farofeiros, Turma da Mônica: Laços, Nosso Lar, Chico Xavier,
Olga, Bacurau, O Palhaço, Os Trapalhões, Aquaman, Doutor Estranho, Homem-Formiga, Viúva Negra,
Venom, Logan, Quarteto Fantástico, Mad Max, Blade Runner, Alien, Predador, Independence Day,
Armageddon, Gravidade, Perdido em Marte, Planeta dos Macacos, Transformers, Sonic, Super Mario Bros., Pokémon: Detetive Pikachu,
As Aventuras de Paddington, Stuart Little, Babe: O Porquinho Atrapalhado, Beethoven, Marley e Eu, Sempre ao Seu Lado, Free Willy, Lassie,
A Família Addams, Gasparzinho, Hotel Transilvânia, Monstros vs. Alienígenas, O Poderoso Chefinho, Trolls, Sing, Pets: A Vida Secreta dos Bichos,
A Fuga das Galinhas, Coraline, A Noiva Cadáver, O Estranho Mundo de Jack, Os Fantasmas se Divertem, Gremlins, Os Goonies, Conta Comigo,
Curtindo a Vida Adoidado, Clube dos Cinco, Escola de Rock, As Branquelas, Gente Grande, Click, O Show de Truman, Todo Poderoso,
O Mentiroso, Ace Ventura, Debi e Loide, Se Beber Não Case, Meninas Malvadas, As Patricinhas de Beverly Hills, Legalmente Loira, De Repente 30,
Como se Fosse a Primeira Vez, Diário de uma Paixão, Um Lugar Chamado Notting Hill, A Culpa é das Estrelas, Casablanca, E o Vento Levou, Cantando na Chuva, Psicose,
Os Dez Mandamentos, Ben-Hur, A Lista de Schindler, O Resgate do Soldado Ryan, Coração Valente, Tróia, O Último Samurai, O Pianista,
A Vida é Bela, Cisne Negro, Bohemian Rhapsody, O Rei do Show, Mamma Mia!, Moulin Rouge, Game of Thrones, Breaking Bad,
The Walking Dead, Grey's Anatomy, House, Lost, Round 6, The Crown, Bridgerton, Black Mirror,
The Office, Um Maluco no Pedaço, Todo Mundo Odeia o Chris, Eu a Patroa e as Crianças, Três é Demais, Alf: o ETeimoso, MacGyver, Baywatch,
Os Flintstones, Os Jetsons, Tom e Jerry, Pica-Pau, Turma da Mônica, Peppa Pig, Galinha Pintadinha, Patrulha Canina,
Dragon Ball, Os Cavaleiros do Zodíaco, Naruto, Sai de Baixo, Escolinha do Professor Raimundo, Tapas e Beijos, Os Normais, Big Brother Brasil`) },

  { id: 'disney', name: 'Disney', icon: 'castle-turret', words: list(`
Mickey Mouse, Minnie Mouse, Pato Donald, Margarida, Pateta, Pluto,
Tio Patinhas, Huguinho Zezinho e Luisinho, Tico e Teco, Clarabela, Horácio, João Bafo de Onça,
Zé Carioca, Panchito, Professor Pardal, Lampadinha, Irmãos Metralha, Maga Patalójika,
Peninha, Gastão, Vovó Donalda, Oswald o Coelho Sortudo, Max | Pateta: O Filme, Branca de Neve,
Rainha Má | Branca de Neve, Espelho Mágico | Branca de Neve, Os Sete Anões, Dunga | Branca de Neve, Zangado | Branca de Neve, Soneca | Branca de Neve,
Mestre | Branca de Neve, Atchim | Branca de Neve, Dengoso | Branca de Neve, Feliz | Branca de Neve, Maçã envenenada | Branca de Neve, Cinderela,
Fada Madrinha | Cinderela, Gus | Cinderela, Jaq | Cinderela, Lady Tremaine | Cinderela, Anastácia e Drizela | Cinderela, Lúcifer | Cinderela,
Sapatinho de cristal | Cinderela, Carruagem de abóbora | Cinderela, Aurora | A Bela Adormecida, Malévola | A Bela Adormecida, Príncipe Phillip | A Bela Adormecida, Flora Fauna e Primavera | A Bela Adormecida,
Roca de fiar | A Bela Adormecida, Ariel | A Pequena Sereia, Linguado | A Pequena Sereia, Sebastião | A Pequena Sereia, Úrsula | A Pequena Sereia, Rei Tritão | A Pequena Sereia,
Príncipe Eric | A Pequena Sereia, Sabidão | A Pequena Sereia, Bela | A Bela e a Fera, Fera | A Bela e a Fera, Gaston | A Bela e a Fera, Lumière | A Bela e a Fera,
Horloge | A Bela e a Fera, Madame Samovar | A Bela e a Fera, Zip | A Bela e a Fera, LeFou | A Bela e a Fera, Rosa encantada | A Bela e a Fera, Aladdin,
Jasmine | Aladdin, Gênio | Aladdin, Abu | Aladdin, Jafar | Aladdin, Iago | Aladdin, Rajah | Aladdin,
Sultão | Aladdin, Tapete Mágico | Aladdin, Lâmpada mágica | Aladdin, Simba | O Rei Leão, Mufasa | O Rei Leão, Scar | O Rei Leão,
Nala | O Rei Leão, Timão | O Rei Leão, Pumba | O Rei Leão, Rafiki | O Rei Leão, Zazu | O Rei Leão, Sarabi | O Rei Leão,
Shenzi Banzai e Ed | O Rei Leão, Hakuna Matata | O Rei Leão, Pedra do Rei | O Rei Leão, Pocahontas, John Smith | Pocahontas, Meeko | Pocahontas,
Vovó Willow | Pocahontas, Mulan, Mushu | Mulan, Li Shang | Mulan, Grilo da sorte | Mulan, Shan Yu | Mulan,
Tiana | A Princesa e o Sapo, Príncipe Naveen | A Princesa e o Sapo, Louis | A Princesa e o Sapo, Ray | A Princesa e o Sapo, Dr. Facilier | A Princesa e o Sapo, Mama Odie | A Princesa e o Sapo,
Rapunzel | Enrolados, Flynn Rider | Enrolados, Pascal | Enrolados, Maximus | Enrolados, Mamãe Gothel | Enrolados, Lanternas flutuantes | Enrolados,
Frigideira | Enrolados, Merida | Valente, Elsa | Frozen, Anna | Frozen, Olaf | Frozen, Kristoff | Frozen,
Sven | Frozen, Hans | Frozen, Marshmallow | Frozen, Arendelle | Frozen, Livre Estou | Frozen, Bruni | Frozen 2,
Moana, Maui | Moana, Hei Hei | Moana, Pua | Moana, Vovó Tala | Moana, Te Fiti | Moana,
Tamatoa | Moana, Anzol mágico | Moana, Mirabel | Encanto, Bruno | Encanto, Luisa | Encanto, Isabela | Encanto,
Abuela Alma | Encanto, Pepa | Encanto, Dolores | Encanto, Camilo | Encanto, Antonio | Encanto, Não Falamos do Bruno | Encanto,
Raya | Raya e o Último Dragão, Sisu | Raya e o Último Dragão, Asha | Wish, Peter Pan, Sininho | Peter Pan, Wendy | Peter Pan,
Capitão Gancho | Peter Pan, Sr. Smee | Peter Pan, Crocodilo Tique-Taque | Peter Pan, Meninos Perdidos | Peter Pan, Terra do Nunca | Peter Pan, Pinóquio,
Grilo Falante | Pinóquio, Gepeto | Pinóquio, Fada Azul | Pinóquio, Baleia Monstro | Pinóquio, João Honesto | Pinóquio, Alice | Alice no País das Maravilhas,
Chapeleiro Maluco | Alice no País das Maravilhas, Coelho Branco | Alice no País das Maravilhas, Rainha de Copas | Alice no País das Maravilhas, Gato de Cheshire | Alice no País das Maravilhas, Lagarta Azul | Alice no País das Maravilhas, Tweedledee e Tweedledum | Alice no País das Maravilhas,
Dumbo, Timóteo | Dumbo, Bambi, Tambor | Bambi, Flor | Bambi, Dama | A Dama e o Vagabundo,
Vagabundo | A Dama e o Vagabundo, Beijo com espaguete | A Dama e o Vagabundo, Pongo | 101 Dálmatas, Perdita | 101 Dálmatas, Cruella de Vil | 101 Dálmatas, Mogli | Mogli: O Menino Lobo,
Balu | Mogli: O Menino Lobo, Baguera | Mogli: O Menino Lobo, Shere Khan | Mogli: O Menino Lobo, Kaa | Mogli: O Menino Lobo, Rei Louie | Mogli: O Menino Lobo, Ursinho Pooh,
Leitão | Ursinho Pooh, Tigrão | Ursinho Pooh, Ió | Ursinho Pooh, Abel | Ursinho Pooh, Guru e Can | Ursinho Pooh, Corujão | Ursinho Pooh,
Christopher Robin | Ursinho Pooh, Bosque dos Cem Acres | Ursinho Pooh, Duquesa | Aristogatas, Marie | Aristogatas, Bernardo e Bianca, Robin Hood,
João Pequeno | Robin Hood, Dodó | O Cão e a Raposa, Toby | O Cão e a Raposa, Merlin | A Espada Era a Lei, Madame Min | A Espada Era a Lei, Hércules,
Mégara | Hércules, Hades | Hércules, Pégaso | Hércules, Filoctetes | Hércules, Tarzan, Jane | Tarzan,
Terk | Tarzan, Tantor | Tarzan, Quasímodo | O Corcunda de Notre Dame, Esmeralda | O Corcunda de Notre Dame, Frollo | O Corcunda de Notre Dame, Lilo | Lilo e Stitch,
Stitch | Lilo e Stitch, Nani | Lilo e Stitch, Jumba | Lilo e Stitch, Pleakley | Lilo e Stitch, Ohana | Lilo e Stitch, Kuzco | A Nova Onda do Imperador,
Yzma | A Nova Onda do Imperador, Kronk | A Nova Onda do Imperador, Pacha | A Nova Onda do Imperador, Koda | Irmão Urso, Jim Hawkins | Planeta do Tesouro, Atlantis,
Bolt | Bolt: Supercão, Ralph | Detona Ralph, Vanellope | Detona Ralph, Baymax | Operação Big Hero, Hiro | Operação Big Hero, Judy Hopps | Zootopia,
Nick Wilde | Zootopia, Flash a preguiça | Zootopia, Dinossauro, O Galinho Chicken Little, Woody | Toy Story, Buzz Lightyear | Toy Story,
Jessie | Toy Story, Bala no Alvo | Toy Story, Rex | Toy Story, Sr. Cabeça de Batata | Toy Story, Slinky | Toy Story, Porquinho | Toy Story,
Alienígenas verdes | Toy Story, Betty | Toy Story, Garfinho | Toy Story 4, Lotso | Toy Story 3, Andy | Toy Story, Ao infinito e além | Toy Story,
Nemo | Procurando Nemo, Dory | Procurando Nemo, Marlin | Procurando Nemo, Crush | Procurando Nemo, Bruce | Procurando Nemo, Hank | Procurando Dory,
Mike Wazowski | Monstros S.A., Sulley | Monstros S.A., Boo | Monstros S.A., Randall | Monstros S.A., Roz | Monstros S.A., Relâmpago McQueen | Carros,
Mate | Carros, Sally | Carros, Doc Hudson | Carros, Sr. Incrível | Os Incríveis, Mulher-Elástica | Os Incríveis, Violeta | Os Incríveis,
Flecha | Os Incríveis, Zezé | Os Incríveis, Gelado | Os Incríveis, Edna Moda | Os Incríveis, Síndrome | Os Incríveis, Remy | Ratatouille,
Linguini | Ratatouille, Anton Ego | Ratatouille, Wall-E, Eva | Wall-E, Carl Fredricksen | Up, Russell | Up,
Dug | Up, Kevin | Up, Casa com balões | Up, Alegria | Divertida Mente, Tristeza | Divertida Mente, Raiva | Divertida Mente,
Medo | Divertida Mente, Nojinho | Divertida Mente, Ansiedade | Divertida Mente 2, Vergonha | Divertida Mente 2, Tédio | Divertida Mente 2, Inveja | Divertida Mente 2,
Bing Bong | Divertida Mente, Riley | Divertida Mente, Miguel | Viva: A Vida é uma Festa, Héctor | Viva: A Vida é uma Festa, Mamãe Coco | Viva: A Vida é uma Festa, Dante | Viva: A Vida é uma Festa,
Joe Gardner | Soul, Luca, Alberto | Luca, Mei Lee | Red: Crescer é uma Fera, Faísca e Gota | Elementos, Flik | Vida de Inseto,
Francis a joaninha | Vida de Inseto, Arlo | O Bom Dinossauro, Elio, Mary Poppins, Jack Sparrow | Piratas do Caribe, Davy Jones | Piratas do Caribe,
Pérola Negra | Piratas do Caribe, Giselle | Encantada, Herbie | Se Meu Fusca Falasse, As Irmãs Sanderson | Abracadabra, High School Musical, Hannah Montana,
Camp Rock, Descendentes, Phineas e Ferb, Perry o Ornitorrinco | Phineas e Ferb, Dr. Doofenshmirtz | Phineas e Ferb, Kim Possible,
DuckTales, A Casa do Mickey Mouse, Fantasia, O Aprendiz de Feiticeiro | Fantasia, Walt Disney, Castelo da Cinderela | Parques da Disney,
Magic Kingdom | Parques da Disney, Epcot | Parques da Disney, Animal Kingdom | Parques da Disney, Hollywood Studios | Parques da Disney, Disneyland Paris | Parques da Disney, Space Mountain | Parques da Disney,
Montanha-russa dos Sete Anões | Parques da Disney, Xícaras malucas | Parques da Disney, Mansão Mal-Assombrada | Parques da Disney, It's a Small World | Parques da Disney, Orelhas do Mickey, Fogos do castelo,
Parada da Disney, Príncipe Encantado, Princesa, Vilões da Disney`) },

  { id: 'super-herois', name: 'Super-heróis', icon: 'shield-star', words: list(`
Superman, Batman, Mulher-Maravilha, Homem-Aranha, Homem de Ferro, Capitão América,
Thor, Hulk, Viúva Negra, Gavião Arqueiro, Pantera Negra, Doutor Estranho,
Homem-Formiga, Vespa, Capitã Marvel, Feiticeira Escarlate, Visão, Falcão,
Soldado Invernal, Máquina de Combate, Nick Fury, Agente Coulson, Senhor das Estrelas, Gamora,
Drax, Rocket Raccoon, Groot, Mantis, Nebulosa, Wolverine,
Professor Xavier, Ciclope, Jean Grey, Tempestade, Fera, Vampira,
Gambit, Noturno, Colossus, Homem de Gelo, Kitty Pryde, Jubileu,
Mística, Magneto, Deadpool, Cable, Senhor Fantástico, Mulher Invisível,
Tocha Humana, O Coisa, Surfista Prateado, Demolidor, Justiceiro, Luke Cage,
Jessica Jones, Punho de Ferro, Elektra, Cavaleiro da Lua, Ms. Marvel, Mulher-Hulk,
Shang-Chi, Wong, Namor, Motoqueiro Fantasma, Blade, Venom,
Miles Morales, Gwen-Aranha, Homem-Aranha 2099, Porco-Aranha, Tia May, Mary Jane,
J. Jonah Jameson, Pepper Potts, Tony Stark, Peter Parker, Bruce Banner, Steve Rogers,
Jarvis, Loki, Thanos, Ultron, Hela, Caveira Vermelha,
Duende Verde, Doutor Octopus, Homem-Areia, Lagarto, Electro, Mysterio,
Abutre, Rei do Crime, Carnificina, Doutor Destino, Galactus, Killmonger,
Apocalipse, Dentes-de-Sabre, Aquaman, Flash, Lanterna Verde, Ciborgue,
Shazam, Robin, Asa Noturna, Batgirl, Batwoman, Supergirl,
Superboy, Krypto o Supercão, Arqueiro Verde, Canário Negro, Caçador de Marte, Mulher-Gavião,
Gavião Negro, Nuclear, Zatanna, Constantine, Ravena, Estelar,
Mutano, Terra, Besouro Azul, Pacificador, Rorschach, Monstro do Pântano,
Alfred, Comissário Gordon, Lois Lane, Clark Kent, Bruce Wayne, Diana Prince,
Jimmy Olsen, Coringa, Arlequina, Pinguim, Charada, Mulher-Gato,
Duas-Caras, Hera Venenosa, Bane, Espantalho, Mr. Freeze, Chapeleiro Louco,
Ra's al Ghul, Lex Luthor, General Zod, Darkseid, Brainiac, Bizarro, Mulher-Leopardo, Arraia Negra, Sinestro, Flash Reverso, Capitão Frio,
Gorila Grodd, Adão Negro, Batmóvel, Batcaverna, Bat-sinal, Cinto de utilidades,
Kryptonita, Laço da Verdade, Avião invisível, Anel do Lanterna Verde, Tridente de Aquaman, Escudo do Capitão América,
Martelo do Thor, Manopla do Infinito, Joias do Infinito, Teia do Homem-Aranha, Sentido aranha, Garras de adamantium,
Armadura do Homem de Ferro, Cubo Cósmico, Quinjet, Capa do Superman, Identidade secreta, Asgard,
Wakanda, Krypton, Gotham City, Metrópolis, Themyscira, Atlântida,
Asilo Arkham, Torre dos Vingadores, Clarim Diário, Planeta Diário, Mansão X, S.H.I.E.L.D.,
Hydra, Vingadores, Liga da Justiça, X-Men, Quarteto Fantástico, Guardiões da Galáxia,
Jovens Titãs, Esquadrão Suicida, Watchmen, Stan Lee, Hellboy, Spawn,
Juiz Dredd, Capitão Pátria, Invencível, Omni-Man, Kick-Ass,
Megamente, Capitão Planeta, Capitão Cueca, As Meninas Superpoderosas, Ben 10, Power Rangers,
Tartarugas Ninja, He-Man, She-Ra, ThunderCats, Goku, Saitama,
All Might, Sailor Moon, Ultraman, Jaspion, Changeman, National Kid,
Chapolin Colorado, Zorro, O Máskara, Popeye, Os Incríveis, Ladybug,
Cat Noir, PJ Masks, Super Pateta, Super Mouse, Capitão Caverna`) },

  { id: 'comidas', name: 'Comidas', icon: 'pizza', words: list(`
Pizza, Hambúrguer, Feijoada, Brigadeiro, Pão de queijo, Coxinha, Pastel, Lasanha, Macarrão, Arroz,
Feijão, Churrasco, Batata frita, Purê de batata, Estrogonofe, Moqueca, Acarajé, Vatapá, Tapioca, Cuscuz,
Farofa, Vinagrete, Polenta, Nhoque, Risoto, Sushi, Temaki, Yakisoba, Taco, Burrito,
Cachorro-quente, Misto-quente, Sanduíche, Esfirra, Quibe, Empada, Empadão, Torta de frango, Escondidinho, Bobó de camarão,
Baião de dois, Tutu de feijão, Virado à paulista, Canja, Sopa, Caldo verde, Pamonha, Curau, Canjica, Milho cozido,
Pipoca, Amendoim, Paçoca, Pé de moleque, Cocada, Quindim, Beijinho, Cajuzinho, Pudim, Mousse de maracujá,
Bolo de cenoura, Bolo de rolo, Pão de mel, Bolo de chocolate, Romeu e Julieta, Goiabada, Doce de leite, Churros, Sonho, Bomba de chocolate,
Sorvete, Picolé, Açaí, Gelatina, Chocolate, Panqueca, Waffle, Crepe, Croissant, Pão francês,
Biscoito de polvilho, Rosquinha, Torrada, Granola, Iogurte, Queijo, Requeijão, Presunto, Salame, Linguiça,
Salsicha, Bacon, Bife, Picanha, Costela, Frango assado, Bacalhau, Salmão, Camarão, Peixe frito,
Ovo frito, Omelete, Salada, Alface, Tomate, Cenoura, Brócolis, Mandioca, Banana, Abacaxi,
Melancia, Manga, Morango, Uva, Jabuticaba, Caju, Abacate, Coco, Rabanada, Panetone,
Arroz carreteiro, Galinhada, Frango com quiabo, Tacacá, Maniçoba, Pato no tucupi, Caruru, Bolinho de chuva,
Bolinho de bacalhau, Croquete, Enroladinho de salsicha, Rissole, Bauru, X-tudo, Pão com mortadela, Pão na chapa,
Queijo coalho, Carne de sol, Carne seca, Buchada, Sarapatel, Dobradinha, Rabada, Feijão tropeiro,
Couve refogada, Torresmo, Barreado, Arroz de pequi, Sagu, Cuca, Chimarrão, Caldo de cana,
Guaraná, Café, Leite com chocolate, Vitamina de abacate, Suco de laranja, Limonada, Água de coco, Quentão,
Arroz-doce, Manjar de coco, Pavê, Torta de limão, Torta holandesa, Cheesecake, Brownie, Cookie,
Petit gâteau, Tiramisù, Macaron, Palha italiana, Bala de coco, Maria-mole, Suspiro, Algodão-doce,
Maçã do amor, Pirulito, Chiclete, Bala de goma, Rapadura, Mel, Geleia, Manteiga,
Creme de avelã, Bolo de fubá, Bolo de aniversário, Bem-casado, Fondue, Paella, Ceviche, Guacamole,
Nachos, Falafel, Homus, Kebab, Rolinho primavera, Lámen, Guioza, Strudel,
Ratatouille, Canelone, Ravióli, Capeletti, Espaguete à bolonhesa, Macarrão à carbonara, Batata recheada, Batata-doce,
Inhame, Abóbora, Berinjela, Abobrinha, Pepino, Beterraba, Repolho, Espinafre,
Rúcula, Agrião, Quiabo, Jiló, Chuchu, Pimentão, Cebola, Alho,
Azeitona, Palmito, Ervilha, Lentilha, Grão-de-bico, Laranja, Limão, Maçã,
Pera, Goiaba, Mamão, Maracujá, Kiwi, Cereja, Ameixa, Pêssego,
Figo, Caqui, Acerola, Pitanga, Graviola, Cupuaçu, Jaca, Lichia,
Castanha-do-pará, Noz, Pimenta, Canela`) },

  { id: 'profissoes', name: 'Profissões', icon: 'briefcase', words: list(`
Médico, Professor, Bombeiro, Policial, Dentista, Enfermeiro, Veterinário, Advogado, Juiz, Engenheiro,
Arquiteto, Pedreiro, Pintor, Eletricista, Encanador, Marceneiro, Mecânico, Motorista, Taxista, Caminhoneiro,
Piloto de avião, Comissário de bordo, Maquinista, Marinheiro, Astronauta, Cientista, Astrônomo, Químico, Biólogo, Farmacêutico,
Psicólogo, Fisioterapeuta, Nutricionista, Cirurgião, Pediatra, Oftalmologista, Cozinheiro, Confeiteiro, Padeiro, Garçom,
Barista, Açougueiro, Feirante, Vendedor, Caixa de supermercado, Gerente, Contador, Economista, Bancário, Secretário,
Recepcionista, Porteiro, Faxineiro, Zelador, Jardineiro, Agricultor, Pescador, Vaqueiro, Apicultor, Florista,
Cabeleireiro, Barbeiro, Manicure, Maquiador, Tatuador, Costureira, Estilista, Modelo, Sapateiro, Joalheiro,
Relojoeiro, Chaveiro, Borracheiro, Frentista, Carteiro, Entregador, Motoboy, Gari, Vigilante, Detetive,
Perito criminal, Salva-vidas, Paramédico, Soldado, Ator, Cantor, Músico, Maestro, Bailarino, Palhaço,
Mágico, Malabarista, Dublador, Cineasta, Fotógrafo, Jornalista, Radialista, Escritor, Poeta, Tradutor,
Bibliotecário, Historiador, Arqueólogo, Geógrafo, Meteorologista, Programador, Designer, Youtuber, Jogador de futebol, Árbitro,
Personal trainer, Nadador, Boxeador, Piloto de corrida, Guia turístico, Corretor de imóveis, Leiloeiro, Babá, Político, Diplomata,
Dermatologista, Cardiologista, Ortopedista, Anestesista, Obstetra, Psiquiatra, Fonoaudiólogo, Cuidador de idosos,
Biomédico, Radiologista, Delegado, Promotor, Carcereiro, Segurança, Agente de trânsito, Fiscal,
Despachante, Cartorário, Auditor, Corretor de seguros, Investidor, Publicitário, Relações públicas, Influenciador digital,
Streamer, Editor de vídeo, Roteirista, Figurinista, Cenógrafo, Iluminador, DJ, Locutor,
Apresentador de TV, Repórter, Paparazzo, Humorista, Ventríloquo, Trapezista, Domador, Dublê,
Coreógrafo, Escultor, Desenhista, Cartunista, Restaurador, Curador de museu, Artesão, Ceramista,
Vidraceiro, Serralheiro, Soldador, Ferreiro, Marmorista, Gesseiro, Azulejista, Operador de guindaste,
Topógrafo, Geólogo, Mineiro, Petroleiro, Oceanógrafo, Ecologista, Guarda florestal, Zootecnista,
Adestrador, Tosador, Passeador de cães, Lenhador, Seringueiro, Boia-fria, Tratorista, Avicultor,
Vinicultor, Sommelier, Cervejeiro, Churrasqueiro, Sorveteiro, Pizzaiolo, Sushiman, Pipoqueiro,
Camelô, Leitor de medidor, Ascensorista, Mordomo, Governanta, Copeira, Camareira, Lavador de carros,
Manobrista, Cobrador de ônibus, Motorista de aplicativo, Mototaxista, Controlador de voo, Mergulhador, Alpinista, Lutador,
Tenista, Ginasta, Surfista, Treinador, Gandula, Jóquei, Narrador esportivo, Cerimonialista,
Padre, Pastor, Freira, Coveiro, Detetive particular, Espião, Hacker, Inventor,
Matemático, Físico, Filósofo, Sociólogo, Antropólogo, Diretor de escola, Merendeira, Estagiário,
Síndico, Prefeito, Vereador, Presidente, Embaixador`) },

  { id: 'famosos', name: 'Famosos', icon: 'star', words: list(`
Pelé, Neymar, Ayrton Senna, Xuxa, Silvio Santos, Anitta, Ivete Sangalo, Roberto Carlos, Faustão, Hebe Camargo,
Gugu Liberato, Luciano Huck, Angélica, Ana Maria Braga, Fátima Bernardes, William Bonner, Ratinho, Tatá Werneck, Paulo Gustavo, Fábio Porchat,
Marcelo Adnet, Whindersson Nunes, Felipe Neto, Virginia Fonseca, Gisele Bündchen, Rodrigo Santoro, Wagner Moura, Fernanda Montenegro, Fernanda Torres, Lázaro Ramos,
Taís Araújo, Tony Ramos, Regina Casé, Renato Aragão, Mussum, Chico Anysio, Jô Soares, Mazzaropi, Maurício de Sousa, Monteiro Lobato,
Machado de Assis, Clarice Lispector, Santos Dumont, Tarsila do Amaral, Oscar Niemeyer, Dom Pedro II, Princesa Isabel, Tiradentes, Zumbi dos Palmares, Carmen Miranda,
Caetano Veloso, Gilberto Gil, Chico Buarque, Tom Jobim, Elis Regina, Rita Lee, Raul Seixas, Tim Maia, Cazuza, Renato Russo,
Marília Mendonça, Gusttavo Lima, Luan Santana, Zeca Pagodinho, Alcione, Ludmilla, Pabllo Vittar, Sandy, Chitãozinho e Xororó, Zezé Di Camargo,
Romário, Ronaldo Fenômeno, Ronaldinho Gaúcho, Zico, Marta, Rebeca Andrade, Rayssa Leal, Gustavo Kuerten, Oscar Schmidt, Bernardinho,
Galvão Bueno, Lionel Messi, Cristiano Ronaldo, Maradona, Usain Bolt, Michael Jordan, Lewis Hamilton, Serena Williams, Muhammad Ali, Michael Phelps,
Michael Jackson, Madonna, Beyoncé, Lady Gaga, Taylor Swift, Shakira, Rihanna, Elvis Presley, Freddie Mercury, John Lennon,
Bob Marley, Mozart, Beethoven, Leonardo DiCaprio, Tom Cruise, Brad Pitt, Angelina Jolie, Will Smith, Tom Hanks, Marilyn Monroe,
Charlie Chaplin, Walt Disney, Albert Einstein, Leonardo da Vinci, Frida Kahlo, William Shakespeare, Cleópatra, Napoleão, Rainha Elizabeth, Princesa Diana,
Eliana, Serginho Groisman, Marcos Mion, Pedro Bial, Tiago Leifert, Rodrigo Faro, Celso Portiolli, Sabrina Sato,
Chacrinha, Dercy Gonçalves, Didi Mocó, Tom Cavalcante, Leandro Hassum, Ingrid Guimarães, Mônica Martelli, Paulo Vieira,
Bruna Marquezine, Cauã Reymond, Juliana Paes, Grazi Massafera, Deborah Secco, Giovanna Antonelli, Reynaldo Gianecchini, Murilo Benício,
Alexandre Nero, Antônio Fagundes, Lima Duarte, Francisco Cuoco, Tarcísio Meira, Glória Pires, Susana Vieira, Regina Duarte,
Selton Mello, Matheus Nachtergaele, Lília Cabral, Marieta Severo, Milton Nascimento, Djavan, Maria Bethânia, Gal Costa,
Jorge Ben Jor, Erasmo Carlos, Luiz Gonzaga, Dominguinhos, Pixinguinha, Cartola, Adoniran Barbosa, Vinicius de Moraes,
João Gilberto, Nara Leão, Marisa Monte, Ana Carolina, Seu Jorge, Carlinhos Brown, Daniela Mercury, Cláudia Leitte,
Bell Marques, Chorão, Pitty, Lulu Santos, Alceu Valença, Zé Ramalho, Elba Ramalho, Fagner,
Belchior, Martinho da Vila, Beth Carvalho, Jorge Aragão, Péricles, Thiaguinho, Leonardo, Daniel,
Zé Neto e Cristiano, Jorge e Mateus, Maiara e Maraisa, Simone Mendes, Ana Castela, Wesley Safadão, Iza, Jão,
Luísa Sonza, Emicida, Sérgio Mallandro, Garrincha, Sócrates, Rivaldo, Cafu, Taffarel,
Kaká, Vini Jr., Gabigol, Endrick, Zagallo, Felipão, Emerson Fittipaldi, Nelson Piquet,
Rubens Barrichello, Felipe Massa, César Cielo, Daiane dos Santos, Anderson Silva, Hortência, Gabriel Medina, Ítalo Ferreira,
Bia Haddad Maia, João Fonseca, Carlos Drummond de Andrade, Cecília Meireles, Jorge Amado, Guimarães Rosa, Graciliano Ramos, Ariano Suassuna,
Paulo Coelho, Ziraldo, Ruth Rocha, Cândido Portinari, Di Cavalcanti, Aleijadinho, Heitor Villa-Lobos, Irmã Dulce,
Zilda Arns, Oswaldo Cruz, Carlos Chagas, Dom Pedro I, Pedro Álvares Cabral, Anita Garibaldi, Lampião, Maria Bonita,
Mbappé, Zidane, Neuer, Roger Federer, Rafael Nadal, LeBron James, Tiger Woods, Simone Biles,
Mike Tyson, Michael Schumacher, Paul McCartney, Mick Jagger, Elton John, David Bowie, Bono Vox, Celine Dion,
Mariah Carey, Whitney Houston, Adele, Ed Sheeran, Bruno Mars, Justin Bieber, Billie Eilish, Ariana Grande,
Katy Perry, Luciano Pavarotti, Andrea Bocelli, Frank Sinatra, Johnny Depp, George Clooney, Keanu Reeves, Morgan Freeman,
Robert De Niro, Al Pacino, Jim Carrey, Adam Sandler, Jackie Chan, Bruce Lee, Arnold Schwarzenegger, Sylvester Stallone,
Dwayne Johnson, Vin Diesel, Julia Roberts, Meryl Streep, Sandra Bullock, Jennifer Aniston, Scarlett Johansson, Emma Watson,
Anne Hathaway, Audrey Hepburn, Steven Spielberg, Alfred Hitchcock, Pablo Picasso, Vincent van Gogh, Salvador Dalí, Michelangelo,
Claude Monet, Isaac Newton, Galileu Galilei, Charles Darwin, Marie Curie, Stephen Hawking, Thomas Edison, Nikola Tesla,
Sigmund Freud, Gandhi, Nelson Mandela, Martin Luther King, Madre Teresa, Papa Francisco, Joana d'Arc, Júlio César,
Cristóvão Colombo, Neil Armstrong, Anne Frank, Agatha Christie, J. K. Rowling, Steve Jobs, Bill Gates`) },

  { id: 'musicas-brasileiras', name: 'Músicas Brasileiras', icon: 'music-notes', words: list(`
Garota de Ipanema | Tom Jobim e Vinicius de Moraes, Chega de Saudade | João Gilberto, Águas de Março | Elis Regina e Tom Jobim, Wave | Tom Jobim, Corcovado | Tom Jobim, Eu Sei Que Vou Te Amar | Tom Jobim e Vinicius de Moraes,
Desafinado | João Gilberto, Samba de Uma Nota Só | Tom Jobim, Insensatez | Tom Jobim e Vinicius de Moraes, Samba da Bênção | Vinicius de Moraes, Tarde em Itapoã | Toquinho e Vinicius, Aquarela | Toquinho,
O Caderno | Toquinho, Aquarela do Brasil | Ary Barroso, Construção | Chico Buarque, A Banda | Chico Buarque, Cálice | Chico Buarque, Apesar de Você | Chico Buarque,
João e Maria | Chico Buarque, Roda Viva | Chico Buarque, Geni e o Zepelim | Chico Buarque, Cotidiano | Chico Buarque, Alegria Alegria | Caetano Veloso, Sozinho | Caetano Veloso,
Leãozinho | Caetano Veloso, Você é Linda | Caetano Veloso, Sampa | Caetano Veloso, Tropicália | Caetano Veloso, Aquele Abraço | Gilberto Gil, Andar com Fé | Gilberto Gil,
Domingo no Parque | Gilberto Gil, Drão | Gilberto Gil, Vamos Fugir | Gilberto Gil, Esperando na Janela | Gilberto Gil, Como Nossos Pais | Elis Regina, O Bêbado e a Equilibrista | Elis Regina,
Romaria | Elis Regina, Madalena | Elis Regina, Canção da América | Milton Nascimento, Maria Maria | Milton Nascimento, Travessia | Milton Nascimento, Coração de Estudante | Milton Nascimento,
Nos Bailes da Vida | Milton Nascimento, Oceano | Djavan, Flor de Lis | Djavan, Sina | Djavan, Se... | Djavan, Eu Te Devoro | Djavan,
Mas Que Nada | Jorge Ben Jor, País Tropical | Jorge Ben Jor, Taj Mahal | Jorge Ben Jor, Fio Maravilha | Jorge Ben Jor, W/Brasil | Jorge Ben Jor, Não Quero Dinheiro | Tim Maia,
Gostava Tanto de Você | Tim Maia, Descobridor dos Sete Mares | Tim Maia, Do Leme ao Pontal | Tim Maia, Azul da Cor do Mar | Tim Maia, Primavera | Tim Maia, Sossego | Tim Maia,
Detalhes | Roberto Carlos, Emoções | Roberto Carlos, Como é Grande o Meu Amor por Você | Roberto Carlos, Jesus Cristo | Roberto Carlos, Calhambeque | Roberto Carlos, Amigo | Roberto Carlos,
Esse Cara Sou Eu | Roberto Carlos, Nossa Senhora | Roberto Carlos, Splish Splash | Roberto Carlos, É Preciso Saber Viver | Titãs, Epitáfio | Titãs, Comida | Titãs,
Sonífera Ilha | Titãs, Enquanto Houver Sol | Titãs, Tempo Perdido | Legião Urbana, Pais e Filhos | Legião Urbana, Eduardo e Mônica | Legião Urbana, Faroeste Caboclo | Legião Urbana,
Que País é Este | Legião Urbana, Será | Legião Urbana, Monte Castelo | Legião Urbana, Exagerado | Cazuza, Codinome Beija-Flor | Cazuza, O Tempo Não Para | Cazuza,
Ideologia | Cazuza, Bete Balanço | Barão Vermelho, Pro Dia Nascer Feliz | Barão Vermelho, Por Você | Barão Vermelho, Óculos | Os Paralamas do Sucesso, Meu Erro | Os Paralamas do Sucesso,
Lanterna dos Afogados | Os Paralamas do Sucesso, Aonde Quer Que Eu Vá | Os Paralamas do Sucesso, Uma Brasileira | Os Paralamas do Sucesso, Maluco Beleza | Raul Seixas, Metamorfose Ambulante | Raul Seixas, Gita | Raul Seixas,
Sociedade Alternativa | Raul Seixas, Ouro de Tolo | Raul Seixas, Tente Outra Vez | Raul Seixas, Lança Perfume | Rita Lee, Mania de Você | Rita Lee, Ovelha Negra | Rita Lee,
Erva Venenosa | Rita Lee, Agora Só Falta Você | Rita Lee, Como uma Onda | Lulu Santos, Tempos Modernos | Lulu Santos, Apenas Mais Uma de Amor | Lulu Santos, Toda Forma de Amor | Lulu Santos,
O Último Romântico | Lulu Santos, Fullgás | Marina Lima, Malandragem | Cássia Eller, O Segundo Sol | Cássia Eller, Por Enquanto | Cássia Eller, Amor I Love You | Marisa Monte,
Ainda Bem | Marisa Monte, Beija Eu | Marisa Monte, Velha Infância | Tribalistas, Já Sei Namorar | Tribalistas, Anna Júlia | Los Hermanos, Garota Nacional | Skank,
Vou Deixar | Skank, Dois Rios | Skank, É Uma Partida de Futebol | Skank, Proibida Pra Mim | Charlie Brown Jr., Só os Loucos Sabem | Charlie Brown Jr., Zóio de Lula | Charlie Brown Jr.,
Céu Azul | Charlie Brown Jr., Pescador de Ilusões | O Rappa, Me Deixa | O Rappa, Mulher de Fases | Raimundos, Pelados em Santos | Mamonas Assassinas, Vira-Vira | Mamonas Assassinas, Brasília Amarela | Mamonas Assassinas, Admirável Chip Novo | Pitty, Me Adora | Pitty, Equalize | Pitty, À Sua Maneira | Capital Inicial,
Primeiros Erros | Capital Inicial, Natasha | Capital Inicial, Fátima | Capital Inicial, Era Um Garoto Que Como Eu | Engenheiros do Hawaii, Infinita Highway | Engenheiros do Hawaii, Olhar 43 | RPM,
Whisky a Go Go | Roupa Nova, Dona | Roupa Nova, Sapato Velho | Roupa Nova, Linda Demais | Roupa Nova, Asa Branca | Luiz Gonzaga, O Xote das Meninas | Luiz Gonzaga,
Baião | Luiz Gonzaga, Qui Nem Jiló | Luiz Gonzaga, Eu Só Quero um Xodó | Dominguinhos, Anunciação | Alceu Valença, La Belle de Jour | Alceu Valença, Morena Tropicana | Alceu Valença,
Coração Bobo | Alceu Valença, Chão de Giz | Zé Ramalho, Admirável Gado Novo | Zé Ramalho, Avôhai | Zé Ramalho, Borbulhas de Amor | Fagner, Deslizes | Fagner,
De Volta pro Aconchego | Elba Ramalho, Banho de Cheiro | Elba Ramalho, Apenas um Rapaz Latino-Americano | Belchior, Sujeito de Sorte | Belchior, Paralelas | Belchior, Rosa de Hiroshima | Secos e Molhados,
O Vira | Secos e Molhados, Homem com H | Ney Matogrosso, Sangue Latino | Secos e Molhados, As Rosas Não Falam | Cartola, O Mundo é um Moinho | Cartola, Trem das Onze | Adoniran Barbosa,
Saudosa Maloca | Adoniran Barbosa, Tiro ao Álvaro | Adoniran Barbosa, Carinhoso | Pixinguinha, Não Deixe o Samba Morrer | Alcione, Você Me Vira a Cabeça | Alcione, Deixa a Vida Me Levar | Zeca Pagodinho,
Verdade | Zeca Pagodinho, Vai Vadiar | Zeca Pagodinho, Camarão Que Dorme a Onda Leva | Beth Carvalho, Vou Festejar | Beth Carvalho, Coisinha do Pai | Beth Carvalho, Mulheres | Martinho da Vila,
Canta Canta Minha Gente | Martinho da Vila, Casa de Bamba | Martinho da Vila, O Show Tem Que Continuar | Fundo de Quintal, Cheia de Manias | Raça Negra, É Tarde Demais | Raça Negra, Cigana | Raça Negra,
Evidências | Chitãozinho e Xororó, Fio de Cabelo | Chitãozinho e Xororó, É o Amor | Zezé Di Camargo e Luciano, No Dia em Que Eu Saí de Casa | Zezé Di Camargo e Luciano, Pense em Mim | Leandro e Leonardo, Entre Tapas e Beijos | Leandro e Leonardo,
Não Aprendi Dizer Adeus | Leandro e Leonardo, Estou Apaixonado | João Paulo e Daniel, Menino da Porteira | Sérgio Reis, Boate Azul | Clássico sertanejo, Ai Se Eu Te Pego | Michel Teló, Infiel | Marília Mendonça,
Supera | Marília Mendonça, Balada Boa | Gusttavo Lima, Meteoro | Luan Santana, Te Esperando | Luan Santana, Largado às Traças | Zé Neto e Cristiano, Medo Bobo | Maiara e Maraisa,
Aí Já Era | Jorge e Mateus, Festa | Ivete Sangalo, Sorte Grande | Ivete Sangalo, Arerê | Ivete Sangalo, Levada Louca | Ivete Sangalo, Se Eu Não Te Amasse Tanto Assim | Ivete Sangalo,
O Canto da Cidade | Daniela Mercury, Faraó | Margareth Menezes, Baianidade Nagô | Banda Mel, We Are Carnaval | Axé, Milla | Netinho, Segura o Tchan | É o Tchan, Show das Poderosas | Anitta, Vai Malandra | Anitta, Envolver | Anitta, Cheguei | Ludmilla,
Glamurosa | MC Marcinho, Eu Só Quero é Ser Feliz | Cidinho e Doca, Bum Bum Tam Tam | MC Fioti, Trem-Bala | Ana Vilela, Dona de Mim | Iza,
Pesadão | Iza, AmarElo | Emicida, A Lenda | Sandy e Junior, Vamo Pulá | Sandy e Junior, As Quatro Estações | Sandy e Junior, Ilariê | Xuxa,
Lua de Cristal | Xuxa, Superfantástico | Balão Mágico, Uni Duni Tê | Trem da Alegria, He-Man | Trem da Alegria, O Pato | Toquinho e Vinicius, A Casa | Vinicius de Moraes,
Atirei o Pau no Gato | Cantiga, Ciranda Cirandinha | Cantiga, O Cravo Brigou com a Rosa | Cantiga, Se Essa Rua Fosse Minha | Cantiga, Sapo Cururu | Cantiga, Marcha Soldado | Cantiga,
Borboletinha | Cantiga, Pintinho Amarelinho | Galinha Pintadinha, Mamãe Eu Quero | Marchinha, Cidade Maravilhosa | Marchinha, Me Dá um Dinheiro Aí | Marchinha, Ó Abre Alas | Chiquinha Gonzaga,
Cabeleira do Zezé | Marchinha, Jardineira | Marchinha, Hino Nacional Brasileiro, Parabéns a Você`) },

  { id: 'objetos', name: 'Objetos', icon: 'key', words: list(`
Guarda-chuva, Tesoura, Relógio, Óculos, Chave, Celular, Televisão, Controle remoto, Geladeira, Fogão,
Micro-ondas, Liquidificador, Batedeira, Torradeira, Panela de pressão, Frigideira, Garfo, Colher, Faca, Prato,
Copo, Xícara, Garrafa térmica, Saca-rolhas, Abridor de latas, Peneira, Rolo de massa, Escorredor, Tábua de carne, Guardanapo,
Vassoura, Rodo, Balde, Pá de lixo, Aspirador de pó, Ferro de passar, Máquina de lavar, Varal, Pregador de roupa, Esponja,
Escova de dentes, Pasta de dentes, Fio dental, Sabonete, Shampoo, Toalha, Papel higiênico, Secador de cabelo, Pente, Espelho,
Barbeador, Cortador de unha, Batom, Perfume, Cama, Travesseiro, Cobertor, Colchão, Guarda-roupa, Cabide,
Sofá, Cadeira de balanço, Mesa, Tapete, Cortina, Abajur, Lâmpada, Vela, Fósforo, Isqueiro,
Ventilador, Ar-condicionado, Computador, Teclado, Mouse, Impressora, Fone de ouvido, Câmera, Microfone, Caixa de som,
Lápis, Caneta, Borracha, Apontador, Régua, Caderno, Grampeador, Clipe, Fita adesiva, Cola,
Calculadora, Mochila, Mala, Carteira, Bolsa, Cinto, Boné, Anel, Colar, Brinco,
Martelo, Prego, Parafuso, Chave de fenda, Furadeira, Serrote, Alicate, Trena, Escada, Lanterna,
Bicicleta, Patins, Skate, Bola, Pipa, Violão, Piano, Bateria, Dado, Baralho,
Panela, Chaleira, Concha, Espátula, Ralador, Descascador, Espremedor de frutas, Pilão,
Balança, Forma de bolo, Assadeira, Jarra, Canudo, Marmita, Bandeja, Toalha de mesa,
Pano de prato, Avental, Luva térmica, Cafeteira, Air fryer, Freezer, Bebedouro, Garrafa de água,
Lixeira, Desentupidor, Mangueira, Regador, Vaso de planta, Enxada, Carrinho de mão, Rastelo,
Tesoura de jardim, Cortador de grama, Churrasqueira, Cadeira de praia, Guarda-sol, Boia, Prancha de surfe, Rede,
Barraca, Saco de dormir, Vara de pescar, Bússola, Binóculo, Telescópio, Microscópio, Lupa,
Globo terrestre, Mapa, Ampulheta, Despertador, Rádio, Vitrola, Disco de vinil, Fita cassete,
Pen drive, Carregador, Tomada, Extensão, Pilha, Interruptor, Campainha, Fechadura,
Cadeado, Maçaneta, Quadro, Porta-retrato, Vaso, Almofada, Poltrona, Estante,
Escrivaninha, Berço, Carrinho de bebê, Mamadeira, Chupeta, Fralda, Chocalho, Urso de pelúcia,
Boneca, Carrinho, Pião, Ioiô, Bolinha de gude, Quebra-cabeça, Dominó, Xadrez,
Dama, Cubo mágico, Bambolê, Corda de pular, Peteca, Balanço, Patinete, Capacete,
Luva de boxe, Raquete, Apito, Troféu, Medalha, Rede de pesca, Âncora, Remo,
Corda, Corrente, Machado, Alfinete, Agulha, Linha, Botão, Zíper,
Máquina de costura, Dedal, Novelo de lã, Laço, Gravata, Cachecol, Luva, Meia,
Chinelo, Bota, Sapato de salto, Tênis, Camiseta, Vestido, Pijama, Maiô,
Capa de chuva, Pulseira, Aliança, Coroa, Peruca, Máscara, Leque, Bengala,
Muletas, Cadeira de rodas, Termômetro, Estetoscópio, Seringa, Curativo, Algodão, Maca,
Extintor, Cone de trânsito, Placa de pare, Semáforo, Volante, Pneu, Cinto de segurança, Retrovisor,
Envelope, Selo, Carimbo, Agenda, Livro, Jornal, Revista, Giz,
Lousa, Compasso, Transferidor, Pincel, Tinta, Massinha, Moeda, Cofre,
Cartão de crédito, Sino, Flauta, Pandeiro, Berimbau, Sanfona, Violino, Trompete,
Triângulo, Tambor, Chuveiro, Torneira, Ralo, Vaso sanitário, Banheira, Balão,
Vela de aniversário, Presente, Árvore de Natal, Estilingue, Ímã, Drone, Robô, Tablet`) },

  { id: 'lugares', name: 'Lugares', icon: 'map-pin', words: list(`
Cristo Redentor, Pão de Açúcar, Copacabana, Maracanã, Cataratas do Iguaçu, Avenida Paulista, Amazônia, Pantanal, Fernando de Noronha, Lençóis Maranhenses,
Pelourinho, Elevador Lacerda, Brasília, São Paulo, Rio de Janeiro, Salvador, Recife, Olinda, Fortaleza, Manaus,
Curitiba, Florianópolis, Gramado, Porto Alegre, Belo Horizonte, Ouro Preto, Paraty, Búzios, Porto de Galinhas, Jericoacoara,
Bonito, Chapada Diamantina, Campos do Jordão, Aparecida do Norte, Beto Carrero World, Torre Eiffel, Paris, Londres, Roma, Coliseu,
Torre de Pisa, Veneza, Vaticano, Lisboa, Madri, Barcelona, Amsterdã, Berlim, Grécia, Suíça,
Rússia, Turquia, Egito, Pirâmides do Egito, Deserto do Saara, Marrocos, África do Sul, Madagascar, Índia, Taj Mahal,
China, Muralha da China, Japão, Tóquio, Coreia do Sul, Tailândia, Dubai, Jerusalém, Austrália, Nova Zelândia,
Havaí, Nova York, Estátua da Liberdade, Disney, Las Vegas, Hollywood, Grand Canyon, Canadá, México, Caribe,
Cuba, Argentina, Buenos Aires, Machu Picchu, Chile, Patagônia, Ilha de Páscoa, Antártida, Polo Norte, Monte Everest,
Lua, Praia, Escola, Hospital, Farmácia, Supermercado, Padaria, Shopping, Cinema, Teatro,
Museu, Biblioteca, Igreja, Zoológico, Aquário, Circo, Parque de diversões, Estádio, Academia, Piscina,
Aeroporto, Rodoviária, Metrô, Posto de gasolina, Banco, Delegacia, Cemitério, Fazenda, Cachoeira, Elevador,
Belém, São Luís, Teresina, Natal, João Pessoa, Maceió, Aracaju, Vitória,
Goiânia, Cuiabá, Campo Grande, Palmas, Porto Velho, Rio Branco, Boa Vista, Macapá,
Alter do Chão, Jalapão, Chapada dos Veadeiros, Chapada dos Guimarães, Caldas Novas, Foz do Iguaçu, Blumenau, Balneário Camboriú,
Petrópolis, Tiradentes, Inhotim, Morro de São Paulo, Porto Seguro, Trancoso, Maragogi, Praia da Pipa,
Ilhabela, Santos, Guarujá, Ubatuba, Campinas, Aparecida, Parque Ibirapuera, Museu do Ipiranga,
MASP, Mercadão de São Paulo, Rua 25 de Março, Lapa, Ipanema, Sambódromo, Jardim Botânico, Museu do Amanhã,
Teatro Amazonas, Ver-o-Peso, Rio São Francisco, Rio Amazonas, Serra Gaúcha, Aparados da Serra, Congresso Nacional, Big Ben,
Museu do Louvre, Arco do Triunfo, Palácio de Versalhes, Mônaco, Marselha, Stonehenge, Escócia, Irlanda,
Milão, Florença, Pompeia, Fátima, Porto, Sagrada Família, Ibiza, Bélgica,
Alemanha, Muro de Berlim, Áustria, Viena, Praga, Polônia, Hungria, Budapeste,
Suécia, Noruega, Finlândia, Dinamarca, Islândia, Ucrânia, Moscou, Praça Vermelha,
Santorini, Atenas, Acrópole, Istambul, Israel, Cairo, Quênia, Etiópia,
Nigéria, Angola, Moçambique, Cabo Verde, Safári, Arábia Saudita, Irã, Paquistão,
Himalaia, Nepal, Tibete, Vietnã, Camboja, Indonésia, Bali, Singapura,
Filipinas, Hong Kong, Pequim, Cidade Proibida, Monte Fuji, Coreia do Norte, Sydney, Grande Barreira de Corais,
Alasca, Toronto, Cataratas do Niágara, Washington, Casa Branca, Chicago, São Francisco, Golden Gate,
Los Angeles, Miami, Orlando, Texas, Times Square, Central Park, Cancún, Chichén Itzá,
Panamá, Canal do Panamá, Costa Rica, Jamaica, República Dominicana, Colômbia, Cartagena, Venezuela,
Equador, Ilhas Galápagos, Peru, Bolívia, Salar de Uyuni, Deserto do Atacama, Santiago, Bariloche,
Mendoza, Ushuaia, Uruguai, Montevidéu, Punta del Este, Paraguai, Triângulo das Bermudas, Marte,
Sol, Via Láctea, Floresta, Deserto, Vulcão, Caverna, Ilha deserta, Montanha,
Rio, Lagoa, Ponte, Túnel, Farol, Castelo, Prisão, Fábrica,
Oficina mecânica, Restaurante, Lanchonete, Sorveteria, Feira livre, Açougue, Pet shop, Salão de beleza,
Barbearia, Lavanderia, Hotel, Acampamento, Sítio, Condomínio, Cozinha, Banheiro,
Garagem, Sótão, Porão, Quintal, Creche, Universidade, Correios, Cartório,
Fórum, Quartel, Porto de navios, Ponto de ônibus, Estacionamento, Pedágio, Autódromo, Planetário,
Pista de gelo, Karaokê, Boate, Salão de festas`) },

  { id: 'mimica', name: 'Mímica', icon: 'person-arms-spread', words: list(`
Escovar os dentes, Dirigir, Nadar, Andar de bicicleta, Pescar, Tomar banho, Dormir, Roncar, Espirrar, Bocejar,
Chorar, Dar gargalhada, Dançar balé, Sambar, Dançar forró, Tocar violão, Tocar bateria, Tocar piano, Cantar no chuveiro, Reger uma orquestra,
Jogar futebol, Jogar vôlei, Jogar basquete, Jogar tênis, Jogar boliche, Jogar golfe, Lutar boxe, Lutar caratê, Surfar, Andar de skate,
Patinar no gelo, Esquiar, Andar a cavalo, Pular corda, Fazer flexão, Fazer abdominal, Levantar peso, Fazer ioga, Meditar, Alongar,
Cozinhar, Fritar um ovo, Virar panqueca, Cortar cebola, Comer macarrão, Chupar limão, Tomar sorvete, Beber água de coco, Soprar sopa quente, Descascar banana,
Lavar louça, Varrer a casa, Passar roupa, Estender roupa, Arrumar a cama, Trocar lâmpada, Pintar a parede, Martelar um prego, Regar plantas, Cortar grama,
Trocar fralda, Ninar um bebê, Passear com o cachorro, Dar banho no gato, Ordenhar vaca, Fugir de abelha, Matar barata, Caçar pernilongo, Pentear o cabelo, Secar o cabelo,
Passar batom, Fazer a barba, Cortar as unhas, Amarrar o sapato, Vestir calça apertada, Andar de salto alto, Colocar lente de contato, Tirar selfie, Falar ao telefone, Digitar no computador,
Mandar áudio, Jogar videogame, Assistir filme de terror, Ler um livro, Escrever carta, Desenhar, Fazer prova, Colar na prova, Levantar a mão, Pegar ônibus lotado,
Perder o ônibus, Pedir carona, Trocar pneu, Empurrar carro, Abastecer o carro, Fazer baliza, Pilotar avião, Pular de paraquedas, Remar, Mergulhar,
Subir escada, Escalar montanha, Andar na corda bamba, Fazer malabarismo, Soltar pipa, Estourar balão, Soprar velinhas, Abrir presente, Tropeçar, Escorregar na casca de banana,
Procurar as chaves, Ficar preso no elevador, Esperar na fila, Pedir em casamento, Jogar o buquê, Andar na lua, Ser um robô, Ser um zumbi, Tirar foto de família, Montar barraca,
Passar fio dental, Passar desodorante, Tomar vacina, Medir a febre, Engolir comprimido, Usar muleta, Fazer curativo, Soluçar,
Tossir, Coçar as costas, Fazer cócegas, Piscar um olho, Mandar beijo, Abraçar, Apertar a mão, Bater palmas,
Assobiar, Sussurrar, Gritar, Cochichar no ouvido, Fazer careta, Mascar chiclete, Estourar bola de chiclete, Comer pipoca no cinema,
Comer pimenta, Comer com hashi, Comer milho na espiga, Tomar café quente, Abrir uma garrafa, Abrir pote difícil, Bater bolo, Amassar pão,
Jogar pizza para o alto, Fazer churrasco, Servir mesa, Carregar bandeja, Colocar a mesa, Tirar o lixo, Limpar a janela, Limpar o banheiro,
Passar pano no chão, Aspirar o tapete, Desentupir a pia, Costurar, Fazer tricô, Dobrar roupa, Serrar madeira, Furar a parede,
Montar móvel, Colocar papel de parede, Mudar o sofá de lugar, Carregar caixa pesada, Subir em árvore, Plantar uma árvore, Colher fruta, Varrer folhas,
Alimentar pombos, Tosar ovelha, Domar leão, Encantar serpente, Dar comida ao peixe, Adestrar cachorro, Levar picada de pernilongo, Pisar no chiclete,
Pisar em peça de brinquedo, Bater o dedinho no móvel, Bater a cabeça, Levar um choque, Levar um susto, Sentir frio, Sentir calor, Andar contra o vento,
Andar na chuva, Abrir o guarda-chuva, Guarda-chuva virando, Atravessar a rua, Correr atrás do ônibus, Colocar cinto de segurança, Levar multa, Buzinar no trânsito,
Andar de moto, Andar de montanha-russa, Andar de barco, Ficar enjoado, Remar canoa, Fazer trilha, Acender fogueira, Assar marshmallow,
Construir castelo de areia, Passar protetor solar, Fugir do tubarão, Pular onda, Andar na areia quente, Jogar frescobol, Jogar handebol, Jogar pingue-pongue,
Jogar sinuca, Jogar dardos, Jogar xadrez, Jogar cartas, Jogar dominó, Jogar peteca, Jogar bambolê, Jogar amarelinha,
Brincar de esconde-esconde, Brincar de estátua, Brincar de cabo de guerra, Dar cambalhota, Plantar bananeira, Fazer estrela, Pular amarelinha, Pular na cama elástica,
Cobrar pênalti, Defender um gol, Comemorar gol, Ser expulso do jogo, Apitar uma falta, Arremessar peso, Atirar com arco e flecha, Lutar esgrima,
Lutar sumô, Correr maratona, Saltar em altura, Fazer agachamento, Correr na esteira, Dançar tango, Dançar valsa, Dançar frevo,
Dançar quadrilha, Dançar funk, Dançar balé na ponta do pé, Dançar robô, Tocar guitarra, Tocar violino, Tocar flauta, Tocar sanfona,
Tocar pandeiro, Tocar berimbau, Jogar capoeira, Ser DJ, Desfilar na passarela, Tirar foto, Posar para foto, Fazer mágica,
Tirar coelho da cartola, Engolir espada, Ser estátua viva, Ser palhaço, Imitar galinha, Imitar macaco, Imitar elefante, Imitar canguru,
Imitar pinguim, Imitar cobra, Imitar gorila, Ser vampiro, Ser múmia, Ser fantasma, Ser bruxa voando na vassoura, Ser super-herói,
Ser pirata, Ser astronauta, Ser sereia, Ser bebê, Ser velhinho, Fazer pedra papel tesoura, Contar dinheiro, Sacar dinheiro,
Passar cartão, Pechinchar, Provar roupa, Carregar compras, Empurrar carrinho de mercado, Pesar frutas, Perder a carteira, Achar dinheiro no chão,
Assinar um papel, Carimbar documento, Escrever na lousa, Dormir na aula, Receber nota baixa, Apagar o erro, Fazer discurso, Dar entrevista,
Chorar cortando cebola, Chorar em filme, Rir sem fazer barulho, Segurar o xixi, Procurar os óculos na cabeça, Acordar atrasado, Desligar o despertador, Colocar fone de ouvido,
Procurar sinal de celular, Celular caindo na água, Fazer chamada de vídeo, Tirar cera do ouvido, Fazer maquiagem, Pintar as unhas, Fazer trança, Cortar o cabelo,
Ficar tonto, Desmaiar, Fazer parto, Casar, Jogar arroz nos noivos, Cortar o bolo, Brindar, Estourar champanhe,
Montar árvore de Natal, Entrar pela chaminé, Procurar ovo de Páscoa, Pular fogueira de São João, Votar, Fazer as malas, Correr no aeroporto, Dormir no ombro do vizinho,
Rezar, Acender vela`) },

  { id: 'ditados-populares', name: 'Ditados Populares', icon: 'quotes', words: lines(`
Quem não tem cão caça com gato
Água mole em pedra dura, tanto bate até que fura
Mais vale um pássaro na mão do que dois voando
De grão em grão a galinha enche o papo
Deus ajuda quem cedo madruga
Quem ri por último ri melhor
Casa de ferreiro, espeto de pau
Cão que ladra não morde
Filho de peixe, peixinho é
Quem tem boca vai a Roma
A pressa é inimiga da perfeição
Devagar se vai ao longe
Em terra de cego, quem tem um olho é rei
Em boca fechada não entra mosca
Gato escaldado tem medo de água fria
A cavalo dado não se olham os dentes
O apressado come cru
Quem com ferro fere, com ferro será ferido
Uma andorinha só não faz verão
Antes só do que mal acompanhado
Antes tarde do que nunca
Nem tudo que reluz é ouro
Quem espera sempre alcança
As aparências enganam
Pau que nasce torto nunca se endireita
Quem semeia vento colhe tempestade
Diga-me com quem andas e te direi quem és
Cada macaco no seu galho
Macaco velho não põe a mão em cumbuca
Quando um não quer, dois não brigam
Quem canta seus males espanta
Roupa suja se lava em casa
Santo de casa não faz milagre
O que os olhos não veem, o coração não sente
Longe dos olhos, perto do coração
Um dia é da caça, outro do caçador
A união faz a força
A esperança é a última que morre
Depois da tempestade vem a bonança
Quem avisa amigo é
Quem cala consente
Quem procura acha
Quem casa quer casa
Quem tudo quer nada tem
Quem não arrisca não petisca
Quem não deve não teme
Quem não chora não mama
Quem vê cara não vê coração
Quem conta um conto aumenta um ponto
Quem dá aos pobres empresta a Deus
Quem planta colhe
Quem pode, pode
Quem foi rei nunca perde a majestade
Quem tem telhado de vidro não atira pedra no do vizinho
Quem brinca com fogo se queima
Quem vai ao ar perde o lugar
Quem desdenha quer comprar
Quem bate esquece, quem apanha lembra
Quem nunca comeu melado, quando come se lambuza
Quem parte e reparte fica com a melhor parte
Quem muito abaixa mostra os fundilhos
Quem sai aos seus não degenera
Quem com porcos se mistura, farelo come
Quem tem pressa come cru
Tal pai, tal filho
Por fora bela viola, por dentro pão bolorento
Para bom entendedor, meia palavra basta
Para baixo todo santo ajuda
Pimenta nos olhos dos outros é refresco
Não deixe para amanhã o que pode fazer hoje
Não adianta chorar sobre o leite derramado
Não conte com o ovo dentro da galinha
Não coloque a carroça na frente dos bois
Não se fazem omeletes sem quebrar os ovos
Não cutuque a onça com vara curta
Não dê o passo maior que a perna
Não há mal que sempre dure
Não julgue o livro pela capa
Nem só de pão vive o homem
O barato sai caro
O hábito não faz o monge
O seguro morreu de velho
O pior cego é o que não quer ver
O feitiço virou contra o feiticeiro
O que é do homem o bicho não come
O que não mata engorda
O que vem fácil vai fácil
O tempo é o melhor remédio
O amor é cego
O costume do cachimbo deixa a boca torta
O peixe morre pela boca
O gato comeu sua língua
O sol nasce para todos
Onde há fumaça, há fogo
Onde come um, comem dois
Onde passa boi, passa boiada
Olho por olho, dente por dente
Os últimos serão os primeiros
Os opostos se atraem
Os fins justificam os meios
A ocasião faz o ladrão
A mentira tem perna curta
A justiça tarda, mas não falha
A voz do povo é a voz de Deus
A corda sempre arrebenta do lado mais fraco
A galinha do vizinho é sempre mais gorda
A grama do vizinho é sempre mais verde
A fé move montanhas
A necessidade é a mãe da invenção
A noite é boa conselheira
A palavra é de prata, o silêncio é de ouro
À noite todos os gatos são pardos
Águas passadas não movem moinhos
Amigos, amigos, negócios à parte
Amor com amor se paga
Aqui se faz, aqui se paga
Azar no jogo, sorte no amor
Boi sonso, chifrada certa
Cachorro mordido de cobra tem medo de linguiça
Cada cabeça, uma sentença
Cada um colhe o que planta
Cada um sabe onde o sapato aperta
Camarão que dorme a onda leva
Cobra que não anda não engole sapo
Combinado não sai caro
Contra fatos não há argumentos
Dai a César o que é de César
De boas intenções o inferno está cheio
De médico e de louco todo mundo tem um pouco
De pensar morreu um burro
Deus dá o frio conforme o cobertor
Deus escreve certo por linhas tortas
Dinheiro não traz felicidade
Dinheiro não nasce em árvore
Dois é bom, três é demais
Dois bicudos não se beijam
Dos males, o menor
É dando que se recebe
É errando que se aprende
É melhor prevenir do que remediar
É de pequenino que se torce o pepino
É conversando que a gente se entende
Em briga de marido e mulher ninguém mete a colher
Em time que está ganhando não se mexe
Em casa onde falta pão, todos brigam e ninguém tem razão
Em rio que tem piranha, jacaré nada de costas
Errar é humano
Faça o que eu digo, não faça o que eu faço
Farinha pouca, meu pirão primeiro
Falar é fácil, fazer é que são elas
Falando no diabo, aparece o rabo
Gosto não se discute
Há males que vêm para o bem
Ladrão que rouba ladrão tem cem anos de perdão
Laranja madura na beira da estrada está bichada
Mãos frias, coração quente
Mente vazia, oficina do diabo
Muito riso, pouco siso
Mais vale a qualidade do que a quantidade
Mais vale um gosto do que dinheiro no bolso
Matar dois coelhos com uma cajadada só
Mal de muitos, consolo é
Papagaio come milho, periquito leva a fama
Passarinho que acompanha morcego dorme de cabeça para baixo
Panela velha é que faz comida boa
Pela boca morre o peixe
Pior a emenda que o soneto
Praga de urubu não mata cavalo gordo
Promessa é dívida
Quando a esmola é demais, o santo desconfia
Quando o gato sai, os ratos fazem a festa
Recordar é viver
Rei morto, rei posto
Saco vazio não para em pé
Se a vida te der limões, faça uma limonada
Se conselho fosse bom, ninguém dava, vendia
Se correr o bicho pega, se ficar o bicho come
Se Maomé não vai à montanha, a montanha vai a Maomé
Sempre cabe mais um
Tamanho não é documento
Tempo é dinheiro
Toda regra tem exceção
Todos os caminhos levam a Roma
Trato é trato
Tudo que é bom dura pouco
Tudo que sobe desce
Um por todos e todos por um
Um raio não cai duas vezes no mesmo lugar
Uma mão lava a outra
Uma imagem vale mais que mil palavras
Vão-se os anéis, ficam os dedos
Vaso ruim não quebra
Vivendo e aprendendo
Querer é poder
Barriga vazia não tem alegria
Pagar o pato
Engolir sapo
Chutar o balde
Enfiar o pé na jaca
Descascar o abacaxi
Quebrar o galho
Pisar na bola
Viajar na maionese
Tirar o cavalinho da chuva
Fazer tempestade em copo d'água
Procurar agulha no palheiro
Colocar minhocas na cabeça
Estar com a pulga atrás da orelha
Dar com os burros n'água
Acertar na mosca
Trocar gato por lebre
Lavar as mãos
Botar a boca no trombone
Encher linguiça
Segurar vela
Chorar lágrimas de crocodilo
Dormir no ponto
Estar com a faca e o queijo na mão
Ficar a ver navios
Onde Judas perdeu as botas
Entrar pelo cano
Dar o braço a torcer
Abrir o coração
Bater as botas
Cutucar a onça
Com a corda no pescoço
Cara de pau
Mão na roda
Mamão com açúcar
Dor de cotovelo
Arroz de festa
Amigo da onça
Conversa para boi dormir
Do tempo do onça
Tirar leite de pedra
Quebrar a cara
Soltar a franga
Pendurar as chuteiras
Vender o peixe
Virar a casaca`) },

  { id: 'harry-potter', name: 'Harry Potter', icon: 'magic-wand', words: list(`
Harry Potter, Hermione Granger, Rony Weasley, Dumbledore, Voldemort, Hagrid, Severo Snape, Draco Malfoy, Dobby, Hogwarts,
Quadribol, Pomo de Ouro, Chapéu Seletor, Capa da Invisibilidade, Edwiges, Dementador, Sirius Black, Beco Diagonal, Expecto Patronum, Grifinória,
Sonserina, Expresso de Hogwarts, Luna Lovegood, Azkaban, Lufa-Lufa, Corvinal, Minerva McGonagall, Neville Longbottom, Gina Weasley, Fred e Jorge,
Molly Weasley, Arthur Weasley, Percy Weasley, Gui Weasley, Fleur Delacour, Cedrico Diggory, Cho Chang, Vítor Krum, Remo Lupin, Ninfadora Tonks,
Alastor Moody, Belatriz Lestrange, Lúcio Malfoy, Narcisa Malfoy, Pedro Pettigrew, Dolores Umbridge, Gilderoy Lockhart, Professor Quirrell, Horácio Slughorn, Sibila Trelawney,
Professora Sprout, Professor Flitwick, Madame Pomfrey, Argo Filch, Madame Nor-r-ra, Murta Que Geme, Nick Quase Sem Cabeça, Pirraça, Rita Skeeter, Cornélio Fudge,
Crabbe, Goyle, Simas Finnigan, Dino Thomas, Lilá Brown, Tiago Potter, Lílian Potter, Tio Válter, Tia Petúnia, Duda Dursley,
Monstro, Bicuço, Fawkes, Nagini, Aragogue, Fofo, Norberto, Bichento, Perebas, Basilisco,
Hipogrifo, Testrálio, Centauro, Elfo doméstico, Mandrágora, Salgueiro Lutador, Lobisomem, Animago, Trouxa, Sangue-ruim,
Comensal da Morte, Marca Negra, Horcrux, Pedra Filosofal, Câmara Secreta, Cálice de Fogo, Ordem da Fênix, Relíquias da Morte, Varinha das Varinhas, Pedra da Ressurreição,
Mapa do Maroto, Vira-Tempo, Espelho de Ojesed, Penseira, Poção Polissuco, Nimbus 2000, Balaço, Goles, Coruja, Varinha,
Hogsmeade, Floresta Proibida, Salão Principal, Sala Precisa, Plataforma 9 ¾, Gringotes, A Toca, Cerveja Amanteigada, Wingardium Leviosa, Expelliarmus,
Alvo Severo Potter, Escórpio Malfoy, Teddy Lupin, Régulo Black, Andrômeda Tonks, Grindelwald, Ariana Dumbledore, Aberforth Dumbledore,
Nicolau Flamel, Newt Scamander, Merlim, Godrico Gryffindor, Salazar Slytherin, Helga Hufflepuff, Rowena Ravenclaw, Dama Cinzenta,
Barão Sangrento, Frei Gorducho, Mulher Gorda, Bartô Crouch, Ludo Bagman, Olívio Wood, Angelina Johnson, Lino Jordan,
Colin Creevey, Pansy Parkinson, Padma Patil, Parvati Patil, Olímpia Maxime, Igor Karkaroff, Quim Shacklebolt, Rufo Scrimgeour,
Fenrir Greyback, Mundungo Fletcher, Xenofílio Lovegood, Bathilda Bagshot, Arabella Figg, Tia Guida, Grope, Winky,
Firenze, Canino, Trevo, Errol, Píchi, Norberta, Rabo-Córneo Húngaro, Bicho-papão,
Diabretes da Cornualha, Explosivim, Gigante, Veela, Sereiano, Acromântula, Unicórnio, Fênix,
Duende, Vampiro, Bruxa, Squib, Ofidioglota, Metamorfomago, Auror, Monitor-chefe,
Apanhador, Artilheiro, Batedor, Goleiro, Copa Mundial de Quadribol, Torneio Tribruxo, Taça das Casas, Clube de Duelos,
Armada de Dumbledore, Baile de Inverno, Firebolt, Pó de Flu, Chave de Portal, Aparatação, Nôitibus Andante, Ford Anglia Voador,
Moto de Sirius, Berrador, O Profeta Diário, O Pasquim, Feijõezinhos de Todos os Sabores, Sapo de Chocolate, Suco de Abóbora, Felix Felicis,
Amortentia, Veritaserum, Espada de Gryffindor, Diadema de Ravenclaw, Medalhão de Slytherin, Taça de Hufflepuff, Diário de Tom Riddle, Tom Riddle,
Lembrol, Desiluminador, Caldeirão, Cicatriz em forma de raio, Óculos redondos, Dedosdemel, Olivaras, Caldeirão Furado,
Três Vassouras, Cabeça de Javali, Casa dos Gritos, Gemialidades Weasley, Floreios e Borrões, Borgin e Burkes, Travessa do Tranco, Largo Grimmauld,
Rua dos Alfeneiros, Armário sob a escada, Little Hangleton, Godric's Hollow, Malfoy Manor, Ministério da Magia, Hospital St. Mungus, Beauxbatons,
Durmstrang, Torre de Astronomia, Corujal, Masmorras, Banheiro dos Monitores, Lago Negro, Cabana do Hagrid, Campo de Quadribol,
Biblioteca de Hogwarts, Seção Reservada, Sala Comunal, Defesa Contra as Artes das Trevas, Aula de Poções, Transfiguração, Herbologia, Adivinhação,
Trato das Criaturas Mágicas, Lumos, Nox, Accio, Alohomora, Avada Kedavra, Crucio, Imperio,
Estupefaça, Petrificus Totalus, Riddikulus, Obliviate, Sectumsempra, Reparo, Protego, Maldições Imperdoáveis,
Batalha de Hogwarts, Aquele-Que-Não-Deve-Ser-Nomeado, O Menino que Sobreviveu, O Prisioneiro de Azkaban, O Enigma do Príncipe`) },

  { id: 'senhor-dos-aneis', name: 'O Senhor dos Anéis', icon: 'sword', words: list(`
Frodo, Gandalf, Aragorn, Legolas, Gimli, Gollum, Sam, Sauron, O Um Anel, Condado,
Mordor, Hobbit, Elfo, Orc, Galadriel, Saruman, Boromir, Bilbo Bolseiro, Montanha da Perdição, Valfenda,
Balrog, Barbárvore, Nazgûl, Arwen, Merry, Pippin, Elrond, Faramir, Éowyn, Éomer,
Théoden, Denethor, Gríma Língua de Cobra, Celeborn, Isildur, Elendil, Rosinha Villa, Tom Bombadil, Fruta d'Ouro, Haldir,
Rei Bruxo de Angmar, Boca de Sauron, Laracna, Smaug, Thorin Escudo de Carvalho, Balin, Dwalin, Fíli, Kíli, Bombur,
Beorn, Bard, Thranduil, Radagast, Morgoth, Glorfindel, Gil-galad, Lúthien, Beren, Celebrimbor,
Anão, Ent, Mago, Uruk-hai, Troll, Goblin, Warg, Olifante, Águias Gigantes, Dragão,
Scadufax, Bill o Pônei, Cavaleiros Negros, Rohirrim, Guardiões do Norte, Exército dos Mortos, Sociedade do Anel, Conselho de Elrond, As Duas Torres, O Retorno do Rei,
O Silmarillion, Terra-média, Bolsão, Vila dos Hobbits, Bri, Pônei Saltitante, Topo do Vento, Moria, Portas de Durin, Ponte de Khazad-dûm,
Lothlórien, Rohan, Edoras, Abismo de Helm, Isengard, Orthanc, Floresta de Fangorn, Gondor, Minas Tirith, Minas Morgul,
Osgiliath, Portão Negro, Barad-dûr, Cirith Ungol, Pântanos Mortos, Portos Cinzentos, Floresta das Trevas, Montanha Solitária, Númenor, Campos de Pelennor,
Olho de Sauron, Andúril, Ferroada, Cota de mithril, Lembas, Palantír, Frasco de Galadriel, Trombeta de Gondor, Cajado de Gandalf, Meu precioso,
Peregrin Tûk, Meriadoc Brandebuque, Samwise Gamgi, Passolargo, Gandalf o Cinzento, Gandalf o Branco, Sméagol, Déagol,
Gothmog, Lurtz, Uglúk, Grishnákh, Shagrat, Gorbag, Háma, Théodred,
Gamling, Beregond, Imrahil, Glóin, Óin, Bifur, Bofur, Dori,
Nori, Ori, Dáin Pé-de-Ferro, Azog, Bolg, Tauriel, Rei dos Goblins, Mestre da Cidade do Lago,
Ungoliant, Fëanor, Eärendil, Ilúvatar, Tulkas, Manwë, Círdan, Durin,
Balrog de Moria, Observador na Água, Velho Salgueiro-homem, Lobélia Sacola-Bolseiro, Cevado Carrapicho, Gaffer Gamgi, Povo Selvagem,
Haradrim, Orientais, Corsários de Umbar, Dúnedain, Istari, Maiar, Valar, Entesposas,
Crebain, Asfaloth, Três Anéis dos Elfos, Sete Anéis dos Anões, Nove Anéis dos Homens, Anel de Barahir, Narsil, Glamdring,
Orcrist, Machado de Gimli, Arco de Legolas, Capa élfica, Broche de Lórien, Corda élfica, Espelho de Galadriel, Livro Vermelho,
Erva-de-fumo, Cachimbo, Pés peludos, Segundo café da manhã, Festa de aniversário de Bilbo, Fogos de artifício de Gandalf, Batatas, Pedra Arken,
Mapa de Thorin, Porta secreta, Árvore Branca de Gondor, Silmarils, Terra dos Buques, Floresta Velha, Vau do Bruinen, Caradhras,
Rio Anduin, Rauros, Argonath, Amon Hen, Emyn Muil, Ithilien, Henneth Annûn, Senda dos Mortos,
Forte da Trombeta, Meduseld, Gorgoroth, Morannon, Khazad-dûm, Erebor, Valle, Cidade do Lago,
Valinor, Beleriand, Gondolin, Mar de Rhûn, Harad, Arnor, Angmar, Sammath Naur,
Uma Jornada Inesperada, A Desolação de Smaug, A Batalha dos Cinco Exércitos, Os Anéis de Poder, J. R. R. Tolkien, Peter Jackson, Elijah Wood, Ian McKellen,
Viggo Mortensen, Andy Serkis, Você não vai passar!, E minha espada!, Fujam seus tolos!`) },

  { id: 'pokemon', name: 'Pokémon', icon: 'lightning', words: list(`
Pikachu, Charizard, Bulbasaur, Squirtle, Charmander, Eevee, Snorlax, Mewtwo, Gengar, Jigglypuff,
Psyduck, Magikarp, Gyarados, Meowth, Onix, Lapras, Ditto, Dragonite, Togepi, Lucario,
Vaporeon, Machamp, Cubone, Mew, Ivysaur, Venusaur, Charmeleon, Wartortle, Blastoise, Caterpie,
Metapod, Butterfree, Weedle, Beedrill, Pidgey, Pidgeot, Rattata, Ekans, Arbok, Raichu,
Sandshrew, Nidoking, Nidoqueen, Clefairy, Vulpix, Ninetales, Zubat, Oddish, Vileplume, Diglett,
Dugtrio, Persian, Golduck, Mankey, Growlithe, Arcanine, Poliwag, Poliwhirl, Abra, Kadabra,
Alakazam, Machop, Bellsprout, Victreebel, Tentacool, Geodude, Golem, Ponyta, Rapidash, Slowpoke,
Slowbro, Magnemite, Farfetch'd, Doduo, Muk, Shellder, Gastly, Haunter, Drowzee, Krabby,
Voltorb, Electrode, Marowak, Hitmonlee, Hitmonchan, Lickitung, Koffing, Weezing, Rhydon, Chansey,
Kangaskhan, Horsea, Goldeen, Staryu, Starmie, Mr. Mime, Scyther, Jynx, Electabuzz, Magmar,
Tauros, Jolteon, Flareon, Porygon, Aerodactyl, Articuno, Zapdos, Moltres, Dratini, Chikorita,
Cyndaquil, Totodile, Umbreon, Espeon, Lugia, Ho-Oh, Rayquaza, Gardevoir, Greninja, Mimikyu,
Pidgeotto, Raticate, Spearow, Fearow, Sandslash, Nidoran, Nidorina, Nidorino,
Clefable, Wigglytuff, Golbat, Gloom, Paras, Parasect, Venonat, Venomoth,
Primeape, Poliwrath, Machoke, Weepinbell, Tentacruel, Graveler, Magneton, Dodrio,
Seel, Dewgong, Grimer, Cloyster, Hypno, Kingler, Exeggcute, Exeggutor,
Rhyhorn, Tangela, Seadra, Seaking, Pinsir, Omanyte, Omastar, Kabuto,
Kabutops, Dragonair, Bayleef, Meganium, Quilava, Typhlosion, Croconaw, Feraligatr,
Hoothoot, Noctowl, Ledyba, Spinarak, Crobat, Pichu, Cleffa, Togetic,
Mareep, Ampharos, Marill, Sudowoodo, Aipom, Wooper, Quagsire, Murkrow,
Slowking, Misdreavus, Unown, Wobbuffet, Steelix, Snubbull, Scizor, Heracross,
Sneasel, Teddiursa, Ursaring, Swinub, Corsola, Delibird, Skarmory, Houndoom,
Phanpy, Miltank, Blissey, Raikou, Entei, Suicune, Larvitar, Tyranitar,
Celebi, Treecko, Sceptile, Torchic, Blaziken, Mudkip, Swampert, Lotad,
Ludicolo, Ralts, Slaking, Sableye, Mawile, Aggron, Wailord, Torkoal,
Altaria, Absol, Milotic, Metagross, Salamence, Latias, Latios, Kyogre,
Groudon, Jirachi, Deoxys, Turtwig, Chimchar, Infernape, Piplup, Empoleon,
Bidoof, Luxray, Garchomp, Munchlax, Riolu, Leafeon, Glaceon, Dialga,
Palkia, Giratina, Darkrai, Arceus, Snivy, Tepig, Oshawott, Zorua,
Zoroark, Reshiram, Zekrom, Froakie, Chespin, Fennekin, Sylveon, Rowlet,
Litten, Popplio, Decidueye, Grookey, Scorbunny, Sobble, Corviknight, Dragapult,
Sprigatito, Fuecoco, Quaxly, Lechonk, Koraidon, Miraidon, Ash Ketchum, Misty,
Brock, Equipe Rocket, Jessie, James, Giovanni, Professor Carvalho, Gary Carvalho, Enfermeira Joy,
Policial Jenny, Pokébola, Masterball, Pokédex, Centro Pokémon, Líder de ginásio, Insígnia, Pedra do Trovão,
Doce Raro, Batalha Pokémon, Evolução, Pokémon Lendário, Kanto, Cidade de Pallet, Choque do Trovão, Lança-chamas,
Hiper Raio, Pokémon GO`) },

  // "palavra | dica": a dica aparece pequena, para quem está ajudando.
  { id: 'espiritismo', name: 'Espiritismo', icon: 'bird', words: ['Ave, Cristo! | Emmanuel', ...list(`
O Livro dos Espíritos | Allan Kardec, O Livro dos Médiuns | Allan Kardec, O Evangelho Segundo o Espiritismo | Allan Kardec, O Céu e o Inferno | Allan Kardec, A Gênese | Allan Kardec,
Obras Póstumas | Allan Kardec, Revista Espírita | Allan Kardec, O que é o Espiritismo | Allan Kardec, Viagem Espírita em 1862 | Allan Kardec, O Espiritismo em sua Expressão Mais Simples | Allan Kardec,

1857 | O Livro dos Espíritos, 1858 | Revista Espírita, 1859 | O que é o Espiritismo, 1861 | O Livro dos Médiuns, 1864 | O Evangelho Segundo o Espiritismo, 1865 | O Céu e o Inferno,
1868 | A Gênese, 1890 | Obras Póstumas, 1804 | Nascimento de Kardec, 1869 | Desencarne de Kardec, 18 de abril | Lançamento de O Livro dos Espíritos, 1944 | Nosso Lar,

Nosso Lar | André Luiz, Os Mensageiros | André Luiz, Missionários da Luz | André Luiz, Obreiros da Vida Eterna | André Luiz, No Mundo Maior | André Luiz,
Libertação | André Luiz, Entre a Terra e o Céu | André Luiz, Nos Domínios da Mediunidade | André Luiz, Ação e Reação | André Luiz, Evolução em Dois Mundos | André Luiz,
Mecanismos da Mediunidade | André Luiz, Sexo e Destino | André Luiz, E a Vida Continua... | André Luiz, Agenda Cristã | André Luiz, Conduta Espírita | André Luiz,
Desobsessão | André Luiz, Sinal Verde | André Luiz, Opinião Espírita | Emmanuel e André Luiz, Estude e Viva | Emmanuel e André Luiz, Sol nas Almas | André Luiz,
Respostas da Vida | André Luiz, Busca e Acharás | Emmanuel e André Luiz, Endereços da Paz | André Luiz, Apostilas da Vida | André Luiz, Cidade no Além | André Luiz e Lucius,

Há Dois Mil Anos | Emmanuel, Cinquenta Anos Depois | Emmanuel, Renúncia | Emmanuel, Paulo e Estêvão | Emmanuel,

Memórias de um Suicida | Yvonne Pereira, Nas Telas do Infinito | Yvonne Pereira, Amor e Ódio | Yvonne Pereira, A Tragédia de Santa Maria | Yvonne Pereira, Ressurreição e Vida | Yvonne Pereira,
Nas Voragens do Pecado | Yvonne Pereira, O Cavaleiro de Numiers | Yvonne Pereira, O Drama da Bretanha | Yvonne Pereira, Dramas da Obsessão | Yvonne Pereira, Devassando o Invisível | Yvonne Pereira,
Recordações da Mediunidade | Yvonne Pereira, Sublimação | Yvonne Pereira, A Família Espírita | Yvonne Pereira, À Luz do Consolador | Yvonne Pereira, Cânticos do Coração | Yvonne Pereira,
Contos Amigos | Yvonne Pereira, Evangelho aos Simples | Yvonne Pereira, As Três Revelações | Yvonne Pereira,

O Mundo que Eu Encontrei | Luiz Sérgio, Ninguém Está Sozinho | Luiz Sérgio, Driblando a Dor | Luiz Sérgio, Consciência | Luiz Sérgio, Mãos Estendidas | Luiz Sérgio,
Lírios Colhidos | Luiz Sérgio, Cascata de Luz | Luiz Sérgio, Amigo e Mestre | Luiz Sérgio, Cabana de Sonhos | Luiz Sérgio, Chama Eterna | Luiz Sérgio,
Dois Mundos Tão Meus | Luiz Sérgio, Deixe-me Viver | Luiz Sérgio, Eu Te Busco | Luiz Sérgio, Mais Além do Meu Olhar | Luiz Sérgio, Na Hora do Adeus | Luiz Sérgio,
Rios de Oração | Luiz Sérgio, Universo de Amor | Luiz Sérgio,

Allan Kardec, Chico Xavier, Bezerra de Menezes, Auta de Souza, Eurípedes Barsanulfo, André Luiz, Emmanuel, Joanna de Ângelis, Divaldo Franco, Meimei,
Scheilla, Irmão X, Humberto de Campos, Maria Dolores, Cairbar Schutel, Anália Franco, Batuíra, Bittencourt Sampaio, Jerônimo Mendonça, Yvonne do Amaral Pereira,
Zilda Gama, Waldo Vieira, Raul Teixeira, Herculano Pires, Deolindo Amorim, Leopoldo Machado, Teles de Menezes, Elias da Silva, José Petitinga, Manoel Philomeno de Miranda,
Jésus Gonçalves, Fred Figner, Leocádio Correia, Zé Arigó, Doutor Fritz, Peixotinho, Guillon Ribeiro, Corina Novelino, Carlos Torres Pastorino, Cornélio Pires,
Ismael Gomes Braga, Haroldo Dutra Dias, Léon Denis, Gabriel Delanne, Camille Flammarion, Ernesto Bozzano, William Crookes, Amélie Boudet, Irmãs Fox, Daniel Dunglas Home,
Alexandre Aksakof, Maria João de Deus, Fabiano de Cristo, Espírito de Verdade, Aura Celeste, Anjo Ismael, Hippolyte Rivail, Luiz Sérgio,

Centro espírita, Passe, Reencarnação, Perispírito, Médium, Psicografia, Evangelho no lar, Água fluidificada,
Umbral, Caridade, Livre-arbítrio, Lei de causa e efeito, Mesas girantes, Uberaba, Pedro Leopoldo, Federação Espírita Brasileira`)] },
];
