// Sueco, ampliación: un tema más de A2 y dos temas de B1.
// Mismo formato que sv.js. En readings, "level" cuenta desde el primer tema de este archivo (0 = primer tema de aquí).
export default {
  levels: [
    {
      title: 'Casa y rutinas',
      cefr: 'A2',
      dialog: {
        title: 'Un piso nuevo', intro: 'Erik enseña su piso nuevo a Lucía. Fíjate en los comparativos y en el perfecto (har + supino).',
        people: { A: 'Lucía', B: 'Erik' },
        lines: [
          ['A', 'Vilken fin lägenhet! Hur länge har du bott här?', '', '¡Qué piso tan bonito! ¿Cuánto tiempo llevas viviendo aquí?', 'har du bott'],
          ['B', 'Bara en månad. Den är större än min gamla lägenhet.', '', 'Solo un mes. Es más grande que mi piso antiguo.', 'större'],
          ['A', 'Och köket är jättefint!', '', '¡Y la cocina es preciosa!', 'köket'],
          ['B', 'Ja, men hyran är dyrare.', '', 'Sí, pero el alquiler es más caro.', 'hyran'],
          ['A', 'Har du redan köpt en ny soffa?', '', '¿Ya has comprado un sofá nuevo?', 'redan'],
          ['B', 'Nej, inte än. Jag har bara en säng och ett bord.', '', 'No, todavía no. Solo tengo una cama y una mesa.', 'säng'],
          ['A', 'När går du till jobbet på morgonen?', '', '¿A qué hora vas al trabajo por la mañana?', 'på morgonen'],
          ['B', 'Klockan åtta. Jag vaknar klockan sju, duschar och klär på mig.', '', 'A las ocho. Me despierto a las siete, me ducho y me visto.', 'klär på mig'],
        ],
      },
      units: [
        {
          title: 'Rutinas', icon: '⏰',
          note: {
            text: 'Algunos verbos llevan pronombre reflexivo: mig, dig, sig, oss, er, sig. Jag klär på mig (me visto), hon lägger sig (se acuesta). Las rutinas van en presente: Jag vaknar klockan sju.',
            ex: [['Jag vaknar klockan sju', 'iaa váak-nar kló-kan shuu', 'Me despierto a las siete'], ['Hon lägger sig sent', 'hun lé-ger sei seent', 'Se acuesta tarde']],
          },
          items: [
            ['vaknar', 'váak-nar', 'Me despierto / se despierta', '⏰'], ['går upp', 'goor up', 'Me levanto'], ['duschar', 'dúu-shar', 'Me ducho', '🚿'],
            ['klär på mig', 'kleer po mei', 'Me visto', '👔'], ['äter frukost', 'ée-ter frúu-kost', 'Desayuno', '🥣'],
            ['borstar tänderna', 'bósh-tar tén-de-na', 'Me lavo los dientes', '🪥'], ['lägger mig', 'lé-ger mei', 'Me acuesto', '🛏️'],
            ['på morgonen', 'po mó-ro-nen', 'Por la mañana', '🌅'], ['på kvällen', 'po kvé-len', 'Por la tarde-noche', '🌙'], ['varje dag', 'vár-ie daag', 'Cada día'],
          ],
          s: [['Jag|vaknar|klockan|sju', 'Me despierto a las siete'], ['Jag|duschar|på morgonen', 'Me ducho por la mañana'], ['Vi|äter frukost|varje dag', 'Desayunamos cada día']],
        },
        {
          title: 'La casa', icon: '🏠',
          note: {
            text: 'Muchas palabras de la casa son en-palabras (en lägenhet, en säng) y algunas ett-palabras (ett rum, ett fönster). En forma definida: rummet, köket, fönstret. Bo = vivir, hyra = alquilar.',
            ex: [['Lägenheten har tre rum', 'lée-gen-hee-ten haar tree rum', 'El piso tiene tres habitaciones']],
          },
          items: [
            ['en lägenhet', 'en lée-gen-heet', 'Un piso', '🏢'], ['ett rum', 'et rum', 'Una habitación'], ['köket', 'chœ́-ket', 'La cocina', '🍳'],
            ['vardagsrummet', 'váar-dags-ru-met', 'El salón', '🛋️'], ['sovrummet', 'sóov-ru-met', 'El dormitorio'], ['badrummet', 'báad-ru-met', 'El baño', '🛁'],
            ['en soffa', 'en só-fa', 'Un sofá'], ['en säng', 'en seng', 'Una cama', '🛏️'], ['ett fönster', 'et fœ́ns-ter', 'Una ventana', '🪟'], ['hyran', 'hýy-ran', 'El alquiler', '💶'],
          ],
          s: [['Köket|är|stort', 'La cocina es grande'], ['Jag|bor|i|en lägenhet', 'Vivo en un piso'], ['Hyran|är|dyr', 'El alquiler es caro']],
        },
        {
          title: 'Comparar', icon: '⚖️',
          note: {
            text: 'El comparativo se forma con -are y "än" (que): billig → billigare än. El superlativo con -ast: billigast. Irregulares frecuentes: stor → större → störst, liten → mindre → minst, bra → bättre → bäst, gammal → äldre → äldst.',
            ex: [['Stockholm är större än Uppsala', 'stók-holm eer stœ́r-re en úp-saa-la', 'Estocolmo es más grande que Uppsala']],
          },
          items: [
            ['större', 'stœ́r-re', 'Más grande'], ['mindre', 'mín-dre', 'Más pequeño'], ['bättre', 'bét-re', 'Mejor'], ['sämre', 'sém-re', 'Peor'],
            ['äldre', 'él-dre', 'Mayor (de edad)'], ['yngre', 'ýng-re', 'Más joven'], ['billigare', 'bí-li-ga-re', 'Más barato'],
            ['dyrare', 'dýy-ra-re', 'Más caro'], ['än', 'en', 'Que (al comparar)'], ['bäst', 'best', 'El mejor / lo mejor', '🏆'],
          ],
          s: [['Min|bror|är|äldre|än|jag', 'Mi hermano es mayor que yo'], ['Det här|är|billigare', 'Esto es más barato'], ['Kaffe|är|bättre|än|te', 'El café es mejor que el té']],
        },
        {
          title: 'El perfecto', icon: '✅',
          note: {
            text: 'El perfecto se forma con har + supino: Jag har ätit (he comido). Se usa para experiencias y cosas que llegan hasta ahora: Har du varit i Sverige? Con "redan" (ya), "aldrig" (nunca) e "inte än" (todavía no).',
            ex: [['Jag har aldrig varit i Kiruna', 'iaa haar ál-drig váa-rit i chíi-ru-na', 'Nunca he estado en Kiruna']],
          },
          items: [
            ['har ätit', 'haar ée-tit', 'He comido'], ['har varit', 'haar váa-rit', 'He estado'], ['har bott', 'haar bot', 'He vivido'],
            ['har sett', 'haar set', 'He visto'], ['har gjort', 'haar yuurt', 'He hecho'], ['har läst', 'haar lest', 'He leído'],
            ['aldrig', 'ál-drig', 'Nunca'], ['redan', 'rée-dan', 'Ya'], ['inte än', 'ín-te en', 'Todavía no'], ['någon gång', 'nóo-gon gong', 'Alguna vez'],
          ],
          s: [['Har|du|varit|i|Sverige?', '¿Has estado en Suecia?'], ['Jag|har|redan|ätit', 'Ya he comido'], ['Vi|har|aldrig|sett|snö', 'Nunca hemos visto nieve']],
        },
        {
          title: 'Posesivos', icon: '🔑',
          note: {
            text: 'El posesivo concuerda con la cosa: min bil (en), mitt hus (ett), mina böcker (plural). Igual din/ditt/dina, vår/vårt/våra. Hans, hennes y deras no cambian. "Sin" se usa cuando el dueño es el sujeto: Han tar sin bil (su propio coche).',
            ex: [['Det är mitt hus', 'de eer mit huus', 'Es mi casa'], ['Hon älskar sin katt', 'hun él-skar sin kat', 'Ella quiere a su (propio) gato']],
          },
          items: [
            ['min', 'min', 'Mi (con en-palabras)'], ['mitt', 'mit', 'Mi (con ett-palabras)'], ['mina', 'míi-na', 'Mis'], ['din', 'din', 'Tu'],
            ['hans', 'hans', 'Su (de él)'], ['hennes', 'hé-nes', 'Su (de ella)'], ['vår', 'voor', 'Nuestro/a'], ['deras', 'dée-ras', 'Su (de ellos)'],
            ['sin', 'sin', 'Su (propio)'], ['nyckeln', 'nýk-eln', 'La llave', '🔑'],
          ],
          s: [['Det|är|mitt|rum', 'Es mi habitación'], ['Var|är|nyckeln?', '¿Dónde está la llave?'], ['Deras|lägenhet|är|stor', 'Su piso (de ellos) es grande']],
        },
      ],
    },
    {
      title: 'Trabajo y opiniones',
      cefr: 'B1',
      dialog: {
        title: 'Una entrevista de trabajo', intro: 'Lucía tiene una entrevista en una empresa de Gotemburgo. Fíjate en las subordinadas: en ellas "inte" va delante del verbo.',
        people: { A: 'La jefa', B: 'Lucía' },
        lines: [
          ['A', 'Välkommen! Berätta lite om dig själv.', '', '¡Bienvenida! Háblame un poco de ti.', 'Berätta'],
          ['B', 'Jag heter Lucía och jag har jobbat som ingenjör i fem år.', '', 'Me llamo Lucía y he trabajado como ingeniera cinco años.', 'jobbat'],
          ['A', 'Varför vill du arbeta hos oss?', '', '¿Por qué quieres trabajar con nosotros?', 'Varför'],
          ['B', 'Eftersom jag tycker att ert företag är intressant.', '', 'Porque creo que vuestra empresa es interesante.', 'tycker'],
          ['A', 'Talar du svenska på jobbet?', '', '¿Hablas sueco en el trabajo?', 'jobbet'],
          ['B', 'Ja, men jag förstår inte allt när kollegorna pratar snabbt.', '', 'Sí, pero no lo entiendo todo cuando los compañeros hablan rápido.', 'kollegorna'],
          ['A', 'Det är inget problem. Kan du börja i augusti?', '', 'No hay problema. ¿Puedes empezar en agosto?', 'börja'],
          ['B', 'Ja, gärna! Jag hoppas att vi ses snart.', '', '¡Sí, con mucho gusto! Espero que nos veamos pronto.', 'hoppas'],
        ],
      },
      units: [
        {
          title: 'El trabajo', icon: '💼',
          note: {
            text: 'Arbeta y jobba significan lo mismo (jobba es más coloquial). "Som" sirve para la profesión: Jag arbetar som lärare. Para el lugar se usa "på": Jag arbetar på ett sjukhus.',
            ex: [['Jag arbetar som lärare', 'iaa ár-bee-tar som lée-ra-re', 'Trabajo de profesor/a']],
          },
          items: [
            ['ett jobb', 'et job', 'Un trabajo', '💼'], ['en kollega', 'en ko-lée-ga', 'Un compañero de trabajo'], ['chefen', 'shée-fen', 'El jefe / la jefa'],
            ['lönen', 'lœ́-nen', 'El sueldo', '💰'], ['söka jobb', 'sœ́-ka job', 'Buscar trabajo', '🔎'], ['en intervju', 'en in-ter-vyúu', 'Una entrevista'],
            ['heltid', 'héel-tiid', 'Jornada completa'], ['deltid', 'déel-tiid', 'Media jornada'], ['semester', 'se-més-ter', 'Vacaciones', '🏖️'],
            ['företaget', 'fœ́-re-taa-get', 'La empresa', '🏢'],
          ],
          s: [['Jag|söker|jobb|i|Göteborg', 'Busco trabajo en Gotemburgo'], ['Min|kollega|arbetar|deltid', 'Mi compañero/a trabaja media jornada'], ['Lönen|är|bra', 'El sueldo es bueno']],
        },
        {
          title: 'Frases subordinadas', icon: '🔗',
          note: {
            text: 'En la oración principal el verbo va en segundo lugar. En la subordinada (después de att, eftersom, när, om, fast…) no hay inversión, y "inte" va delante del verbo: Jag stannar hemma eftersom jag inte mår bra.',
            ex: [['Jag kommer inte eftersom jag inte har tid', 'iaa kó-mer ín-te é-ter-som iaa ín-te haar tiid', 'No vengo porque no tengo tiempo']],
          },
          items: [
            ['att', 'at', 'Que (conjunción)'], ['eftersom', 'é-ter-som', 'Porque, ya que'], ['när', 'neer', 'Cuando'], ['om', 'om', 'Si (condición)'],
            ['fast', 'fast', 'Aunque'], ['innan', 'ín-an', 'Antes de que'], ['medan', 'mée-dan', 'Mientras'], ['så att', 'so at', 'Para que, de modo que'],
            ['därför', 'dér-fœr', 'Por eso'], ['ifall', 'i-fál', 'Por si'],
          ],
          s: [['Jag|vet|att|du|inte|gillar|fisk', 'Sé que no te gusta el pescado'], ['Om|det|regnar|stannar|vi|hemma', 'Si llueve, nos quedamos en casa'], ['Hon|läser|medan|han|lagar mat', 'Ella lee mientras él cocina']],
        },
        {
          title: 'Planes y futuro', icon: '🔭',
          note: {
            text: 'Para el futuro hay tres formas: ska (plan decidido), kommer att (lo que va a pasar) y el presente con una expresión de tiempo: Jag reser imorgon. Tänker = pensar hacer algo; hoppas att = esperar que.',
            ex: [['Det kommer att regna imorgon', 'de kó-mer at rég-na i-mó-ron', 'Mañana va a llover'], ['Jag tänker plugga mer', 'iaa tén-ker plú-ga meer', 'Pienso estudiar más']],
          },
          items: [
            ['kommer att', 'kó-mer at', 'Va a (futuro)'], ['tänker', 'tén-ker', 'Pienso (hacer)'], ['hoppas', 'hó-pas', 'Espero (deseo)'], ['planerar', 'pla-née-rar', 'Planeo'],
            ['nästa år', 'nés-ta oor', 'El año que viene'], ['i framtiden', 'i frám-tii-den', 'En el futuro', '🔮'], ['kanske', 'kán-she', 'Quizás'],
            ['bestämmer mig', 'be-sté-mer mei', 'Me decido'], ['drömmer om', 'drœ́-mer om', 'Sueño con', '💭'], ['plugga', 'plú-ga', 'Estudiar (coloquial)', '📚'],
          ],
          s: [['Jag|ska|plugga|nästa år', 'El año que viene voy a estudiar'], ['Hon|drömmer om|att|resa', 'Ella sueña con viajar'], ['Det|kommer att|bli|bra', 'Va a salir bien']],
        },
        {
          title: 'Opinar', icon: '💬',
          note: {
            text: 'Tycker att = opinar (juicio personal): Jag tycker att filmen är bra. Tror att = creer (no estar seguro): Jag tror att han kommer. Håller med = estar de acuerdo.',
            ex: [['Jag tycker att det är roligt att lära sig svenska', 'iaa týk-er at de eer rúu-ligt at lée-ra sei svéns-ka', 'Creo que es divertido aprender sueco']],
          },
          items: [
            ['jag tycker att', 'iaa týk-er at', 'Opino que'], ['jag tror att', 'iaa truur at', 'Creo que (no estoy seguro)'], ['jag håller med', 'iaa hó-ler meed', 'Estoy de acuerdo', '👍'],
            ['enligt mig', 'éen-ligt mei', 'Según yo, en mi opinión'], ['viktigt', 'vík-tigt', 'Importante'], ['intressant', 'in-tre-sánt', 'Interesante'],
            ['tråkigt', 'tróo-kigt', 'Aburrido'], ['en fördel', 'en fœ́r-deel', 'Una ventaja'], ['en nackdel', 'en nák-deel', 'Un inconveniente'], ['självklart', 'shelv-klárt', 'Por supuesto'],
          ],
          s: [['Jag|tycker att|det|är|viktigt', 'Creo que es importante'], ['Jag|håller med|dig', 'Estoy de acuerdo contigo'], ['Det|är|en|stor|fördel', 'Es una gran ventaja']],
        },
      ],
    },
    {
      title: 'Viajes, salud y naturaleza',
      cefr: 'B1',
      dialog: {
        title: 'En el centro de salud', intro: 'Erik llama a la vårdcentral porque no se encuentra bien. Fíjate en cómo se describen los síntomas.',
        people: { A: 'La enfermera', B: 'Erik' },
        lines: [
          ['A', 'Vårdcentralen, hur kan jag hjälpa dig?', '', 'Centro de salud, ¿en qué puedo ayudarle?', 'hjälpa'],
          ['B', 'Hej, jag mår dåligt. Jag har feber och ont i halsen.', '', 'Hola, me encuentro mal. Tengo fiebre y me duele la garganta.', 'feber'],
          ['A', 'Hur länge har du varit sjuk?', '', '¿Cuánto tiempo llevas enfermo?', 'sjuk'],
          ['B', 'Sedan i söndags. Jag har inte kunnat sova.', '', 'Desde el domingo. No he podido dormir.', 'sova'],
          ['A', 'Jag bokar en tid åt dig imorgon klockan tio.', '', 'Te reservo una cita mañana a las diez.', 'bokar'],
          ['B', 'Tack! Behöver jag ett recept?', '', '¡Gracias! ¿Necesito una receta?', 'recept'],
          ['A', 'Det bestämmer läkaren. Drick mycket vatten och vila.', '', 'Eso lo decide el médico. Bebe mucha agua y descansa.', 'vila'],
          ['B', 'Det ska jag göra. Hej då!', '', 'Eso haré. ¡Adiós!', 'göra'],
        ],
      },
      units: [
        {
          title: 'Salud', icon: '🩺',
          note: {
            text: 'Para cómo te encuentras se usa må: Jag mår bra / dåligt. En Suecia primero se va a la vårdcentral (centro de salud). Las medicinas se compran en el apotek.',
            ex: [['Jag mår inte bra idag', 'iaa moor ín-te braa i-dáag', 'Hoy no me encuentro bien']],
          },
          items: [
            ['vårdcentralen', 'vóord-sen-tráa-len', 'El centro de salud', '🏥'], ['läkaren', 'lée-ka-ren', 'El médico', '🧑‍⚕️'], ['apoteket', 'a-pu-tée-ket', 'La farmacia', '💊'],
            ['ett recept', 'et re-sépt', 'Una receta (médica)'], ['feber', 'fée-ber', 'Fiebre', '🌡️'], ['förkyld', 'fœr-chýld', 'Resfriado/a', '🤧'],
            ['ont i halsen', 'unt i hál-sen', 'Dolor de garganta'], ['boka en tid', 'búu-ka en tiid', 'Pedir cita'], ['mår bra', 'moor braa', 'Me encuentro bien'],
            ['sjukskriven', 'shúuk-skrii-ven', 'De baja (médica)'],
          ],
          s: [['Jag|är|förkyld', 'Estoy resfriado/a'], ['Jag|vill|boka en tid', 'Quiero pedir cita'], ['Hon|är|sjukskriven|i|en|vecka', 'Está de baja una semana']],
        },
        {
          title: 'La pasiva con -s', icon: '🔄',
          note: {
            text: 'La pasiva más frecuente se forma añadiendo -s al verbo: man talar svenska → svenska talas. En pasado: huset byggdes 1920 (la casa se construyó en 1920). Con modales: det måste göras (hay que hacerlo).',
            ex: [['Svenska talas i Sverige och Finland', 'svéns-ka táa-las i své-rie o fín-land', 'El sueco se habla en Suecia y Finlandia'], ['Butiken stängs klockan sex', 'bu-tíi-ken stengs kló-kan seks', 'La tienda cierra a las seis']],
          },
          items: [
            ['talas', 'táa-las', 'Se habla'], ['säljs', 'selys', 'Se vende'], ['öppnas', 'œ́p-nas', 'Se abre'], ['stängs', 'stengs', 'Se cierra'],
            ['byggdes', 'býg-des', 'Se construyó', '🏗️'], ['måste göras', 'mós-te yœ́-ras', 'Hay que hacerlo'], ['finns', 'fins', 'Hay, existe'],
            ['kallas', 'ká-las', 'Se llama, se denomina'], ['hittades', 'hí-ta-des', 'Se encontró'], ['skrevs', 'skreevs', 'Se escribió', '✍️'],
          ],
          s: [['Biljetter|säljs|här', 'Aquí se venden billetes'], ['Museet|öppnas|klockan|tio', 'El museo abre a las diez'], ['Boken|skrevs|på|svenska', 'El libro se escribió en sueco']],
        },
        {
          title: 'Viajes', icon: '✈️',
          note: {
            text: 'Resa = viajar (y también "un viaje": en resa). Åka se usa para ir en un vehículo: åka tåg, åka buss. Utomlands = en el extranjero. Försenad = con retraso.',
            ex: [['Tåget är försenat', 'tóo-get eer fœ-shée-nat', 'El tren va con retraso']],
          },
          items: [
            ['en resa', 'en rée-sa', 'Un viaje', '🧳'], ['utomlands', 'úut-om-lands', 'En el extranjero', '🌍'], ['flyger', 'flýy-ger', 'Vuelo / vuela', '✈️'],
            ['en biljett', 'en bil-iét', 'Un billete', '🎫'], ['ett hotell', 'et hu-tél', 'Un hotel', '🏨'], ['försenad', 'fœ-shée-nad', 'Con retraso'],
            ['en sevärdhet', 'en sée-veerd-heet', 'Un lugar de interés'], ['en upplevelse', 'en úp-lee-vel-se', 'Una experiencia'], ['ett minne', 'et mí-ne', 'Un recuerdo'],
            ['åker tåg', 'óo-ker toog', 'Voy en tren', '🚆'],
          ],
          s: [['Vi|åker tåg|till|Malmö', 'Vamos en tren a Malmö'], ['Flyget|är|försenat', 'El vuelo va con retraso'], ['Det|var|en|fantastisk|upplevelse', 'Fue una experiencia fantástica']],
        },
        {
          title: 'Naturaleza y medio ambiente', icon: '🌲',
          note: {
            text: 'Allemansrätten (el derecho de acceso público) permite caminar, acampar una noche y coger setas y bayas en la naturaleza, siempre que no molestes ni estropees nada: "inte störa, inte förstöra".',
            ex: [['Man får tälta en natt', 'man foor tél-ta en nat', 'Se puede acampar una noche']],
          },
          items: [
            ['skogen', 'skúu-gen', 'El bosque', '🌲'], ['sjön', 'shœn', 'El lago', '🏞️'], ['fjällen', 'fié-len', 'La montaña (del norte)', '🏔️'],
            ['allemansrätten', 'á-le-mans-ré-ten', 'El derecho de acceso público'], ['tälta', 'tél-ta', 'Acampar', '⛺'], ['plocka svamp', 'pló-ka svamp', 'Coger setas', '🍄'],
            ['vandra', 'ván-dra', 'Hacer senderismo', '🥾'], ['miljön', 'mil-iœ́n', 'El medio ambiente'], ['återvinna', 'óo-ter-vi-na', 'Reciclar', '♻️'], ['skydda', 'shý-da', 'Proteger'],
          ],
          s: [['Vi|vandrar|i|fjällen', 'Hacemos senderismo en la montaña'], ['Man|får|plocka svamp|i|skogen', 'Se pueden coger setas en el bosque'], ['Vi|måste|skydda|miljön', 'Tenemos que proteger el medio ambiente']],
        },
      ],
    },
  ],
  readings: [
    {
      level: 0, title: 'La nueva casa de Johan', icon: '🏠',
      lines: [
        ['Johan har flyttat till en ny lägenhet i Uppsala.', '', 'Johan se ha mudado a un piso nuevo en Uppsala.'],
        ['Den är större än hans gamla lägenhet och har tre rum.', '', 'Es más grande que su piso antiguo y tiene tres habitaciones.'],
        ['Köket är litet, men vardagsrummet är stort och ljust.', '', 'La cocina es pequeña, pero el salón es grande y luminoso.'],
        ['Hyran är dyrare, så Johan bor där med sin vän Ali.', '', 'El alquiler es más caro, así que Johan vive allí con su amigo Ali.'],
        ['Varje morgon vaknar Johan klockan sex och duschar.', '', 'Cada mañana Johan se despierta a las seis y se ducha.'],
        ['Han har aldrig bott med en vän förut, men han tycker att det är roligt.', '', 'Nunca había vivido con un amigo, pero le parece divertido.'],
      ],
      questions: [
        ['¿Cómo es el piso nuevo comparado con el antiguo?', 'Más grande', 'Más pequeño', 'Más barato', 'Igual'],
        ['¿Qué parte de la casa es pequeña?', 'La cocina', 'El salón', 'El baño', 'El dormitorio'],
        ['¿Por qué vive con Ali?', 'Porque el alquiler es más caro', 'Porque Ali es su hermano', 'Porque no le gusta estar solo', 'Porque Ali trabaja allí'],
        ['¿A qué hora se despierta Johan?', 'A las seis', 'A las siete', 'A las ocho', 'A las diez'],
      ],
    },
    {
      level: 1, title: 'Mi primer trabajo en Suecia', icon: '💼',
      lines: [
        ['När jag kom till Sverige kunde jag inte mycket svenska.', '', 'Cuando llegué a Suecia no sabía mucho sueco.'],
        ['Jag sökte jobb i tre månader innan jag fick en intervju.', '', 'Busqué trabajo durante tres meses antes de conseguir una entrevista.'],
        ['Nu arbetar jag deltid på ett kafé i Göteborg.', '', 'Ahora trabajo media jornada en una cafetería de Gotemburgo.'],
        ['Mina kollegor är snälla och de pratar långsamt med mig.', '', 'Mis compañeros son amables y me hablan despacio.'],
        ['Jag tycker att det är viktigt att prata svenska varje dag, fast det är svårt.', '', 'Creo que es importante hablar sueco cada día, aunque sea difícil.'],
        ['Nästa år ska jag plugga på universitetet eftersom jag vill bli lärare.', '', 'El año que viene voy a estudiar en la universidad porque quiero ser profesora.'],
      ],
      questions: [
        ['¿Cuánto tiempo buscó trabajo?', 'Tres meses', 'Un mes', 'Un año', 'Una semana'],
        ['¿Dónde trabaja ahora?', 'En una cafetería', 'En una escuela', 'En un banco', 'En un hotel'],
        ['¿Cómo le hablan sus compañeros?', 'Despacio', 'En inglés', 'Muy rápido', 'No le hablan'],
        ['¿Por qué va a estudiar en la universidad?', 'Quiere ser profesora', 'Quiere ganar más dinero', 'Se lo pide su jefe', 'Quiere volver a España'],
      ],
    },
    {
      level: 2, title: 'El derecho de acceso público', icon: '🌲',
      lines: [
        ['I Sverige finns allemansrätten.', '', 'En Suecia existe el derecho de acceso público.'],
        ['Den betyder att alla får vandra i skogen och bada i sjöar.', '', 'Significa que todo el mundo puede pasear por el bosque y bañarse en los lagos.'],
        ['Man får också tälta en natt och plocka bär och svamp.', '', 'También se puede acampar una noche y coger bayas y setas.'],
        ['Men man måste visa respekt för naturen och för människorna som bor där.', '', 'Pero hay que respetar la naturaleza y a la gente que vive allí.'],
        ['Skräp ska tas med hem och djuren får inte störas.', '', 'La basura hay que llevársela a casa y no se puede molestar a los animales.'],
        ['Regeln är enkel: inte störa, inte förstöra.', '', 'La regla es sencilla: no molestar, no estropear.'],
      ],
      questions: [
        ['¿Qué permite el derecho de acceso público?', 'Pasear, bañarse y acampar en la naturaleza', 'Cazar en cualquier sitio', 'Construir una casa en el bosque', 'Hacer fuego en cualquier momento'],
        ['¿Cuánto tiempo se puede acampar?', 'Una noche', 'Una semana', 'Un mes', 'No se puede'],
        ['¿Qué hay que hacer con la basura?', 'Llevársela a casa', 'Enterrarla', 'Dejarla en el lago', 'Quemarla'],
        ['¿Cuál es la regla?', 'No molestar, no estropear', 'Pagar una entrada', 'Ir siempre con guía', 'No hacer ruido de noche'],
      ],
    },
  ],
};
