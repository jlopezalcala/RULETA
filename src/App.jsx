import { useState, useRef } from "react";

// --- CONSTANTS ---
const PERIODS_UI = [
  { id: "pre1980", label: "Pre 1980" },
  { id: "80s", label: "80s" },
  { id: "90s", label: "90s" },
  { id: "2000s", label: "2000s" },
  { id: "2010s", label: "2010s" },
  { id: "2020s", label: "2020s" },
];

const PERIOD_RANGES = {
  pre1980: [1900, 1979], "80s": [1980, 1989], "90s": [1990, 1999],
  "2000s": [2000, 2009], "2010s": [2010, 2019], "2020s": [2020, 2029],
};

const GENRES = [
  { id: 28, n: "Acción" }, { id: 12, n: "Aventura" }, { id: 16, n: "Animación" },
  { id: 35, n: "Comedia" }, { id: 80, n: "Crimen" },
  { id: 18, n: "Drama" }, { id: 14, n: "Fantasía" }, { id: 36, n: "Historia" },
  { id: 27, n: "Terror" }, { id: 9648, n: "Misterio" }, { id: 10749, n: "Romance" },
  { id: 878, n: "Sci-Fi" }, { id: 53, n: "Suspenso" }, { id: 37, n: "Western" },
];

const RATINGS = [
  { id: "good", label: "⭐ 7-8", desc: "Buenas", gte: 7, lte: 7.9 },
  { id: "great", label: "⭐ 8-9", desc: "Muy buenas", gte: 8, lte: 8.9 },
  { id: "excellent", label: "⭐ 9-10", desc: "Excelentes", gte: 9, lte: 10 },
];

