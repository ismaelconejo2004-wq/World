// Sueco. Progresión basada en "Teach Yourself Swedish" (R. J. McClean): sonidos, sustantivos en/ett,
// artículo final, plurales, pronombres, adjetivos, colores, verbos, días, la hora y orden de palabras.
// Vocabulario actualizado al sueco actual.
// Palabra: [sueco, pronunciación aproximada, significado, dibujo?, voz?]  · Color: dibujo '#rrggbb'
// Frase:   ['trozo|trozo', 'traducción']
import more from './sv-more.js';

const base = {
  id: 'sv',
  name: 'Sueco',
  native: 'Svenska',
  glyph: 'Å',
  voice: 'sv-SE',
  join: ' ',
  levels: [
    {
      title: 'Los sonidos',
      cefr: 'A1',
      units: [
        {
          title: 'Vocales', icon: 'ö',
          note: { text: 'El sueco tiene 9 vocales: a, e, i, o, u, y, å, ä, ö. Cada una puede ser larga o corta: es larga si le sigue una sola consonante (glad) y corta si le siguen dos (katt). La o larga suena casi como "u".' },
          items: [
            ['glad', 'glaad', 'Contento/a (a larga)', '😊'], ['år', 'oor', 'Año (å ≈ "o" larga)', '📆'],
            ['äpple', 'é-ple', 'Manzana (ä ≈ "e" abierta)', '🍎'], ['öga', 'œ-ga', 'Ojo (ö ≈ "e" con labios redondos)', '👁️'],
            ['hus', 'huus', 'Casa (u ≈ entre "u" e "i")', '🏠'], ['ny', 'nyy', 'Nuevo (y ≈ "i" con labios redondos)', '✨'],
            ['sol', 'suul', 'Sol (o larga ≈ "u")', '☀️'], ['vin', 'viin', 'Vino (i larga)', '🍷'],
          ],
        },
        {
          title: 'Consonantes especiales', icon: 'sj',
          note: { text: 'K, g y sk se suavizan delante de las vocales "frontales" e, i, y, ä, ö: kyrka suena "chyrka", göra suena "yöra". Sj, stj, skj y rs dan un sonido parecido a "sh".' },
          items: [
            ['sju', 'shuu', 'Siete (sj ≈ "sh" soplada)'], ['tjugo', 'chú-go', 'Veinte (tj ≈ "ch" suave)'],
            ['kyrka', 'chýr-ka', 'Iglesia (k ante y ≈ "ch")', '⛪'], ['göra', 'yœ́-ra', 'Hacer (g ante ö ≈ "y")'],
            ['skön', 'shœn', 'Agradable (sk ante ö ≈ "sh")'], ['stjärna', 'shǽr-na', 'Estrella (stj ≈ "sh")', '⭐'],
            ['först', 'fœsht', 'Primero (rs ≈ "sh")', '🥇'], ['hej', 'hei', 'Hola (j ≈ "i")', '👋'],
          ],
        },
      ],
    },
    {
      title: 'Primeros pasos',
      cefr: 'A1',
      dialog: {
        title: 'Un encuentro', intro: 'Erik y Lucía se conocen en Estocolmo. Repasa cómo presentarse.',
        people: { A: 'Erik', B: 'Lucía' },
        lines: [
          ['A', 'Hej! Jag heter Erik. Vad heter du?', '', '¡Hola! Me llamo Erik. ¿Cómo te llamas?', 'heter'],
          ['B', 'Hej! Jag heter Lucía. Trevligt att träffas.', '', '¡Hola! Me llamo Lucía. Encantada de conocerte.', 'Trevligt'],
          ['A', 'Trevligt att träffas! Var kommer du ifrån?', '', '¡Encantado! ¿De dónde eres?', 'kommer'],
          ['B', 'Jag kommer från Spanien. Jag är student.', '', 'Soy de España. Soy estudiante.', 'student'],
          ['A', 'Talar du svenska?', '', '¿Hablas sueco?', 'svenska'],
          ['B', 'Ja, lite. Talar du spanska?', '', 'Sí, un poco. ¿Hablas español?', 'lite'],
          ['A', 'Nej, men jag talar engelska.', '', 'No, pero hablo inglés.', 'Nej'],
          ['B', 'Bra! Hej då, Erik!', '', '¡Bien! ¡Adiós, Erik!', 'Bra'],
        ],
      },
      units: [
        {
          title: 'Saludos', icon: '👋',
          note: { text: 'En Suecia se tutea a casi todo el mundo, incluso a jefes y desconocidos. "Tack" (gracias) se usa muchísimo: al pedir, al recibir y al despedirse.' },
          items: [
            ['hej', 'hei', 'Hola'], ['tack', 'tak', 'Gracias'], ['ja', 'ia', 'Sí'], ['nej', 'nei', 'No'],
            ['förlåt', 'fœr-lóot', 'Perdón / lo siento'], ['hej då', 'hei doo', 'Adiós'], ['god morgon', 'gu mó-ron', 'Buenos días', '🌅'],
            ['varsågod', 'va-sho-gúud', 'De nada / aquí tienes'], ['Hur mår du?', 'hur moor du?', '¿Cómo estás?'], ['bra', 'braa', 'Bien', '👍'],
          ],
          s: [['Hej!|Hur|mår|du?', '¡Hola! ¿Cómo estás?'], ['Bra,|tack', 'Bien, gracias'], ['Hej|då!', '¡Adiós!']],
        },
        {
          title: 'Presentarse', icon: '🙋',
          note: {
            text: 'Para presentarte: "Jag heter…" (me llamo…). Los nombres de idiomas van en minúscula: svenska, spanska, engelska.',
            ex: [['Jag heter Ana', 'ia hé-ter Ana', 'Me llamo Ana'], ['Var kommer du ifrån?', 'var kó-mer du i-fróon?', '¿De dónde eres?']],
          },
          items: [
            ['Jag heter…', 'ia hé-ter', 'Me llamo…'], ['Vad heter du?', 'va hé-ter du?', '¿Cómo te llamas?'],
            ['Jag kommer från Spanien', 'ia kó-mer fron spáa-ni-en', 'Soy de España'], ['Var kommer du ifrån?', 'var kó-mer du i-fróon?', '¿De dónde eres?'],
            ['Trevligt att träffas', 'trév-ligt at tré-fas', 'Encantado/a de conocerte'], ['Jag talar spanska', 'ia táa-lar spáns-ka', 'Hablo español'],
            ['Talar du engelska?', 'táa-lar du éng-els-ka?', '¿Hablas inglés?'], ['lite', 'lí-te', 'Un poco'], ['svenska', 'svéns-ka', 'Sueco (idioma)'],
          ],
          s: [['Jag|heter|Erik', 'Me llamo Erik'], ['Jag|kommer|från|Spanien', 'Soy de España'], ['Jag|talar|lite|svenska', 'Hablo un poco de sueco'], ['Vad|heter|du?', '¿Cómo te llamas?']],
        },
        {
          title: 'Pronombres, ser y tener', icon: '🧑',
          note: {
            text: 'Los verbos no cambian con la persona: jag är, du är, hon är… (är = soy, eres, es). Lo mismo con "har" (tengo, tienes…). "De" (ellos) se pronuncia "dom".',
            ex: [['Hon har en katt', 'hun har en kat', 'Ella tiene un gato']],
          },
          items: [
            ['jag', 'iaa', 'Yo'], ['du', 'duu', 'Tú'], ['han', 'han', 'Él'], ['hon', 'hun', 'Ella'], ['vi', 'vii', 'Nosotros/as'],
            ['ni', 'nii', 'Vosotros/as'], ['de', 'dom', 'Ellos/as'], ['är', 'eer', 'Soy / eres / es…'], ['har', 'haar', 'Tengo / tienes / tiene…'],
            ['student', 'stu-dént', 'Estudiante', '🎒'],
          ],
          s: [['Jag|är|student', 'Soy estudiante'], ['Hon|har|en|katt', 'Ella tiene un gato'], ['Vi|är|här', 'Estamos aquí'], ['De|har|tid', 'Ellos tienen tiempo']],
        },
        {
          title: 'En y ett', icon: '🐱',
          note: {
            text: 'Cada sustantivo es "en" (común; la mayoría) o "ett" (neutro). No hay regla fija: apréndelo junto a la palabra, como en español aprendes "el" o "la".',
            ex: [['en bok', 'en buuk', 'Un libro'], ['ett hus', 'et huus', 'Una casa']],
          },
          items: [
            ['en bok', 'en buuk', 'Un libro', '📕'], ['en katt', 'en kat', 'Un gato', '🐱'], ['en hund', 'en hund', 'Un perro', '🐶'],
            ['en bil', 'en biil', 'Un coche', '🚗'], ['en stol', 'en stuul', 'Una silla', '🪑'], ['ett hus', 'et huus', 'Una casa', '🏠'],
            ['ett äpple', 'et é-ple', 'Una manzana', '🍎'], ['ett barn', 'et baarn', 'Un niño/a', '🧒'], ['ett bord', 'et buurd', 'Una mesa'],
          ],
          s: [['Jag|har|en|hund', 'Tengo un perro'], ['Det|är|ett|hus', 'Es una casa'], ['Det|är|en|bil', 'Es un coche']],
        },
        {
          title: 'El artículo va al final', icon: '📕',
          note: {
            text: '"El/la" se pega al final de la palabra: en bok → boken (el libro), ett hus → huset (la casa). Si la palabra acaba en vocal solo se añade -n o -t: ett äpple → äpplet.',
            ex: [['en katt → katten', 'kat → ká-ten', 'Un gato → el gato']],
          },
          items: [
            ['boken', 'búu-ken', 'El libro', '📕'], ['katten', 'ká-ten', 'El gato', '🐱'], ['hunden', 'hún-den', 'El perro', '🐶'],
            ['bilen', 'bíi-len', 'El coche', '🚗'], ['huset', 'húu-set', 'La casa', '🏠'], ['äpplet', 'é-plet', 'La manzana', '🍎'],
            ['barnet', 'báar-net', 'El niño/a', '🧒'], ['bordet', 'búur-det', 'La mesa'],
          ],
          s: [['Boken|är|ny', 'El libro es nuevo'], ['Var|är|katten?', '¿Dónde está el gato?'], ['Huset|är|här', 'La casa está aquí']],
        },
        {
          title: 'Números', icon: '3',
          note: { text: 'Del 13 al 19 acaban en -ton (tretton, fjorton…) y las decenas en -tio o -ti (trettio, fyrtio). Ojo: "sju" (7) y "tjugo" (20) usan los sonidos "sh" y "ch" suaves.' },
          items: [
            ['noll', 'nol', '0'], ['ett', 'et', '1'], ['två', 'tvoo', '2'], ['tre', 'tree', '3'], ['fyra', 'fýy-ra', '4'],
            ['fem', 'fem', '5'], ['sex', 'seks', '6'], ['sju', 'shuu', '7'], ['åtta', 'ó-ta', '8'], ['nio', 'níi-o', '9'],
            ['tio', 'tíi-o', '10'], ['tjugo', 'chú-go', '20'], ['hundra', 'hún-dra', '100'],
          ],
          s: [['Jag|är|tjugo|år', 'Tengo veinte años'], ['Jag|har|två|barn', 'Tengo dos hijos']],
        },
      ],
    },
    {
      title: 'La vida diaria',
      cefr: 'A1',
      dialog: {
        title: 'Hora de fika', intro: 'Anna y Johan hacen una pausa para el café. Fíjate en los verbos en presente (-r).',
        people: { A: 'Anna', B: 'Johan' },
        lines: [
          ['A', 'Vill du fika?', '', '¿Hacemos una fika?', 'fika'],
          ['B', 'Ja! Jag vill ha en kopp kaffe och en kanelbulle.', '', '¡Sí! Quiero una taza de café y un bollo de canela.', 'kanelbulle'],
          ['A', 'Jag dricker inte kaffe. Jag vill ha vatten.', '', 'Yo no bebo café. Quiero agua.', 'vatten'],
          ['B', 'Kanelbullen är stor!', '', '¡El bollo de canela es grande!', 'stor'],
          ['A', 'Vad gör du imorgon?', '', '¿Qué haces mañana?', 'imorgon'],
          ['B', 'Jag arbetar. Och du?', '', 'Trabajo. ¿Y tú?', 'arbetar'],
          ['A', 'Jag läser en ny bok.', '', 'Leo un libro nuevo.', 'ny'],
          ['B', 'Mmm, det är gott!', '', 'Mmm, ¡qué rico!', 'gott'],
        ],
      },
      units: [
        {
          title: 'Comida y fika', icon: '🥐',
          note: { text: 'Fika es la pausa para tomar café con algo dulce, casi una institución en Suecia. Para pedir: "Jag vill ha…" (quiero…) o simplemente la cosa + "tack".' },
          items: [
            ['vatten', 'vá-ten', 'Agua', '💧'], ['bröd', 'brœd', 'Pan', '🍞'], ['kaffe', 'ká-fe', 'Café', '☕'], ['mjölk', 'miœlk', 'Leche', '🥛'],
            ['ost', 'ust', 'Queso', '🧀'], ['fisk', 'fisk', 'Pescado', '🐟'], ['kanelbulle', 'ka-néel-bu-le', 'Bollo de canela', '🥐'],
            ['Jag vill ha…', 'ia vil haa', 'Quiero…'], ['en kopp', 'en kop', 'Una taza', '☕'], ['fika', 'fíi-ka', 'Pausa para café y dulce'],
          ],
          s: [['Jag|vill|ha|kaffe', 'Quiero café'], ['En|kanelbulle,|tack', 'Un bollo de canela, por favor'], ['Ska|vi|fika?', '¿Tomamos un café?']],
        },
        {
          title: 'Plurales', icon: '🐶',
          note: {
            text: 'Hay varias terminaciones de plural: -or (en flicka → flickor), -ar (en bil → bilar), -er (en katt → katter), -n (ett äpple → äpplen). Muchas palabras "ett" no cambian (ett hus → två hus). Algunas cambian la vocal: en bok → böcker.',
          },
          items: [
            ['böcker', 'bœ́-ker', 'Libros', '📚'], ['katter', 'ká-ter', 'Gatos', '🐱'], ['hundar', 'hún-dar', 'Perros', '🐶'],
            ['bilar', 'bíi-lar', 'Coches', '🚗'], ['flickor', 'flí-kor', 'Chicas', '👧'], ['hus', 'huus', 'Casas (igual que en singular)', '🏘️'],
            ['äpplen', 'é-plen', 'Manzanas', '🍎'], ['barn', 'baarn', 'Niños (igual que en singular)', '🧒'],
          ],
          s: [['Jag|har|två|katter', 'Tengo dos gatos'], ['Vi|har|tre|bilar', 'Tenemos tres coches'], ['Barnen|har|två|hundar', 'Los niños tienen dos perros']],
        },
        {
          title: 'Adjetivos', icon: '🏡',
          note: {
            text: 'El adjetivo concuerda con el sustantivo: en stor bil (en), ett stort hus (ett: +t), stora bilar (plural: +a). "Bra" nunca cambia.',
            ex: [['ett stort hus', 'et stuurt huus', 'Una casa grande']],
          },
          items: [
            ['stor', 'stuur', 'Grande', '🐘'], ['liten', 'lí-ten', 'Pequeño', '🐭'], ['ny', 'nyy', 'Nuevo'], ['gammal', 'gá-mal', 'Viejo'],
            ['bra', 'braa', 'Bueno, bien', '👍'], ['dyr', 'dyyr', 'Caro', '💸'], ['billig', 'bí-lig', 'Barato'], ['vacker', 'vá-ker', 'Bonito', '🌸'],
            ['stort', 'stuurt', 'Grande (con "ett")'], ['nya', 'nýy-a', 'Nuevos (plural)'],
          ],
          s: [['Huset|är|stort', 'La casa es grande'], ['Det|är|en|ny|bil', 'Es un coche nuevo'], ['Katten|är|liten', 'El gato es pequeño']],
        },
        {
          title: 'Colores', icon: '🎨',
          note: { text: 'La bandera sueca es azul y amarilla: "blå och gul". Los colores son adjetivos y también concuerdan: en röd bil, ett rött hus.' },
          items: [
            ['röd', 'rœd', 'Rojo', '#C8102E'], ['blå', 'bloo', 'Azul', '#1F5FBF'], ['gul', 'guul', 'Amarillo', '#F2C230'],
            ['grön', 'grœn', 'Verde', '#2E8B57'], ['vit', 'viit', 'Blanco', '#FFFFFF'], ['svart', 'svart', 'Negro', '#1A1A1A'],
            ['brun', 'bruun', 'Marrón', '#7B4A2A'], ['grå', 'groo', 'Gris', '#8A8F98'], ['rosa', 'róo-sa', 'Rosa', '#F29CB7'],
          ],
          s: [['Bilen|är|röd', 'El coche es rojo'], ['Flaggan|är|blå|och|gul', 'La bandera es azul y amarilla']],
        },
        {
          title: 'Verbos en presente', icon: '📖',
          note: {
            text: 'El presente acaba en -r y es igual para todas las personas: jag talar, du talar, vi talar. El infinitivo lleva "att": att tala (hablar).',
            ex: [['Jag bor i Stockholm', 'ia buur i stók-holm', 'Vivo en Estocolmo']],
          },
          items: [
            ['talar', 'táa-lar', 'Hablo / habla', '🗣️'], ['äter', 'ée-ter', 'Como / come', '🍴'], ['dricker', 'drí-ker', 'Bebo / bebe', '🥤'],
            ['bor', 'buur', 'Vivo / vive', '🏠'], ['arbetar', 'ár-bee-tar', 'Trabajo / trabaja', '💼'], ['läser', 'lée-ser', 'Leo / lee', '📖'],
            ['förstår', 'fœr-shtóor', 'Entiendo / entiende'], ['gillar', 'yí-lar', 'Me gusta / le gusta', '❤️'], ['i', 'ii', 'En (lugar)'],
          ],
          s: [['Jag|bor|i|Stockholm', 'Vivo en Estocolmo'], ['Vi|äter|fisk', 'Comemos pescado'], ['Hon|läser|en|bok', 'Ella lee un libro'], ['Jag|gillar|kaffe', 'Me gusta el café']],
        },
        {
          title: 'Días de la semana', icon: '📅',
          note: {
            text: 'Regla del verbo en segundo lugar: si la frase empieza con otra cosa (por ejemplo "idag"), el verbo va antes del sujeto. Idag är det fredag, nunca "Idag det är".',
            ex: [['Idag är det fredag', 'i-dáag er de frée-dag', 'Hoy es viernes']],
          },
          items: [
            ['måndag', 'món-dag', 'Lunes'], ['tisdag', 'tíis-dag', 'Martes'], ['onsdag', 'úns-dag', 'Miércoles'],
            ['torsdag', 'túursh-dag', 'Jueves'], ['fredag', 'frée-dag', 'Viernes'], ['lördag', 'lœ́r-dag', 'Sábado'],
            ['söndag', 'sœ́n-dag', 'Domingo'], ['idag', 'i-dáag', 'Hoy'], ['imorgon', 'i-mó-ron', 'Mañana'], ['igår', 'i-góor', 'Ayer'],
          ],
          s: [['Idag|är|det|fredag', 'Hoy es viernes'], ['Vi|ses|imorgon', 'Nos vemos mañana'], ['Igår|var|det|söndag', 'Ayer fue domingo']],
        },
        {
          title: 'La hora', icon: '🕞',
          note: {
            text: '¡Ojo! "Halv fyra" significa "media hacia las cuatro", es decir, las 3:30. "Kvart över tre" = 3:15 y "kvart i tre" = 2:45.',
            ex: [['Klockan är halv fyra', 'kló-kan er halv fýy-ra', 'Son las tres y media']],
          },
          items: [
            ['Vad är klockan?', 'va er kló-kan?', '¿Qué hora es?', '🕰️'], ['Klockan är tre', 'kló-kan er tree', 'Son las tres', '🕒'],
            ['halv fyra', 'halv fýy-ra', 'Las tres y media (¡no las cuatro y media!)', '🕞'], ['kvart över tre', 'kvart œ́-ver tree', 'Las tres y cuarto'],
            ['kvart i tre', 'kvart i tree', 'Las tres menos cuarto'], ['en timme', 'en tí-me', 'Una hora (duración)', '⏳'],
            ['nu', 'nuu', 'Ahora'], ['sent', 'seent', 'Tarde'], ['tidigt', 'tíi-digt', 'Temprano'],
          ],
          s: [['Klockan|är|halv|fyra', 'Son las tres y media'], ['Vad|är|klockan|nu?', '¿Qué hora es ahora?'], ['Det|är|sent', 'Es tarde']],
        },
        {
          title: 'Familia y gente', icon: '👪',
          note: { text: 'Los abuelos se nombran según el lado: mormor es la "madre de la madre" y farfar el "padre del padre". Mor = madre, far = padre.' },
          items: [
            ['mamma', 'má-ma', 'Mamá'], ['pappa', 'pá-pa', 'Papá'], ['bror', 'bruur', 'Hermano'], ['syster', 'sýs-ter', 'Hermana'],
            ['vän', 'ven', 'Amigo/a', '🤝'], ['barn', 'baarn', 'Niño / hijo', '🧒'], ['mormor', 'múr-mur', 'Abuela (materna)', '👵'],
            ['farfar', 'fár-far', 'Abuelo (paterno)', '👴'], ['familj', 'fa-mílj', 'Familia', '👪'],
          ],
          s: [['Jag|har|en|bror', 'Tengo un hermano'], ['Det|är|min|familj', 'Es mi familia']],
        },
        {
          title: 'Preguntas', icon: '❓',
          note: { text: 'En las preguntas también se cumple el verbo en segundo lugar: palabra interrogativa + verbo + sujeto. Var bor du? = "¿Dónde vives?".' },
          items: [
            ['vad', 'vaa', 'Qué'], ['var', 'vaar', 'Dónde'], ['när', 'neer', 'Cuándo'], ['vem', 'vem', 'Quién'],
            ['varför', 'vár-fœr', 'Por qué'], ['hur', 'huur', 'Cómo'], ['vilken', 'víl-ken', 'Cuál'], ['hur mycket', 'hur mý-ke', 'Cuánto'],
          ],
          s: [['Var|bor|du?', '¿Dónde vives?'], ['När|kommer|du?', '¿Cuándo vienes?'], ['Vem|är|hon?', '¿Quién es ella?'], ['Hur|mycket|kostar|det?', '¿Cuánto cuesta?']],
        },
        {
          title: 'Frases útiles', icon: '💬',
          items: [
            ['Var är toaletten?', 'var er tua-lé-ten?', '¿Dónde está el baño?', '🚻'], ['Jag vet inte', 'ia veet ín-te', 'No lo sé'],
            ['Jag förstår inte', 'ia fœr-shtóor ín-te', 'No entiendo'], ['Det är gott', 'de er got', 'Está rico', '😋'],
            ['Jag älskar dig', 'ia él-skar dei', 'Te quiero', '❤️'], ['Grattis på födelsedagen!', 'grá-tis po fœ́-del-se-daa-gen', '¡Feliz cumpleaños!', '🎉'],
            ['Kan du prata långsammare?', 'kan du práa-ta lóng-sa-ma-re?', '¿Puedes hablar más despacio?'], ['Skål!', 'skool', '¡Salud! (al brindar)', '🥂'],
          ],
          s: [['Jag|förstår|inte', 'No entiendo'], ['Kan|du|prata|långsammare?', '¿Puedes hablar más despacio?']],
        },
      ],
    },
    {
      title: 'Por la ciudad',
      cefr: 'A2',
      dialog: {
        title: '¿Dónde está la estación?', intro: 'Lucía se ha perdido y pregunta a una señora. Fíjate en las indicaciones y en los verbos modales.',
        people: { A: 'Lucía', B: 'Una señora' },
        lines: [
          ['A', 'Ursäkta, var ligger stationen?', '', 'Perdone, ¿dónde está la estación?', 'ligger'],
          ['B', 'Gå rakt fram och sedan till vänster.', '', 'Vaya todo recto y luego a la izquierda.', 'rakt fram'],
          ['A', 'Är det långt?', '', '¿Está lejos?', 'långt'],
          ['B', 'Nej, det är nära. Tio minuter.', '', 'No, está cerca. Diez minutos.', 'nära'],
          ['A', 'Tack! Jag ska åka till Uppsala.', '', '¡Gracias! Voy a ir a Uppsala.', 'ska'],
          ['B', 'Ta en jacka, det regnar där idag.', '', 'Coja una chaqueta, hoy llueve allí.', 'regnar'],
          ['A', 'Oj! Då måste jag köpa ett paraply.', '', '¡Vaya! Entonces tengo que comprar un paraguas.', 'måste'],
          ['B', 'Det finns en affär bredvid stationen.', '', 'Hay una tienda al lado de la estación.', 'bredvid'],
        ],
      },
      units: [
        {
          title: 'Verbos modales', icon: '💪',
          note: {
            text: 'Los verbos modales (kan, vill, måste, ska, får) van seguidos del infinitivo, sin "att": Jag kan simma. Ska también sirve para el futuro: Jag ska resa = voy a viajar.',
            ex: [['Jag kan simma', 'iaa kan sí-ma', 'Sé nadar'], ['Vi ska äta', 'vii ska ée-ta', 'Vamos a comer']],
          },
          items: [
            ['kan', 'kan', 'Puedo / sé'], ['vill', 'vil', 'Quiero'], ['måste', 'mós-te', 'Tengo que'], ['ska', 'skaa', 'Voy a / he de'],
            ['får', 'foor', 'Puedo (tengo permiso)'], ['simma', 'sí-ma', 'Nadar', '🏊'], ['köra bil', 'chœ́-ra biil', 'Conducir', '🚗'],
            ['laga mat', 'láa-ga maat', 'Cocinar', '🍳'], ['sjunga', 'shú-nga', 'Cantar', '🎤'], ['dansa', 'dán-sa', 'Bailar', '💃'],
          ],
          s: [['Jag|kan|simma', 'Sé nadar'], ['Jag|måste|arbeta', 'Tengo que trabajar'], ['Vi|ska|dansa', 'Vamos a bailar']],
        },
        {
          title: 'El pasado', icon: '⏪',
          note: {
            text: 'El pasado (preteritum) no cambia con la persona. Los verbos regulares añaden -de o -te: arbetar → arbetade, köper → köpte. Muchos verbos frecuentes son irregulares: är → var, går → gick, äter → åt.',
            ex: [['Jag åt fisk igår', 'iaa oot fisk i-góor', 'Ayer comí pescado']],
          },
          items: [
            ['var', 'vaar', 'Era / estaba / fui'], ['hade', 'háa-de', 'Tenía / tuve'], ['gick', 'yik', 'Fui (andando)', '🚶'], ['åt', 'oot', 'Comí'],
            ['drack', 'drak', 'Bebí'], ['arbetade', 'ár-bee-ta-de', 'Trabajé'], ['köpte', 'chœ́p-te', 'Compré', '🛍️'], ['läste', 'lés-te', 'Leí', '📖'],
            ['såg', 'soog', 'Vi'], ['i söndags', 'i sœ́n-dags', 'El domingo pasado'],
          ],
          s: [['Jag|var|i|Stockholm', 'Estuve en Estocolmo'], ['Vi|drack|kaffe', 'Bebimos café'], ['Hon|läste|en|bok', 'Ella leyó un libro']],
        },
        {
          title: 'Ropa y cuerpo', icon: '👕',
          note: {
            text: 'Para decir que algo duele: Jag har ont i + parte del cuerpo en forma definida: Jag har ont i huvudet = me duele la cabeza. Para la ropa: Jag har på mig en tröja = llevo puesto un jersey.',
            ex: [['Jag har ont i magen', 'iaa haar unt i máa-gen', 'Me duele la tripa']],
          },
          items: [
            ['en tröja', 'en trœ́-ia', 'Un jersey', '🧶'], ['byxor', 'býk-sor', 'Pantalones', '👖'], ['skor', 'skuur', 'Zapatos', '👟'],
            ['en jacka', 'en iá-ka', 'Una chaqueta', '🧥'], ['en mössa', 'en mœ́-sa', 'Un gorro', '🧢'], ['huvudet', 'húu-vu-det', 'La cabeza'],
            ['handen', 'hán-den', 'La mano', '✋'], ['foten', 'fúu-ten', 'El pie', '🦶'], ['magen', 'máa-gen', 'La tripa'], ['Jag har ont', 'iaa haar unt', 'Me duele (algo)', '🤕'],
          ],
          s: [['Jag|har|ont|i|huvudet', 'Me duele la cabeza'], ['Jag|har|ont|i|foten', 'Me duele el pie']],
        },
        {
          title: 'El tiempo y las estaciones', icon: '🌦️',
          note: {
            text: 'Para el tiempo se usa det como sujeto vacío: Det regnar (llueve), Det är kallt (hace frío). Las estaciones van con på y en forma definida: på sommaren = en verano.',
            ex: [['Det är varmt idag', 'de eer varmt i-dáag', 'Hoy hace calor']],
          },
          items: [
            ['vädret', 'vée-dret', 'El tiempo (clima)', '🌤️'], ['Det regnar', 'de rég-nar', 'Llueve', '🌧️'], ['Det snöar', 'de snœ́-ar', 'Nieva', '❄️'],
            ['kallt', 'kalt', 'Frío', '🥶'], ['varmt', 'varmt', 'Calor', '🥵'], ['våren', 'vóo-ren', 'La primavera', '🌸'], ['sommaren', 'só-ma-ren', 'El verano', '☀️'],
            ['hösten', 'hœ́s-ten', 'El otoño', '🍂'], ['vintern', 'vín-tern', 'El invierno', '⛄'], ['blåsigt', 'blóo-sigt', 'Hace viento', '💨'],
          ],
          s: [['Det|är|kallt|idag', 'Hoy hace frío'], ['Jag|gillar|sommaren', 'Me gusta el verano'], ['Hur|är|vädret?', '¿Qué tiempo hace?']],
        },
        {
          title: 'En la ciudad', icon: '🏙️',
          note: {
            text: 'Para preguntar dónde está algo: Var ligger…? (ligger = está situado). Indicaciones básicas: till höger (a la derecha), till vänster (a la izquierda), rakt fram (todo recto).',
            ex: [['Var ligger stationen?', 'vaar lí-ger sta-shúu-nen?', '¿Dónde está la estación?']],
          },
          items: [
            ['stationen', 'sta-shúu-nen', 'La estación', '🚉'], ['affären', 'a-fée-ren', 'La tienda', '🏪'], ['banken', 'bán-ken', 'El banco', '🏦'],
            ['ligger', 'lí-ger', 'Está (situado)'], ['till höger', 'til hœ́-ger', 'A la derecha', '➡️'], ['till vänster', 'til vén-ster', 'A la izquierda', '⬅️'],
            ['rakt fram', 'rakt fram', 'Todo recto', '⬆️'], ['bredvid', 'bre-víid', 'Al lado de'], ['nära', 'née-ra', 'Cerca'], ['långt', 'longt', 'Lejos'],
          ],
          s: [['Var|ligger|banken?', '¿Dónde está el banco?'], ['Gå|rakt|fram', 'Ve todo recto'], ['Affären|ligger|bredvid|banken', 'La tienda está al lado del banco']],
        },
      ],
    },
  ],
  // Lecturas: un texto corto por nivel con preguntas de comprensión (la primera opción es la correcta).
  readings: [
    {
      level: 1, title: 'Me llamo Lucía', icon: '🙋',
      lines: [
        ['Hej! Jag heter Lucía.', '', '¡Hola! Me llamo Lucía.'],
        ['Jag är från Spanien.', '', 'Soy de España.'],
        ['Jag är student och jag bor i Stockholm.', '', 'Soy estudiante y vivo en Estocolmo.'],
        ['Jag har en katt. Katten heter Max.', '', 'Tengo un gato. El gato se llama Max.'],
        ['Min vän heter Erik. Han har en hund.', '', 'Mi amigo se llama Erik. Tiene un perro.'],
        ['Hunden är stor!', '', '¡El perro es grande!'],
      ],
      questions: [
        ['¿De dónde es Lucía?', 'De España', 'De Suecia', 'De Italia', 'De Francia'],
        ['¿Dónde vive?', 'En Estocolmo', 'En Madrid', 'En Uppsala', 'En Gotemburgo'],
        ['¿Qué animal tiene Lucía?', 'Un gato', 'Un perro', 'Un pájaro', 'Ninguno'],
        ['¿Cómo es el perro de Erik?', 'Grande', 'Pequeño', 'Viejo', 'Negro'],
      ],
    },
    {
      level: 2, title: 'Un día normal', icon: '☕',
      lines: [
        ['Anna bor i ett litet hus i Uppsala.', '', 'Anna vive en una casa pequeña en Uppsala.'],
        ['Hon arbetar på ett kafé.', '', 'Trabaja en una cafetería.'],
        ['Varje dag dricker hon kaffe och äter en kanelbulle.', '', 'Cada día bebe café y come un bollo de canela.'],
        ['På kvällen läser hon en bok.', '', 'Por la noche lee un libro.'],
        ['Hennes bror heter Johan. Han är tolv år.', '', 'Su hermano se llama Johan. Tiene doce años.'],
        ['Johan gillar fisk, men Anna gillar inte fisk.', '', 'A Johan le gusta el pescado, pero a Anna no.'],
      ],
      questions: [
        ['¿Dónde vive Anna?', 'En una casa pequeña en Uppsala', 'En un piso en Estocolmo', 'En una casa grande', 'En España'],
        ['¿Dónde trabaja?', 'En una cafetería', 'En un banco', 'En una escuela', 'En una tienda'],
        ['¿Cuántos años tiene Johan?', 'Doce', 'Diez', 'Veinte', 'Dos'],
        ['¿Qué no le gusta a Anna?', 'El pescado', 'El café', 'Los libros', 'Los bollos de canela'],
      ],
    },
    {
      level: 3, title: 'Un domingo de lluvia', icon: '🌧️',
      lines: [
        ['I söndags var jag i stan.', '', 'El domingo pasado estuve en el centro.'],
        ['Det regnade och det var kallt.', '', 'Llovía y hacía frío.'],
        ['Jag gick till affären bredvid stationen.', '', 'Fui a la tienda que está al lado de la estación.'],
        ['Där köpte jag en ny jacka och en mössa.', '', 'Allí compré una chaqueta nueva y un gorro.'],
        ['Sedan drack jag kaffe med min vän Erik.', '', 'Después tomé un café con mi amigo Erik.'],
        ['Erik hade ont i huvudet, så han gick hem tidigt.', '', 'A Erik le dolía la cabeza, así que se fue pronto a casa.'],
      ],
      questions: [
        ['¿Qué tiempo hacía?', 'Llovía y hacía frío', 'Hacía sol', 'Nevaba', 'Hacía calor'],
        ['¿Dónde está la tienda?', 'Al lado de la estación', 'Lejos del centro', 'Al lado del banco', 'Enfrente de su casa'],
        ['¿Qué compró?', 'Una chaqueta y un gorro', 'Zapatos', 'Un jersey', 'Un paraguas'],
        ['¿Por qué se fue Erik pronto?', 'Le dolía la cabeza', 'Tenía que trabajar', 'Llovía', 'Estaba cansado'],
      ],
    },
  ],
};

// Temas añadidos (A2 y B1) en sv-more.js: sus lecturas cuentan los temas desde el primero de ese archivo.
export default {
  ...base,
  levels: [...base.levels, ...more.levels],
  readings: [...base.readings, ...more.readings.map((r) => ({ ...r, level: r.level + base.levels.length }))],
};