// --- MOVIE DATABASE ---
const DB = [
// Pre-1980
{t:"The Godfather",ts:"El Padrino",y:1972,r:9.2,g:["Crimen","Drama"],d:"Francis Ford Coppola",a:"Marlon Brando",m:175,im:"tt0068646",ow:[{c:"Best Picture"},{c:"Best Actor",w:"Marlon Brando"},{c:"Best Adapted Screenplay"}],on:11},
{t:"The Godfather Part II",ts:"El Padrino II",y:1974,r:9.0,g:["Crimen","Drama"],d:"Francis Ford Coppola",a:"Al Pacino",m:202,im:"tt0071562",ow:[{c:"Best Picture"},{c:"Best Director",w:"Francis Ford Coppola"},{c:"Best Supporting Actor",w:"Robert De Niro"},{c:"Best Adapted Screenplay"},{c:"Best Art Direction"},{c:"Best Original Score"}],on:11},
{t:"12 Angry Men",ts:"12 Hombres en Pugna",y:1957,r:9.0,g:["Drama"],d:"Sidney Lumet",a:"Henry Fonda",m:96,im:"tt0050083",ow:[],on:3},
{t:"One Flew Over the Cuckoo's Nest",ts:"Atrapado Sin Salida",y:1975,r:8.7,g:["Drama"],d:"Milos Forman",a:"Jack Nicholson",m:133,im:"tt0073486",ow:[{c:"Best Picture"},{c:"Best Director",w:"Milos Forman"},{c:"Best Actor",w:"Jack Nicholson"},{c:"Best Actress",w:"Louise Fletcher"},{c:"Best Adapted Screenplay"}],on:9},
{t:"A Clockwork Orange",ts:"La Naranja Mecánica",y:1971,r:8.3,g:["Crimen","Sci-Fi","Drama"],d:"Stanley Kubrick",a:"Malcolm McDowell",m:136,im:"tt0066921",ow:[],on:4},
{t:"2001: A Space Odyssey",ts:"2001: Odisea del Espacio",y:1968,r:8.3,g:["Sci-Fi"],d:"Stanley Kubrick",a:"Keir Dullea",m:149,im:"tt0062622",ow:[{c:"Best Visual Effects"}],on:4},
{t:"Taxi Driver",ts:"Taxi Driver",y:1976,r:8.2,g:["Crimen","Drama"],d:"Martin Scorsese",a:"Robert De Niro",m:114,im:"tt0075314",ow:[],on:4},
{t:"Apocalypse Now",ts:"Apocalipsis Ahora",y:1979,r:8.4,g:["Drama","Bélica"],d:"Francis Ford Coppola",a:"Martin Sheen",m:147,im:"tt0078788",ow:[{c:"Best Cinematography"},{c:"Best Sound"}],on:8},
{t:"Chinatown",ts:"Chinatown",y:1974,r:8.2,g:["Misterio","Suspenso"],d:"Roman Polanski",a:"Jack Nicholson",m:130,im:"tt0071315",ow:[{c:"Best Original Screenplay",w:"Robert Towne"}],on:11},
{t:"Jaws",ts:"Tiburón",y:1975,r:8.1,g:["Suspenso","Aventura"],d:"Steven Spielberg",a:"Roy Scheider",m:124,im:"tt0073195",ow:[{c:"Best Film Editing"},{c:"Best Original Score"},{c:"Best Sound"}],on:4},
{t:"Alien",ts:"Alien: El Octavo Pasajero",y:1979,r:8.5,g:["Terror","Sci-Fi"],d:"Ridley Scott",a:"Sigourney Weaver",m:117,im:"tt0078748",ow:[{c:"Best Visual Effects"}],on:2},
{t:"The Exorcist",ts:"El Exorcista",y:1973,r:8.1,g:["Terror"],d:"William Friedkin",a:"Linda Blair",m:122,im:"tt0070047",ow:[{c:"Best Adapted Screenplay"},{c:"Best Sound"}],on:10},
{t:"Psycho",ts:"Psicosis",y:1960,r:8.5,g:["Terror","Misterio","Suspenso"],d:"Alfred Hitchcock",a:"Anthony Perkins",m:109,im:"tt0054215",ow:[],on:4},
{t:"Rear Window",ts:"La Ventana Indiscreta",y:1954,r:8.5,g:["Misterio","Suspenso"],d:"Alfred Hitchcock",a:"James Stewart",m:112,im:"tt0047396",ow:[],on:4},
{t:"Vertigo",ts:"Vértigo",y:1958,r:8.3,g:["Misterio","Romance","Suspenso"],d:"Alfred Hitchcock",a:"James Stewart",m:128,im:"tt0052357",ow:[],on:2},
{t:"The Good, the Bad and the Ugly",ts:"El Bueno, el Malo y el Feo",y:1966,r:8.8,g:["Western"],d:"Sergio Leone",a:"Clint Eastwood",m:178,im:"tt0060196",ow:[],on:0},
{t:"Sunset Boulevard",ts:"El Crepúsculo de los Dioses",y:1950,r:8.4,g:["Drama"],d:"Billy Wilder",a:"William Holden",m:110,im:"tt0043014",ow:[{c:"Best Story and Screenplay"},{c:"Best Art Direction"},{c:"Best Original Score"}],on:11},
{t:"Paths of Glory",ts:"La Patrulla Infernal",y:1957,r:8.4,g:["Drama","Bélica"],d:"Stanley Kubrick",a:"Kirk Douglas",m:88,im:"tt0050825",ow:[],on:0},
// 80s
{t:"Raiders of the Lost Ark",ts:"Los Cazadores del Arca Perdida",y:1981,r:8.4,g:["Acción","Aventura"],d:"Steven Spielberg",a:"Harrison Ford",m:115,im:"tt0082971",ow:[{c:"Best Art Direction"},{c:"Best Film Editing"},{c:"Best Sound"},{c:"Best Visual Effects"}],on:9},
{t:"The Shining",ts:"El Resplandor",y:1980,r:8.4,g:["Terror"],d:"Stanley Kubrick",a:"Jack Nicholson",m:146,im:"tt0081505",ow:[],on:0},
{t:"Blade Runner",ts:"Blade Runner",y:1982,r:8.1,g:["Sci-Fi","Suspenso"],d:"Ridley Scott",a:"Harrison Ford",m:117,im:"tt0083658",ow:[],on:2},
{t:"Back to the Future",ts:"Volver al Futuro",y:1985,r:8.5,g:["Aventura","Comedia","Sci-Fi"],d:"Robert Zemeckis",a:"Michael J. Fox",m:116,im:"tt0088763",ow:[{c:"Best Sound Effects Editing"}],on:4},
{t:"Die Hard",ts:"Duro de Matar",y:1988,r:8.2,g:["Acción","Suspenso"],d:"John McTiernan",a:"Bruce Willis",m:132,im:"tt0095016",ow:[],on:4},
{t:"Full Metal Jacket",ts:"Nacido Para Matar",y:1987,r:8.3,g:["Drama","Bélica"],d:"Stanley Kubrick",a:"Matthew Modine",m:116,im:"tt0093058",ow:[],on:1},
{t:"Stand by Me",ts:"Cuenta Conmigo",y:1986,r:8.1,g:["Aventura","Drama"],d:"Rob Reiner",a:"Wil Wheaton",m:89,im:"tt0092005",ow:[],on:1},
{t:"The Princess Bride",ts:"La Princesa Prometida",y:1987,r:8.0,g:["Aventura","Comedia","Fantasía","Romance"],d:"Rob Reiner",a:"Cary Elwes",m:98,im:"tt0093779",ow:[],on:1},
{t:"Amadeus",ts:"Amadeus",y:1984,r:8.4,g:["Drama","Historia"],d:"Milos Forman",a:"Tom Hulce",m:160,im:"tt0086879",ow:[{c:"Best Picture"},{c:"Best Director",w:"Milos Forman"},{c:"Best Actor",w:"F. Murray Abraham"},{c:"Best Adapted Screenplay"},{c:"Best Art Direction"},{c:"Best Costume Design"},{c:"Best Makeup"},{c:"Best Sound"}],on:11},
{t:"Raging Bull",ts:"Toro Salvaje",y:1980,r:8.2,g:["Drama"],d:"Martin Scorsese",a:"Robert De Niro",m:129,im:"tt0081398",ow:[{c:"Best Actor",w:"Robert De Niro"},{c:"Best Film Editing"}],on:8},
{t:"Platoon",ts:"Pelotón",y:1986,r:8.1,g:["Drama","Bélica"],d:"Oliver Stone",a:"Charlie Sheen",m:120,im:"tt0091763",ow:[{c:"Best Picture"},{c:"Best Director",w:"Oliver Stone"},{c:"Best Film Editing"},{c:"Best Sound"}],on:8},
{t:"E.T. the Extra-Terrestrial",ts:"E.T. El Extraterrestre",y:1982,r:7.9,g:["Aventura","Fantasía","Sci-Fi"],d:"Steven Spielberg",a:"Henry Thomas",m:115,im:"tt0083866",ow:[{c:"Best Original Score"},{c:"Best Sound"},{c:"Best Sound Effects Editing"},{c:"Best Visual Effects"}],on:9},
{t:"Scarface",ts:"Caracortada",y:1983,r:8.3,g:["Crimen","Drama"],d:"Brian De Palma",a:"Al Pacino",m:170,im:"tt0086250",ow:[],on:0},
{t:"The Breakfast Club",ts:"El Club de los Cinco",y:1985,r:7.8,g:["Comedia","Drama"],d:"John Hughes",a:"Emilio Estevez",m:97,im:"tt0088847",ow:[],on:0},
{t:"Rain Man",ts:"Rain Man",y:1988,r:8.0,g:["Drama"],d:"Barry Levinson",a:"Dustin Hoffman",m:133,im:"tt0095953",ow:[{c:"Best Picture"},{c:"Best Director",w:"Barry Levinson"},{c:"Best Actor",w:"Dustin Hoffman"},{c:"Best Original Screenplay"}],on:8},
{t:"Cinema Paradiso",ts:"Cinema Paradiso",y:1988,r:8.5,g:["Drama","Romance"],d:"Giuseppe Tornatore",a:"Philippe Noiret",m:155,im:"tt0095765",ow:[{c:"Best Foreign Language Film"}],on:1},
{t:"When Harry Met Sally...",ts:"Cuando Harry Conoció a Sally",y:1989,r:7.7,g:["Comedia","Romance"],d:"Rob Reiner",a:"Billy Crystal",m:95,im:"tt0098635",ow:[],on:1},
{t:"Batman",ts:"Batman",y:1989,r:7.5,g:["Acción","Aventura"],d:"Tim Burton",a:"Michael Keaton",m:126,im:"tt0096895",ow:[{c:"Best Art Direction"}],on:1},
// 90s
{t:"The Shawshank Redemption",ts:"Sueño de Libertad",y:1994,r:9.3,g:["Drama"],d:"Frank Darabont",a:"Tim Robbins",m:142,im:"tt0111161",ow:[],on:7},
{t:"Schindler's List",ts:"La Lista de Schindler",y:1993,r:9.0,g:["Drama","Historia"],d:"Steven Spielberg",a:"Liam Neeson",m:195,im:"tt0108052",ow:[{c:"Best Picture"},{c:"Best Director",w:"Steven Spielberg"},{c:"Best Adapted Screenplay"},{c:"Best Original Score"},{c:"Best Cinematography"},{c:"Best Art Direction"},{c:"Best Film Editing"}],on:12},
{t:"Pulp Fiction",ts:"Tiempos Violentos",y:1994,r:8.9,g:["Crimen","Drama"],d:"Quentin Tarantino",a:"John Travolta",m:154,im:"tt0110912",ow:[{c:"Best Original Screenplay"}],on:7},
{t:"Forrest Gump",ts:"Forrest Gump",y:1994,r:8.8,g:["Drama","Romance"],d:"Robert Zemeckis",a:"Tom Hanks",m:142,im:"tt0109830",ow:[{c:"Best Picture"},{c:"Best Director",w:"Robert Zemeckis"},{c:"Best Actor",w:"Tom Hanks"},{c:"Best Adapted Screenplay"},{c:"Best Film Editing"},{c:"Best Visual Effects"}],on:13},
{t:"Fight Club",ts:"El Club de la Pelea",y:1999,r:8.8,g:["Drama"],d:"David Fincher",a:"Brad Pitt",m:139,im:"tt0137523",ow:[],on:1},
{t:"The Matrix",ts:"Matrix",y:1999,r:8.7,g:["Acción","Sci-Fi"],d:"Lana & Lilly Wachowski",a:"Keanu Reeves",m:136,im:"tt0133093",ow:[{c:"Best Film Editing"},{c:"Best Sound"},{c:"Best Sound Effects Editing"},{c:"Best Visual Effects"}],on:4},
{t:"Goodfellas",ts:"Buenos Muchachos",y:1990,r:8.7,g:["Crimen","Drama"],d:"Martin Scorsese",a:"Robert De Niro",m:146,im:"tt0099685",ow:[{c:"Best Supporting Actor",w:"Joe Pesci"}],on:6},
{t:"Se7en",ts:"Pecados Capitales",y:1995,r:8.6,g:["Crimen","Misterio","Suspenso"],d:"David Fincher",a:"Brad Pitt",m:127,im:"tt0114369",ow:[],on:1},
{t:"The Silence of the Lambs",ts:"El Silencio de los Inocentes",y:1991,r:8.6,g:["Crimen","Suspenso","Terror"],d:"Jonathan Demme",a:"Jodie Foster",m:118,im:"tt0102926",ow:[{c:"Best Picture"},{c:"Best Director",w:"Jonathan Demme"},{c:"Best Actor",w:"Anthony Hopkins"},{c:"Best Actress",w:"Jodie Foster"},{c:"Best Adapted Screenplay"}],on:7},
{t:"Saving Private Ryan",ts:"Rescatando al Soldado Ryan",y:1998,r:8.6,g:["Drama","Bélica"],d:"Steven Spielberg",a:"Tom Hanks",m:169,im:"tt0120815",ow:[{c:"Best Director",w:"Steven Spielberg"},{c:"Best Cinematography"},{c:"Best Film Editing"},{c:"Best Sound"},{c:"Best Sound Effects Editing"}],on:11},
{t:"The Usual Suspects",ts:"Los Sospechosos de Siempre",y:1995,r:8.5,g:["Crimen","Misterio","Suspenso"],d:"Bryan Singer",a:"Kevin Spacey",m:106,im:"tt0114814",ow:[{c:"Best Supporting Actor",w:"Kevin Spacey"},{c:"Best Original Screenplay"}],on:2},
{t:"American Beauty",ts:"Belleza Americana",y:1999,r:8.4,g:["Drama"],d:"Sam Mendes",a:"Kevin Spacey",m:122,im:"tt0169547",ow:[{c:"Best Picture"},{c:"Best Director",w:"Sam Mendes"},{c:"Best Actor",w:"Kevin Spacey"},{c:"Best Original Screenplay"},{c:"Best Cinematography"}],on:8},
{t:"The Sixth Sense",ts:"Sexto Sentido",y:1999,r:8.2,g:["Misterio","Suspenso"],d:"M. Night Shyamalan",a:"Bruce Willis",m:107,im:"tt0167404",ow:[],on:6},
{t:"Fargo",ts:"Fargo",y:1996,r:8.1,g:["Crimen","Drama"],d:"Joel Coen",a:"Frances McDormand",m:98,im:"tt0116282",ow:[{c:"Best Actress",w:"Frances McDormand"},{c:"Best Original Screenplay"}],on:7},
{t:"The Big Lebowski",ts:"El Gran Lebowski",y:1998,r:8.1,g:["Comedia","Crimen"],d:"Joel Coen",a:"Jeff Bridges",m:117,im:"tt0118715",ow:[],on:0},
{t:"Good Will Hunting",ts:"En Busca del Destino",y:1997,r:8.3,g:["Drama"],d:"Gus Van Sant",a:"Matt Damon",m:126,im:"tt0119217",ow:[{c:"Best Supporting Actor",w:"Robin Williams"},{c:"Best Original Screenplay"}],on:9},
{t:"L.A. Confidential",ts:"Los Ángeles al Desnudo",y:1997,r:8.2,g:["Crimen","Misterio"],d:"Curtis Hanson",a:"Kevin Spacey",m:138,im:"tt0119488",ow:[{c:"Best Supporting Actress",w:"Kim Basinger"},{c:"Best Adapted Screenplay"}],on:9},
{t:"The Truman Show",ts:"El Show de Truman",y:1998,r:8.2,g:["Comedia","Drama"],d:"Peter Weir",a:"Jim Carrey",m:103,im:"tt0120382",ow:[],on:3},
{t:"Heat",ts:"Fuego Contra Fuego",y:1995,r:8.3,g:["Acción","Crimen","Drama"],d:"Michael Mann",a:"Al Pacino",m:170,im:"tt0113277",ow:[],on:0},
{t:"Trainspotting",ts:"Trainspotting",y:1996,r:8.1,g:["Drama"],d:"Danny Boyle",a:"Ewan McGregor",m:93,im:"tt0117951",ow:[],on:1},
{t:"Leon: The Professional",ts:"El Perfecto Asesino",y:1994,r:8.5,g:["Acción","Crimen","Drama"],d:"Luc Besson",a:"Jean Reno",m:110,im:"tt0110413",ow:[],on:0},
{t:"Braveheart",ts:"Corazón Valiente",y:1995,r:8.4,g:["Drama","Historia","Bélica"],d:"Mel Gibson",a:"Mel Gibson",m:178,im:"tt0112573",ow:[{c:"Best Picture"},{c:"Best Director",w:"Mel Gibson"},{c:"Best Cinematography"},{c:"Best Makeup"},{c:"Best Sound Effects Editing"}],on:10},
{t:"Titanic",ts:"Titanic",y:1997,r:7.9,g:["Drama","Romance"],d:"James Cameron",a:"Leonardo DiCaprio",m:194,im:"tt0120338",ow:[{c:"Best Picture"},{c:"Best Director",w:"James Cameron"},{c:"Best Cinematography"},{c:"Best Film Editing"},{c:"Best Original Score"},{c:"Best Original Song"},{c:"Best Art Direction"},{c:"Best Costume Design"},{c:"Best Sound"},{c:"Best Sound Effects Editing"},{c:"Best Visual Effects"}],on:14},
{t:"American History X",ts:"América X",y:1998,r:8.5,g:["Crimen","Drama"],d:"Tony Kaye",a:"Edward Norton",m:119,im:"tt0120586",ow:[],on:1},
{t:"The Green Mile",ts:"Milagros Inesperados",y:1999,r:8.6,g:["Crimen","Drama","Fantasía"],d:"Frank Darabont",a:"Tom Hanks",m:189,im:"tt0120689",ow:[],on:4},
{t:"Toy Story",ts:"Toy Story",y:1995,r:8.3,g:["Animación","Aventura","Comedia"],d:"John Lasseter",a:"Tom Hanks",m:81,im:"tt0114709",ow:[],on:3},
{t:"Life Is Beautiful",ts:"La Vida Es Bella",y:1997,r:8.6,g:["Comedia","Drama","Romance"],d:"Roberto Benigni",a:"Roberto Benigni",m:116,im:"tt0118799",ow:[{c:"Best Actor",w:"Roberto Benigni"},{c:"Best Foreign Language Film"},{c:"Best Original Score"}],on:7},
{t:"The Thin Red Line",ts:"La Delgada Línea Roja",y:1998,r:7.6,g:["Drama","Bélica"],d:"Terrence Malick",a:"Jim Caviezel",m:170,im:"tt0120863",ow:[],on:7},
{t:"Eyes Wide Shut",ts:"Ojos Bien Cerrados",y:1999,r:7.5,g:["Drama","Misterio","Suspenso"],d:"Stanley Kubrick",a:"Tom Cruise",m:159,im:"tt0120663",ow:[],on:0},
{t:"The Fifth Element",ts:"El Quinto Elemento",y:1997,r:7.7,g:["Acción","Sci-Fi"],d:"Luc Besson",a:"Bruce Willis",m:126,im:"tt0119116",ow:[],on:1},
// 2000s
{t:"The Lord of the Rings: The Return of the King",ts:"El Señor de los Anillos: El Retorno del Rey",y:2003,r:9.0,g:["Aventura","Fantasía","Drama"],d:"Peter Jackson",a:"Elijah Wood",m:201,im:"tt0167260",ow:[{c:"Best Picture"},{c:"Best Director",w:"Peter Jackson"},{c:"Best Adapted Screenplay"},{c:"Best Film Editing"},{c:"Best Art Direction"},{c:"Best Costume Design"},{c:"Best Makeup"},{c:"Best Original Score"},{c:"Best Original Song"},{c:"Best Sound Mixing"},{c:"Best Visual Effects"}],on:11},
{t:"The Lord of the Rings: The Fellowship of the Ring",ts:"El Señor de los Anillos: La Comunidad del Anillo",y:2001,r:8.9,g:["Aventura","Fantasía","Drama"],d:"Peter Jackson",a:"Elijah Wood",m:178,im:"tt0120737",ow:[{c:"Best Cinematography"},{c:"Best Makeup"},{c:"Best Original Score"},{c:"Best Visual Effects"}],on:13},
{t:"The Lord of the Rings: The Two Towers",ts:"El Señor de los Anillos: Las Dos Torres",y:2002,r:8.8,g:["Aventura","Fantasía","Drama"],d:"Peter Jackson",a:"Elijah Wood",m:179,im:"tt0167261",ow:[{c:"Best Sound Editing"},{c:"Best Visual Effects"}],on:6},
{t:"The Dark Knight",ts:"Batman: El Caballero de la Noche",y:2008,r:9.0,g:["Acción","Crimen","Drama"],d:"Christopher Nolan",a:"Christian Bale",m:152,im:"tt0468569",ow:[{c:"Best Supporting Actor",w:"Heath Ledger"},{c:"Best Sound Editing"}],on:8},
{t:"Gladiator",ts:"Gladiador",y:2000,r:8.5,g:["Acción","Aventura","Drama"],d:"Ridley Scott",a:"Russell Crowe",m:155,im:"tt0172495",ow:[{c:"Best Picture"},{c:"Best Actor",w:"Russell Crowe"},{c:"Best Costume Design"},{c:"Best Sound"},{c:"Best Visual Effects"}],on:12},
{t:"Memento",ts:"Memento",y:2000,r:8.4,g:["Misterio","Suspenso"],d:"Christopher Nolan",a:"Guy Pearce",m:113,im:"tt0209144",ow:[],on:2},
{t:"City of God",ts:"Ciudad de Dios",y:2002,r:8.6,g:["Crimen","Drama"],d:"Fernando Meirelles",a:"Alexandre Rodrigues",m:130,im:"tt0317248",ow:[],on:4},
{t:"The Departed",ts:"Los Infiltrados",y:2006,r:8.5,g:["Crimen","Drama","Suspenso"],d:"Martin Scorsese",a:"Leonardo DiCaprio",m:151,im:"tt0407887",ow:[{c:"Best Picture"},{c:"Best Director",w:"Martin Scorsese"},{c:"Best Adapted Screenplay"},{c:"Best Film Editing"}],on:5},
{t:"No Country for Old Men",ts:"Sin Lugar Para los Débiles",y:2007,r:8.2,g:["Crimen","Drama","Suspenso"],d:"Joel & Ethan Coen",a:"Javier Bardem",m:122,im:"tt0477348",ow:[{c:"Best Picture"},{c:"Best Director"},{c:"Best Supporting Actor",w:"Javier Bardem"},{c:"Best Adapted Screenplay"}],on:8},
{t:"Eternal Sunshine of the Spotless Mind",ts:"Eterno Resplandor de una Mente sin Recuerdos",y:2004,r:8.3,g:["Drama","Romance","Sci-Fi"],d:"Michel Gondry",a:"Jim Carrey",m:108,im:"tt0338013",ow:[{c:"Best Original Screenplay"}],on:2},
{t:"Spirited Away",ts:"El Viaje de Chihiro",y:2001,r:8.6,g:["Animación","Aventura","Fantasía"],d:"Hayao Miyazaki",a:"Rumi Hiiragi",m:125,im:"tt0245429",ow:[{c:"Best Animated Feature"}],on:1},
{t:"Amélie",ts:"Amélie",y:2001,r:8.3,g:["Comedia","Romance"],d:"Jean-Pierre Jeunet",a:"Audrey Tautou",m:122,im:"tt0211915",ow:[],on:5},
{t:"Kill Bill: Vol. 1",ts:"Kill Bill: Vol. 1",y:2003,r:8.2,g:["Acción","Crimen"],d:"Quentin Tarantino",a:"Uma Thurman",m:111,im:"tt0266697",ow:[],on:0},
{t:"Inglourious Basterds",ts:"Bastardos Sin Gloria",y:2009,r:8.4,g:["Aventura","Drama","Bélica"],d:"Quentin Tarantino",a:"Brad Pitt",m:153,im:"tt0361748",ow:[{c:"Best Supporting Actor",w:"Christoph Waltz"}],on:8},
{t:"The Prestige",ts:"El Gran Truco",y:2006,r:8.5,g:["Drama","Misterio","Suspenso"],d:"Christopher Nolan",a:"Christian Bale",m:130,im:"tt0482571",ow:[],on:2},
{t:"There Will Be Blood",ts:"Petróleo Sangriento",y:2007,r:8.2,g:["Drama"],d:"Paul Thomas Anderson",a:"Daniel Day-Lewis",m:158,im:"tt0469494",ow:[{c:"Best Actor",w:"Daniel Day-Lewis"},{c:"Best Cinematography"}],on:8},
{t:"WALL·E",ts:"WALL·E",y:2008,r:8.4,g:["Animación","Aventura","Sci-Fi"],d:"Andrew Stanton",a:"Ben Burtt",m:98,im:"tt0910970",ow:[{c:"Best Animated Feature"}],on:6},
{t:"Up",ts:"Up: Una Aventura de Altura",y:2009,r:8.3,g:["Animación","Aventura","Comedia"],d:"Pete Docter",a:"Ed Asner",m:96,im:"tt1049413",ow:[{c:"Best Animated Feature"},{c:"Best Original Score"}],on:5},
{t:"Slumdog Millionaire",ts:"¿Quién Quiere Ser Millonario?",y:2008,r:8.0,g:["Drama","Romance"],d:"Danny Boyle",a:"Dev Patel",m:120,im:"tt1010048",ow:[{c:"Best Picture"},{c:"Best Director",w:"Danny Boyle"},{c:"Best Adapted Screenplay"},{c:"Best Cinematography"},{c:"Best Film Editing"},{c:"Best Original Score"},{c:"Best Original Song"},{c:"Best Sound Mixing"}],on:10},
{t:"The Pianist",ts:"El Pianista",y:2002,r:8.5,g:["Drama","Historia"],d:"Roman Polanski",a:"Adrien Brody",m:150,im:"tt0253474",ow:[{c:"Best Director",w:"Roman Polanski"},{c:"Best Actor",w:"Adrien Brody"},{c:"Best Adapted Screenplay"}],on:7},
{t:"Requiem for a Dream",ts:"Réquiem por un Sueño",y:2000,r:8.3,g:["Drama"],d:"Darren Aronofsky",a:"Ellen Burstyn",m:102,im:"tt0180093",ow:[],on:1},
{t:"Pan's Labyrinth",ts:"El Laberinto del Fauno",y:2006,r:8.2,g:["Drama","Fantasía","Bélica"],d:"Guillermo del Toro",a:"Ivana Baquero",m:118,im:"tt0457430",ow:[{c:"Best Cinematography"},{c:"Best Art Direction"},{c:"Best Makeup"}],on:6},
{t:"Catch Me If You Can",ts:"Atrápame Si Puedes",y:2002,r:8.1,g:["Crimen","Drama"],d:"Steven Spielberg",a:"Leonardo DiCaprio",m:141,im:"tt0264464",ow:[],on:2},
{t:"Lost in Translation",ts:"Perdidos en Tokio",y:2003,r:7.7,g:["Comedia","Drama","Romance"],d:"Sofia Coppola",a:"Bill Murray",m:102,im:"tt0335266",ow:[{c:"Best Original Screenplay"}],on:4},
{t:"The Bourne Identity",ts:"La Identidad Desconocida",y:2002,r:7.9,g:["Acción","Misterio","Suspenso"],d:"Doug Liman",a:"Matt Damon",m:119,im:"tt0258463",ow:[],on:0},
{t:"Million Dollar Baby",ts:"Golpes del Destino",y:2004,r:8.1,g:["Drama"],d:"Clint Eastwood",a:"Hilary Swank",m:132,im:"tt0405159",ow:[{c:"Best Picture"},{c:"Best Director",w:"Clint Eastwood"},{c:"Best Actress",w:"Hilary Swank"},{c:"Best Supporting Actor",w:"Morgan Freeman"}],on:7},
{t:"Oldboy",ts:"Oldboy",y:2003,r:8.4,g:["Acción","Drama","Misterio"],d:"Park Chan-wook",a:"Choi Min-sik",m:120,im:"tt0364569",ow:[],on:0},
{t:"Batman Begins",ts:"Batman Inicia",y:2005,r:8.2,g:["Acción","Aventura"],d:"Christopher Nolan",a:"Christian Bale",m:140,im:"tt0372784",ow:[],on:1},
{t:"V for Vendetta",ts:"V de Venganza",y:2005,r:8.2,g:["Acción","Drama","Suspenso"],d:"James McTeigue",a:"Natalie Portman",m:132,im:"tt0434409",ow:[],on:0},
{t:"Into the Wild",ts:"Hacia Rutas Salvajes",y:2007,r:8.1,g:["Aventura","Drama"],d:"Sean Penn",a:"Emile Hirsch",m:148,im:"tt0758758",ow:[],on:2},
{t:"Ratatouille",ts:"Ratatouille",y:2007,r:8.1,g:["Animación","Comedia"],d:"Brad Bird",a:"Patton Oswalt",m:111,im:"tt0382932",ow:[{c:"Best Animated Feature"}],on:5},
// 2010s
{t:"Inception",ts:"El Origen",y:2010,r:8.8,g:["Acción","Aventura","Sci-Fi"],d:"Christopher Nolan",a:"Leonardo DiCaprio",m:148,im:"tt1375666",ow:[{c:"Best Cinematography"},{c:"Best Sound Mixing"},{c:"Best Sound Editing"},{c:"Best Visual Effects"}],on:8},
{t:"Interstellar",ts:"Interestelar",y:2014,r:8.7,g:["Aventura","Drama","Sci-Fi"],d:"Christopher Nolan",a:"Matthew McConaughey",m:169,im:"tt0816692",ow:[{c:"Best Visual Effects"}],on:5},
{t:"Parasite",ts:"Parásitos",y:2019,r:8.5,g:["Comedia","Drama","Suspenso"],d:"Bong Joon-ho",a:"Song Kang-ho",m:132,im:"tt6751668",ow:[{c:"Best Picture"},{c:"Best Director",w:"Bong Joon-ho"},{c:"Best Original Screenplay"},{c:"Best International Feature Film"}],on:6},
{t:"Whiplash",ts:"Whiplash",y:2014,r:8.5,g:["Drama"],d:"Damien Chazelle",a:"Miles Teller",m:106,im:"tt2582802",ow:[{c:"Best Supporting Actor",w:"J.K. Simmons"},{c:"Best Film Editing"},{c:"Best Sound Mixing"}],on:5},
{t:"The Wolf of Wall Street",ts:"El Lobo de Wall Street",y:2013,r:8.2,g:["Comedia","Crimen","Drama"],d:"Martin Scorsese",a:"Leonardo DiCaprio",m:180,im:"tt0993846",ow:[],on:5},
{t:"Django Unchained",ts:"Django Sin Cadenas",y:2012,r:8.5,g:["Drama","Western"],d:"Quentin Tarantino",a:"Jamie Foxx",m:165,im:"tt1853728",ow:[{c:"Best Original Screenplay"},{c:"Best Supporting Actor",w:"Christoph Waltz"}],on:5},
{t:"The Grand Budapest Hotel",ts:"El Gran Hotel Budapest",y:2014,r:8.1,g:["Aventura","Comedia","Crimen"],d:"Wes Anderson",a:"Ralph Fiennes",m:99,im:"tt2278388",ow:[{c:"Best Original Score"},{c:"Best Production Design"},{c:"Best Costume Design"},{c:"Best Makeup and Hairstyling"}],on:9},
{t:"Mad Max: Fury Road",ts:"Mad Max: Furia en el Camino",y:2015,r:8.1,g:["Acción","Aventura","Sci-Fi"],d:"George Miller",a:"Tom Hardy",m:120,im:"tt1392190",ow:[{c:"Best Film Editing"},{c:"Best Costume Design"},{c:"Best Production Design"},{c:"Best Makeup and Hairstyling"},{c:"Best Sound Editing"},{c:"Best Sound Mixing"}],on:10},
{t:"The Social Network",ts:"La Red Social",y:2010,r:7.8,g:["Drama"],d:"David Fincher",a:"Jesse Eisenberg",m:120,im:"tt1285016",ow:[{c:"Best Adapted Screenplay"},{c:"Best Original Score"},{c:"Best Film Editing"}],on:8},
{t:"Coco",ts:"Coco",y:2017,r:8.4,g:["Animación","Aventura","Comedia"],d:"Lee Unkrich",a:"Anthony Gonzalez",m:105,im:"tt2380307",ow:[{c:"Best Animated Feature"},{c:"Best Original Song"}],on:2},
{t:"Spider-Man: Into the Spider-Verse",ts:"Spider-Man: Un Nuevo Universo",y:2018,r:8.4,g:["Animación","Acción","Aventura"],d:"Bob Persichetti",a:"Shameik Moore",m:117,im:"tt4633694",ow:[{c:"Best Animated Feature"}],on:1},
{t:"Joker",ts:"Guasón",y:2019,r:8.4,g:["Crimen","Drama","Suspenso"],d:"Todd Phillips",a:"Joaquin Phoenix",m:122,im:"tt7286456",ow:[{c:"Best Actor",w:"Joaquin Phoenix"},{c:"Best Original Score"}],on:11},
{t:"1917",ts:"1917",y:2019,r:8.2,g:["Drama","Bélica"],d:"Sam Mendes",a:"George MacKay",m:119,im:"tt8579674",ow:[{c:"Best Cinematography"},{c:"Best Sound Mixing"},{c:"Best Visual Effects"}],on:10},
{t:"Get Out",ts:"¡Huye!",y:2017,r:7.8,g:["Terror","Misterio","Suspenso"],d:"Jordan Peele",a:"Daniel Kaluuya",m:104,im:"tt5052448",ow:[{c:"Best Original Screenplay"}],on:4},
{t:"La La Land",ts:"La La Land",y:2016,r:8.0,g:["Comedia","Drama","Romance"],d:"Damien Chazelle",a:"Ryan Gosling",m:128,im:"tt3783958",ow:[{c:"Best Director",w:"Damien Chazelle"},{c:"Best Actress",w:"Emma Stone"},{c:"Best Cinematography"},{c:"Best Original Score"},{c:"Best Original Song"},{c:"Best Production Design"}],on:14},
{t:"The Revenant",ts:"El Renacido",y:2015,r:8.0,g:["Acción","Aventura","Drama"],d:"Alejandro G. Iñárritu",a:"Leonardo DiCaprio",m:156,im:"tt1663202",ow:[{c:"Best Director",w:"Alejandro G. Iñárritu"},{c:"Best Actor",w:"Leonardo DiCaprio"},{c:"Best Cinematography"}],on:12},
{t:"Blade Runner 2049",ts:"Blade Runner 2049",y:2017,r:8.0,g:["Sci-Fi","Suspenso","Drama"],d:"Denis Villeneuve",a:"Ryan Gosling",m:164,im:"tt1856101",ow:[{c:"Best Cinematography"},{c:"Best Visual Effects"}],on:5},
{t:"Arrival",ts:"La Llegada",y:2016,r:7.9,g:["Drama","Sci-Fi"],d:"Denis Villeneuve",a:"Amy Adams",m:116,im:"tt2543164",ow:[{c:"Best Sound Editing"}],on:8},
{t:"Birdman",ts:"Birdman",y:2014,r:7.7,g:["Comedia","Drama"],d:"Alejandro G. Iñárritu",a:"Michael Keaton",m:119,im:"tt2562232",ow:[{c:"Best Picture"},{c:"Best Director",w:"Alejandro G. Iñárritu"},{c:"Best Original Screenplay"},{c:"Best Cinematography"}],on:9},
{t:"12 Years a Slave",ts:"12 Años de Esclavitud",y:2013,r:8.1,g:["Drama","Historia"],d:"Steve McQueen",a:"Chiwetel Ejiofor",m:134,im:"tt2024544",ow:[{c:"Best Picture"},{c:"Best Supporting Actress",w:"Lupita Nyong'o"},{c:"Best Adapted Screenplay"}],on:9},
{t:"Gone Girl",ts:"Perdida",y:2014,r:8.1,g:["Drama","Misterio","Suspenso"],d:"David Fincher",a:"Ben Affleck",m:149,im:"tt2267998",ow:[],on:1},
{t:"Shutter Island",ts:"La Isla Siniestra",y:2010,r:8.2,g:["Misterio","Suspenso"],d:"Martin Scorsese",a:"Leonardo DiCaprio",m:138,im:"tt1130884",ow:[],on:0},
{t:"The Intouchables",ts:"Amigos Intocables",y:2011,r:8.5,g:["Comedia","Drama"],d:"Olivier Nakache",a:"François Cluzet",m:112,im:"tt1675434",ow:[],on:0},
{t:"Inside Out",ts:"Intensamente",y:2015,r:8.1,g:["Animación","Aventura","Comedia"],d:"Pete Docter",a:"Amy Poehler",m:95,im:"tt2096673",ow:[{c:"Best Animated Feature"}],on:2},
{t:"Moonlight",ts:"Luz de Luna",y:2016,r:7.4,g:["Drama"],d:"Barry Jenkins",a:"Mahershala Ali",m:111,im:"tt4975722",ow:[{c:"Best Picture"},{c:"Best Supporting Actor",w:"Mahershala Ali"},{c:"Best Adapted Screenplay"}],on:8},
{t:"Three Billboards Outside Ebbing, Missouri",ts:"Tres Anuncios por un Crimen",y:2017,r:8.1,g:["Crimen","Drama"],d:"Martin McDonagh",a:"Frances McDormand",m:115,im:"tt5027774",ow:[{c:"Best Actress",w:"Frances McDormand"},{c:"Best Supporting Actor",w:"Sam Rockwell"}],on:7},
{t:"Her",ts:"Ella",y:2013,r:8.0,g:["Drama","Romance","Sci-Fi"],d:"Spike Jonze",a:"Joaquin Phoenix",m:126,im:"tt1798709",ow:[{c:"Best Original Screenplay"}],on:5},
{t:"Dunkirk",ts:"Dunkerque",y:2017,r:7.8,g:["Acción","Drama","Bélica"],d:"Christopher Nolan",a:"Fionn Whitehead",m:106,im:"tt5013056",ow:[{c:"Best Film Editing"},{c:"Best Sound Editing"},{c:"Best Sound Mixing"}],on:8},
{t:"Nightcrawler",ts:"Primicia Mortal",y:2014,r:7.9,g:["Crimen","Drama","Suspenso"],d:"Dan Gilroy",a:"Jake Gyllenhaal",m:117,im:"tt2872718",ow:[],on:1},
{t:"Spotlight",ts:"En Primera Plana",y:2015,r:8.1,g:["Crimen","Drama"],d:"Tom McCarthy",a:"Michael Keaton",m:129,im:"tt1895587",ow:[{c:"Best Picture"},{c:"Best Original Screenplay"}],on:6},
{t:"Jojo Rabbit",ts:"Jojo Rabbit",y:2019,r:7.9,g:["Comedia","Drama","Bélica"],d:"Taika Waititi",a:"Roman Griffin Davis",m:108,im:"tt2584384",ow:[{c:"Best Adapted Screenplay"}],on:6},
{t:"Once Upon a Time in Hollywood",ts:"Había una Vez en Hollywood",y:2019,r:7.6,g:["Comedia","Drama"],d:"Quentin Tarantino",a:"Leonardo DiCaprio",m:161,im:"tt7131622",ow:[{c:"Best Supporting Actor",w:"Brad Pitt"},{c:"Best Production Design"}],on:10},
{t:"Marriage Story",ts:"Historia de un Matrimonio",y:2019,r:7.9,g:["Drama","Romance"],d:"Noah Baumbach",a:"Scarlett Johansson",m:137,im:"tt7653254",ow:[{c:"Best Supporting Actress",w:"Laura Dern"}],on:6},
{t:"A Separation",ts:"Una Separación",y:2011,r:8.3,g:["Drama"],d:"Asghar Farhadi",a:"Payman Maadi",m:123,im:"tt1832382",ow:[{c:"Best Foreign Language Film"}],on:2},
{t:"The Hunt",ts:"La Cacería",y:2012,r:8.3,g:["Drama"],d:"Thomas Vinterberg",a:"Mads Mikkelsen",m:115,im:"tt2106476",ow:[],on:0},
{t:"Prisoners",ts:"Prisioneros",y:2013,r:8.1,g:["Crimen","Drama","Misterio","Suspenso"],d:"Denis Villeneuve",a:"Hugh Jackman",m:153,im:"tt1392214",ow:[],on:1},
{t:"Bohemian Rhapsody",ts:"Bohemian Rhapsody",y:2018,r:7.9,g:["Drama"],d:"Bryan Singer",a:"Rami Malek",m:134,im:"tt1727824",ow:[{c:"Best Actor",w:"Rami Malek"},{c:"Best Film Editing"},{c:"Best Sound Editing"},{c:"Best Sound Mixing"}],on:5},
{t:"The Shape of Water",ts:"La Forma del Agua",y:2017,r:7.3,g:["Drama","Fantasía","Romance"],d:"Guillermo del Toro",a:"Sally Hawkins",m:123,im:"tt5580390",ow:[{c:"Best Picture"},{c:"Best Director",w:"Guillermo del Toro"},{c:"Best Production Design"},{c:"Best Original Score"}],on:13},
// 2020s
{t:"Dune",ts:"Duna",y:2021,r:8.0,g:["Aventura","Drama","Sci-Fi"],d:"Denis Villeneuve",a:"Timothée Chalamet",m:155,im:"tt1160419",ow:[{c:"Best Cinematography"},{c:"Best Film Editing"},{c:"Best Sound"},{c:"Best Original Score"},{c:"Best Production Design"},{c:"Best Visual Effects"}],on:10},
{t:"Dune: Part Two",ts:"Duna: Parte Dos",y:2024,r:8.5,g:["Aventura","Drama","Sci-Fi"],d:"Denis Villeneuve",a:"Timothée Chalamet",m:166,im:"tt15239678",ow:[],on:5},
{t:"Oppenheimer",ts:"Oppenheimer",y:2023,r:8.3,g:["Drama","Historia"],d:"Christopher Nolan",a:"Cillian Murphy",m:180,im:"tt15398776",ow:[{c:"Best Picture"},{c:"Best Director",w:"Christopher Nolan"},{c:"Best Actor",w:"Cillian Murphy"},{c:"Best Supporting Actor",w:"Robert Downey Jr."},{c:"Best Film Editing"},{c:"Best Cinematography"},{c:"Best Original Score"}],on:13},
{t:"Everything Everywhere All at Once",ts:"Todo en Todas Partes al Mismo Tiempo",y:2022,r:7.8,g:["Acción","Aventura","Comedia","Sci-Fi"],d:"Daniel Kwan & Daniel Scheinert",a:"Michelle Yeoh",m:139,im:"tt6710474",ow:[{c:"Best Picture"},{c:"Best Director"},{c:"Best Actress",w:"Michelle Yeoh"},{c:"Best Supporting Actor",w:"Ke Huy Quan"},{c:"Best Supporting Actress",w:"Jamie Lee Curtis"},{c:"Best Original Screenplay"},{c:"Best Film Editing"}],on:11},
{t:"The Batman",ts:"Batman",y:2022,r:7.8,g:["Acción","Crimen","Drama"],d:"Matt Reeves",a:"Robert Pattinson",m:176,im:"tt1877830",ow:[],on:3},
{t:"Top Gun: Maverick",ts:"Top Gun: Maverick",y:2022,r:8.2,g:["Acción","Drama"],d:"Joseph Kosinski",a:"Tom Cruise",m:130,im:"tt1745960",ow:[{c:"Best Sound"}],on:6},
{t:"Spider-Man: No Way Home",ts:"Spider-Man: Sin Camino a Casa",y:2021,r:8.2,g:["Acción","Aventura","Sci-Fi"],d:"Jon Watts",a:"Tom Holland",m:148,im:"tt10872600",ow:[],on:1},
{t:"The Banshees of Inisherin",ts:"Los Espíritus de la Isla",y:2022,r:7.7,g:["Comedia","Drama"],d:"Martin McDonagh",a:"Colin Farrell",m:114,im:"tt11813216",ow:[],on:9},
{t:"Nomadland",ts:"Tierra de Nómades",y:2020,r:7.3,g:["Drama"],d:"Chloé Zhao",a:"Frances McDormand",m:107,im:"tt9770150",ow:[{c:"Best Picture"},{c:"Best Director",w:"Chloé Zhao"},{c:"Best Actress",w:"Frances McDormand"}],on:6},
{t:"Soul",ts:"Soul",y:2020,r:8.0,g:["Animación","Aventura","Comedia"],d:"Pete Docter",a:"Jamie Foxx",m:100,im:"tt2948372",ow:[{c:"Best Animated Feature"},{c:"Best Original Score"}],on:3},
{t:"Tenet",ts:"Tenet",y:2020,r:7.3,g:["Acción","Sci-Fi","Suspenso"],d:"Christopher Nolan",a:"John David Washington",m:150,im:"tt6723592",ow:[{c:"Best Visual Effects"}],on:2},
{t:"The Father",ts:"El Padre",y:2020,r:8.2,g:["Drama","Misterio"],d:"Florian Zeller",a:"Anthony Hopkins",m:97,im:"tt10272386",ow:[{c:"Best Actor",w:"Anthony Hopkins"},{c:"Best Adapted Screenplay"}],on:6},
{t:"Another Round",ts:"Otra Ronda",y:2020,r:7.7,g:["Comedia","Drama"],d:"Thomas Vinterberg",a:"Mads Mikkelsen",m:117,im:"tt10288566",ow:[{c:"Best International Feature Film"}],on:2},
{t:"Drive My Car",ts:"Drive My Car",y:2021,r:7.6,g:["Drama"],d:"Ryusuke Hamaguchi",a:"Hidetoshi Nishijima",m:179,im:"tt14039582",ow:[{c:"Best International Feature Film"}],on:4},
{t:"The Power of the Dog",ts:"El Poder del Perro",y:2021,r:6.8,g:["Drama","Western"],d:"Jane Campion",a:"Benedict Cumberbatch",m:126,im:"tt10293406",ow:[{c:"Best Director",w:"Jane Campion"}],on:12},
{t:"CODA",ts:"CODA",y:2021,r:8.0,g:["Comedia","Drama"],d:"Sian Heder",a:"Emilia Jones",m:111,im:"tt10366460",ow:[{c:"Best Picture"},{c:"Best Supporting Actor",w:"Troy Kotsur"},{c:"Best Adapted Screenplay"}],on:3},
{t:"Past Lives",ts:"Vidas Pasadas",y:2023,r:7.8,g:["Drama","Romance"],d:"Celine Song",a:"Greta Lee",m:105,im:"tt13238346",ow:[],on:2},
{t:"Anatomy of a Fall",ts:"Anatomía de una Caída",y:2023,r:7.6,g:["Crimen","Drama","Suspenso"],d:"Justine Triet",a:"Sandra Hüller",m:152,im:"tt17009710",ow:[{c:"Best Original Screenplay"}],on:5},
{t:"Killers of the Flower Moon",ts:"Los Asesinos de la Luna",y:2023,r:7.6,g:["Crimen","Drama","Historia"],d:"Martin Scorsese",a:"Leonardo DiCaprio",m:206,im:"tt5906664",ow:[],on:10},
{t:"Poor Things",ts:"Pobres Criaturas",y:2023,r:7.8,g:["Comedia","Drama","Sci-Fi","Romance"],d:"Yorgos Lanthimos",a:"Emma Stone",m:141,im:"tt14230458",ow:[{c:"Best Actress",w:"Emma Stone"},{c:"Best Production Design"},{c:"Best Costume Design"},{c:"Best Makeup and Hairstyling"}],on:11},
{t:"The Zone of Interest",ts:"La Zona de Interés",y:2023,r:7.4,g:["Drama","Historia"],d:"Jonathan Glazer",a:"Christian Friedel",m:105,im:"tt7160372",ow:[{c:"Best International Feature Film"},{c:"Best Sound"}],on:5},
{t:"Barbie",ts:"Barbie",y:2023,r:6.8,g:["Aventura","Comedia","Fantasía"],d:"Greta Gerwig",a:"Margot Robbie",m:114,im:"tt1517268",ow:[{c:"Best Original Song"}],on:8},
{t:"The Holdovers",ts:"Los Que Se Quedan",y:2023,r:7.9,g:["Comedia","Drama"],d:"Alexander Payne",a:"Paul Giamatti",m:133,im:"tt14849194",ow:[{c:"Best Supporting Actress",w:"Da'Vine Joy Randolph"}],on:5},
{t:"Aftersun",ts:"Aftersun",y:2022,r:7.7,g:["Drama"],d:"Charlotte Wells",a:"Paul Mescal",m:101,im:"tt19770238",ow:[],on:1},
{t:"The Whale",ts:"La Ballena",y:2022,r:7.7,g:["Drama"],d:"Darren Aronofsky",a:"Brendan Fraser",m:117,im:"tt13833688",ow:[{c:"Best Actor",w:"Brendan Fraser"},{c:"Best Makeup and Hairstyling"}],on:3},
{t:"Glass Onion",ts:"Glass Onion",y:2022,r:7.1,g:["Comedia","Crimen","Misterio"],d:"Rian Johnson",a:"Daniel Craig",m:139,im:"tt11564570",ow:[],on:1},
{t:"Nope",ts:"¡Nop!",y:2022,r:7.0,g:["Terror","Misterio","Sci-Fi"],d:"Jordan Peele",a:"Daniel Kaluuya",m:130,im:"tt10954984",ow:[],on:0},
{t:"Triangle of Sadness",ts:"El Triángulo de la Tristeza",y:2022,r:7.3,g:["Comedia","Drama"],d:"Ruben Östlund",a:"Harris Dickinson",m:147,im:"tt7322224",ow:[],on:3},
{t:"Decision to Leave",ts:"La Decisión de Partir",y:2022,r:7.4,g:["Crimen","Drama","Misterio","Romance"],d:"Park Chan-wook",a:"Tang Wei",m:138,im:"tt12477480",ow:[],on:0},
{t:"All Quiet on the Western Front",ts:"Sin Novedad en el Frente",y:2022,r:7.8,g:["Acción","Drama","Bélica"],d:"Edward Berger",a:"Felix Kammerer",m:148,im:"tt1016150",ow:[{c:"Best International Feature Film"},{c:"Best Cinematography"},{c:"Best Production Design"},{c:"Best Original Score"}],on:9},
{t:"Tár",ts:"Tár",y:2022,r:7.4,g:["Drama"],d:"Todd Field",a:"Cate Blanchett",m:158,im:"tt14444726",ow:[],on:6},
{t:"RRR",ts:"RRR",y:2022,r:7.8,g:["Acción","Drama"],d:"S.S. Rajamouli",a:"N.T. Rama Rao Jr.",m:187,im:"tt8178634",ow:[],on:0},
{t:"Elvis",ts:"Elvis",y:2022,r:7.3,g:["Drama"],d:"Baz Luhrmann",a:"Austin Butler",m:159,im:"tt3704428",ow:[],on:8},
{t:"Anora",ts:"Anora",y:2024,r:7.5,g:["Comedia","Drama","Romance"],d:"Sean Baker",a:"Mikey Madison",m:139,im:"tt28607951",ow:[{c:"Best Picture"},{c:"Best Director",w:"Sean Baker"},{c:"Best Actress",w:"Mikey Madison"},{c:"Best Original Screenplay"},{c:"Best Film Editing"}],on:6},
{t:"The Brutalist",ts:"El Brutalista",y:2024,r:7.6,g:["Drama"],d:"Brady Corbet",a:"Adrien Brody",m:215,im:"tt8999762",ow:[{c:"Best Actor",w:"Adrien Brody"},{c:"Best Cinematography"},{c:"Best Original Score"}],on:10},
{t:"Conclave",ts:"Cónclave",y:2024,r:7.6,g:["Drama","Suspenso"],d:"Edward Berger",a:"Ralph Fiennes",m:120,im:"tt20215234",ow:[{c:"Best Adapted Screenplay"}],on:8},
{t:"Emilia Pérez",ts:"Emilia Pérez",y:2024,r:5.7,g:["Crimen","Drama"],d:"Jacques Audiard",a:"Zoe Saldaña",m:132,im:"tt20221436",ow:[{c:"Best Supporting Actress",w:"Zoe Saldaña"}],on:13},
{t:"The Substance",ts:"La Sustancia",y:2024,r:7.3,g:["Terror","Sci-Fi","Drama"],d:"Coralie Fargeat",a:"Demi Moore",m:140,im:"tt17526714",ow:[{c:"Best Makeup and Hairstyling"}],on:5},
{t:"A Real Pain",ts:"Un Dolor Real",y:2024,r:7.3,g:["Comedia","Drama"],d:"Jesse Eisenberg",a:"Jesse Eisenberg",m:90,im:"tt21823606",ow:[{c:"Best Supporting Actor",w:"Kieran Culkin"}],on:2},
{t:"Flow",ts:"Flow",y:2024,r:8.4,g:["Animación","Aventura"],d:"Gints Zilbalodis",a:"",m:85,im:"tt4772188",ow:[{c:"Best Animated Feature"}],on:2},
{t:"I'm Still Here",ts:"Aún Estoy Aquí",y:2024,r:7.8,g:["Drama","Historia"],d:"Walter Salles",a:"Fernanda Torres",m:136,im:"tt14814040",ow:[{c:"Best International Feature Film"}],on:3},
];

// --- FILTER HELPERS ---
function inPeriod(m, pIds) {
  return pIds.some(p => {
    const [lo, hi] = PERIOD_RANGES[p];
    return m.y >= lo && m.y <= hi;
  });
}

function inRating(m, rIds) {
  return rIds.some(r => {
    const rat = RATINGS.find(x => x.id === r);
    return m.r >= rat.gte && m.r <= rat.lte;
  });
}

function inGenre(m, gIds) {
  if (!gIds.length) return true;
  const gNames = gIds.map(id => GENRES.find(x => x.id === id)?.n);
  return m.g.some(g => gNames.includes(g));
}

function toggle(arr, val) {
  return arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];
}

// --- COMPONENTS ---
function Chip({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 14px", borderRadius: 20, border: "1px solid",
      borderColor: active ? "#e50914" : "rgba(255,255,255,0.15)",
      background: active ? "rgba(229,9,20,0.15)" : "rgba(255,255,255,0.05)",
      color: active ? "#ff4d5a" : "rgba(255,255,255,0.6)",
      cursor: "pointer", fontSize: 13, fontWeight: 500,
      fontFamily: "inherit", whiteSpace: "nowrap",
    }}>{children}</button>
  );
}

// --- MAIN APP ---
export default function App() {
  const [periods, setPeriods] = useState(["2020s"]);
  const [genres, setGenres] = useState([]);
  const [ratings, setRatings] = useState(["great"]);
  const [movie, setMovie] = useState(null);
  const [err, setErr] = useState("");
  const history = useRef([]);

  const spin = () => {
    if (!periods.length) { setErr("Elegí al menos un período"); return; }
    if (!ratings.length) { setErr("Elegí al menos un rango de rating"); return; }
    setErr("");

    let pool = DB.filter(m =>
      inPeriod(m, periods) && inRating(m, ratings) && inGenre(m, genres) &&
      !history.current.includes(m.t)
    );

    if (!pool.length) {
      history.current = [];
      pool = DB.filter(m => inPeriod(m, periods) && inRating(m, ratings) && inGenre(m, genres));
      if (!pool.length) {
        setErr("No hay películas con esos filtros. Probá ampliando los criterios.");
        return;
      }
    }

    const pick = pool[Math.floor(Math.random() * pool.length)];
    history.current.push(pick.t);
    setMovie(pick);
  };

  // --- RESULT VIEW ---
  if (movie) {
    const m = movie;
    const imdbUrl = `https://www.imdb.com/title/${m.im}/`;
    return (
      <div style={{
        minHeight: "100vh", background: "#0a0a0a", color: "#fff",
        fontFamily: "-apple-system, sans-serif",
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "24px 16px",
      }}>
        <div style={{ maxWidth: 400, width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ textAlign: "center" }}>
            <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, lineHeight: 1.2, textTransform: "uppercase", letterSpacing: -0.5 }}>
              {m.ts || m.t}
            </h1>
            {m.ts && m.t !== m.ts && (
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", margin: "4px 0 0", fontStyle: "italic" }}>{m.t}</p>
            )}
          </div>

          <div style={{
            display: "flex", gap: 12, justifyContent: "center",
            alignItems: "center", color: "rgba(255,255,255,0.5)", fontSize: 14,
          }}>
            <span style={{ fontWeight: 600, color: "#fff" }}>{m.y}</span>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
            <span style={{ color: "#f5c518", fontWeight: 700 }}>⭐ {m.r}</span>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
            <span>{m.m} min</span>
          </div>

          <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
            {m.g.map((g, i) => (
              <span key={i} style={{
                fontSize: 11, padding: "3px 10px", borderRadius: 10,
                background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)",
              }}>{g}</span>
            ))}
          </div>

          <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.07)", margin: "4px 0" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Director</span>
              <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{m.d}</span>
            </div>
            {m.a && (
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Protagonista</span>
                <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{m.a}</span>
              </div>
            )}
            {m.ow?.length > 0 ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span>Oscar</span>
                  <span style={{ color: "#f5c518", fontWeight: 600 }}>🏆 {m.ow.length}</span>
                </div>
                {m.ow.map((o, i) => (
                  <div key={i} style={{
                    fontSize: 11, color: "rgba(255,255,255,0.4)", padding: "3px 0 3px 10px",
                    borderLeft: "2px solid rgba(245,197,24,0.3)", marginBottom: 3,
                  }}>{o.c}{o.w ? ` — ${o.w}` : ""}</div>
                ))}
                {m.on > m.ow.length && (
                  <p style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", marginTop: 4, marginLeft: 10 }}>
                    +{m.on - m.ow.length} nominaciones más
                  </p>
                )}
              </div>
            ) : m.on > 0 ? (
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Oscar</span>
                <span>{m.on} nominaciones</span>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Oscar</span>
                <span style={{ color: "rgba(255,255,255,0.2)" }}>Sin nominaciones</span>
              </div>
            )}
          </div>

          <a href={imdbUrl} target="_blank" rel="noopener noreferrer" style={{
            display: "block", textAlign: "center", padding: "12px",
            borderRadius: 10, background: "#f5c518", color: "#000",
            fontSize: 14, fontWeight: 700, textDecoration: "none", marginTop: 4,
          }}>Ver en IMDB →</a>

          <div style={{ display: "flex", gap: 10, width: "100%" }}>
            <button onClick={() => setMovie(null)} style={{
              flex: 1, padding: "12px", borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "transparent", color: "rgba(255,255,255,0.7)",
              fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}>Filtros</button>
            <button onClick={spin} style={{
              flex: 1, padding: "12px", borderRadius: 10, border: "none",
              background: "#e50914", color: "#fff", fontSize: 13,
              cursor: "pointer", fontWeight: 600, fontFamily: "inherit",
            }}>Girar de nuevo</button>
          </div>
        </div>
      </div>
    );
  }

  // --- FILTERS VIEW ---
  return (
    <div style={{
      minHeight: "100vh", background: "#0a0a0a", color: "#fff",
      fontFamily: "-apple-system, sans-serif",
      padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 38, fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: -1.5, lineHeight: 1 }}>
            RULETA<br/>POCHOCLERA
          </h1>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>Período</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {PERIODS_UI.map(p => (
              <Chip key={p.id} active={periods.includes(p.id)}
                onClick={() => setPeriods(toggle(periods, p.id))}>{p.label}</Chip>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>Géneros</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {GENRES.map(g => (
              <Chip key={g.id} active={genres.includes(g.id)}
                onClick={() => setGenres(toggle(genres, g.id))}>{g.n}</Chip>
            ))}
          </div>
          {!genres.length && (
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", marginTop: 6 }}>Sin selección = todos</p>
          )}
        </div>

        <div style={{ marginBottom: 32 }}>
          <h3 style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>Rating IMDB</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {RATINGS.map(r => (
              <Chip key={r.id} active={ratings.includes(r.id)}
                onClick={() => setRatings(toggle(ratings, r.id))}>
                {r.label} <span style={{ opacity: 0.6, marginLeft: 3 }}>{r.desc}</span>
              </Chip>
            ))}
          </div>
        </div>

        {err && <p style={{ color: "#ff4d5a", fontSize: 12, textAlign: "center", marginBottom: 12 }}>{err}</p>}

        <button onClick={spin} style={{
          width: "100%", padding: "14px", borderRadius: 12, border: "none",
          background: "#e50914", color: "#fff", fontSize: 15, fontWeight: 700,
          cursor: "pointer", fontFamily: "inherit",
        }}>
          🎰  Girar la ruleta
        </button>
      </div>
    </div>
  );
}
