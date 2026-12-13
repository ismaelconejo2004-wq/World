// Coreano, ampliación: un tema más de A2 (con las frases de viaje) y dos temas de B1.
// Mismo formato que ko.js. En readings, "level" cuenta desde el primer tema de este archivo.
export default {
  levels: [
    {
      title: 'Describir y pedir',
      cefr: 'A2',
      dialog: {
        title: 'En la tienda de ropa', intro: 'Sofía busca un abrigo para el invierno. Fíjate en cómo se compara (보다 더) y en -아/어 주세요.',
        people: { A: 'Sofía', B: 'El dependiente' },
        lines: [
          ['B', '어서 오세요! 뭘 찾으세요?', 'eoseo oseyo! mwol chajeuseyo?', '¡Bienvenida! ¿Qué busca?', '찾으세요'],
          ['A', '겨울 코트를 찾아요. 요즘 너무 추워요.', 'gyeoul koteureul chajayo. yojeum neomu chuwoyo.', 'Busco un abrigo de invierno. Últimamente hace mucho frío.', '추워요'],
          ['B', '이 코트 어때요? 따뜻하고 가벼워요.', 'i koteu eottaeyo? ttatteuthago gabyeowoyo.', '¿Qué tal este abrigo? Es calentito y ligero.', '따뜻하고'],
          ['A', '예쁘지만 좀 작아요. 더 큰 거 있어요?', 'yeppeujiman jom jagayo. deo keun geo isseoyo?', 'Es bonito, pero un poco pequeño. ¿Tiene uno más grande?', '예쁘지만'],
          ['B', '네, 이거 보세요. 이게 그거보다 더 커요.', 'ne, igeo boseyo. ige geugeoboda deo keoyo.', 'Sí, mire este. Este es más grande que ese.', '보다'],
          ['A', '마음에 들어요! 입어 봐도 돼요?', 'maeume deureoyo! ibeo bwado dwaeyo?', '¡Me gusta! ¿Me lo puedo probar?', '마음에 들어요'],
          ['B', '그럼요. 저쪽에서 입어 보세요.', 'geureomyo. jeojjogeseo ibeo boseyo.', 'Claro. Pruébeselo allí.', '입어 보세요'],
          ['A', '이걸로 주세요. 카드로 계산해 주세요.', 'igeollo juseyo. kadeuro gyesanhae juseyo.', 'Me llevo este. Cóbreme con tarjeta, por favor.', '계산해 주세요'],
        ],
      },
      units: [
        {
          title: 'Unir frases', icon: '🔗',
          note: {
            text: '-고 une dos frases como "y": 싸고 맛있어요 (es barato y está rico). -지만 significa "pero": 비싸지만 좋아요. Entre frases separadas se usan 그리고 (y), 그런데 (pero, por cierto) y 그래서 (por eso).',
            ex: [['이 식당은 싸고 맛있어요', 'i sikdangeun ssago masisseoyo', 'Este restaurante es barato y está rico'], ['한국어는 어렵지만 재미있어요', 'hangugeoneun eoryeopjiman jaemiisseoyo', 'El coreano es difícil, pero divertido']],
          },
          items: [
            ['그리고', 'geurigo', 'Y (entre frases)'], ['그런데', 'geureonde', 'Pero / por cierto'], ['그래서', 'geuraeseo', 'Por eso'], ['하지만', 'hajiman', 'Sin embargo'],
            ['싸고', 'ssago', 'Barato y…'], ['비싸지만', 'bissajiman', 'Caro, pero…'], ['재미있어요', 'jaemiisseoyo', 'Es divertido', '😄'],
            ['어려워요', 'eoryeowoyo', 'Es difícil'], ['쉬워요', 'swiwoyo', 'Es fácil'], ['식당', 'sikdang', 'Restaurante', '🍽️'],
          ],
          s: [['한국어는|어렵지만|재미있어요', 'El coreano es difícil, pero divertido'], ['이|식당은|싸고|맛있어요', 'Este restaurante es barato y está rico'], ['비가|와요.|그래서|집에|있어요', 'Llueve. Por eso estoy en casa']],
        },
        {
          title: 'Describir', icon: '🎨',
          note: {
            text: 'Los adjetivos coreanos son verbos: se conjugan como ellos (크다 → 커요). Los que terminan en ㅂ cambian a 워요: 춥다 → 추워요, 어렵다 → 어려워요. Delante de un nombre llevan -(으)ㄴ: 큰 가방 (bolso grande), 작은 집 (casa pequeña).',
            ex: [['큰 가방을 샀어요', 'keun gabangeul sasseoyo', 'Compré un bolso grande']],
          },
          items: [
            ['커요', 'keoyo', 'Es grande'], ['작아요', 'jagayo', 'Es pequeño'], ['많아요', 'manayo', 'Hay mucho / muchos'], ['적어요', 'jeogeoyo', 'Hay poco'],
            ['길어요', 'gireoyo', 'Es largo'], ['짧아요', 'jjalbayo', 'Es corto'], ['예뻐요', 'yeppeoyo', 'Es bonito/a', '🌸'], ['가벼워요', 'gabyeowoyo', 'Es ligero'],
            ['무거워요', 'mugeowoyo', 'Es pesado', '🏋️'], ['따뜻해요', 'ttatteutaeyo', 'Es cálido / calentito'],
          ],
          s: [['사람이|많아요', 'Hay mucha gente'], ['이|가방은|무거워요', 'Este bolso pesa'], ['머리가|길어요', 'Tiene el pelo largo']],
        },
        {
          title: 'Pedir y ordenar', icon: '🙏',
          note: {
            text: '-아/어 주세요 pide un favor: 도와주세요 (ayúdeme), 기다려 주세요 (espere, por favor). -(으)세요 da instrucciones con cortesía: 앉으세요 (siéntese). -지 마세요 prohíbe: 가지 마세요 (no se vaya).',
            ex: [['사진 좀 찍어 주세요', 'sajin jom jjigeo juseyo', 'Hágame una foto, por favor'], ['여기 앉으세요', 'yeogi anjeuseyo', 'Siéntese aquí']],
          },
          items: [
            ['도와주세요', 'dowajuseyo', '¡Ayúdeme, por favor!', '🆘'], ['기다려 주세요', 'gidaryeo juseyo', 'Espere, por favor', '⏳'],
            ['사진 찍어 주세요', 'sajin jjigeo juseyo', 'Hágame una foto, por favor', '📷'], ['앉으세요', 'anjeuseyo', 'Siéntese'], ['들어오세요', 'deureooseyo', 'Pase / entre'],
            ['조심하세요', 'josimhaseyo', 'Tenga cuidado', '⚠️'], ['하지 마세요', 'haji maseyo', 'No lo haga'], ['걱정하지 마세요', 'geokjeonghaji maseyo', 'No se preocupe'],
            ['좀', 'jom', 'Un poco (suaviza la petición)'], ['계산해 주세요', 'gyesanhae juseyo', 'La cuenta, por favor', '🧾'],
          ],
          s: [['좀|기다려|주세요', 'Espere un momento, por favor'], ['걱정하지|마세요', 'No se preocupe'], ['여기|앉으세요', 'Siéntese aquí']],
        },
        {
          title: 'El tiempo y las estaciones', icon: '🌦️',
          note: {
            text: 'Para la lluvia y la nieve se dice "viene": 비가 와요 (llueve), 눈이 와요 (nieva). 덥다 (hacer calor) y 춥다 (hacer frío) son irregulares en ㅂ: 더워요, 추워요. Las estaciones van con 에: 여름에 = en verano.',
            ex: [['겨울에는 눈이 와요', 'gyeoureneun nuni wayo', 'En invierno nieva']],
          },
          items: [
            ['비가 와요', 'biga wayo', 'Llueve', '🌧️'], ['눈이 와요', 'nuni wayo', 'Nieva', '❄️'], ['더워요', 'deowoyo', 'Hace calor', '🥵'], ['추워요', 'chuwoyo', 'Hace frío', '🥶'],
            ['봄', 'bom', 'Primavera', '🌸'], ['여름', 'yeoreum', 'Verano', '☀️'], ['가을', 'gaeul', 'Otoño', '🍂'], ['겨울', 'gyeoul', 'Invierno', '⛄'],
            ['바람이 불어요', 'barami bureoyo', 'Hace viento', '💨'], ['맑아요', 'malgayo', 'Está despejado'],
          ],
          s: [['오늘|비가|와요', 'Hoy llueve'], ['여름에|더워요', 'En verano hace calor'], ['저는|가을을|좋아해요', 'Me gusta el otoño']],
        },
        {
          title: 'Comparar', icon: '⚖️',
          note: {
            text: 'Para comparar: A보다 (que A) + 더 (más): 서울이 부산보다 더 커요 (Seúl es más grande que Busan). El superlativo es 제일 o 가장: 제일 좋아요 (es lo mejor). 같아요 = es igual; 달라요 = es diferente.',
            ex: [['커피가 차보다 더 좋아요', 'keopiga chaboda deo joayo', 'Me gusta más el café que el té']],
          },
          items: [
            ['보다', 'boda', 'Que (al comparar)'], ['더', 'deo', 'Más'], ['제일', 'jeil', 'El más'], ['가장', 'gajang', 'El más (más formal)'],
            ['덜', 'deol', 'Menos'], ['같아요', 'gatayo', 'Es igual'], ['달라요', 'dallayo', 'Es diferente'], ['비슷해요', 'biseutaeyo', 'Es parecido'],
            ['마음에 들어요', 'maeume deureoyo', 'Me gusta (algo concreto)', '💖'], ['코트', 'koteu', 'Abrigo', '🧥'],
          ],
          s: [['서울이|부산보다|더|커요', 'Seúl es más grande que Busan'], ['이게|제일|좋아요', 'Este es el mejor'], ['이|코트가|마음에|들어요', 'Me gusta este abrigo']],
        },
        // Frases de viaje del «Pack Viajar a Corea» (Coreano Cero), repartidas en dos unidades.
        {
          title: 'De viaje: hablar y pedir', icon: '🧳',
          note: {
            text: 'Frases para cuando el coreano no llega. 못해요 dice que algo no se te da bien (잘 못해요 = «no lo hago bien»). -(으)ㄹ 수 있어요 es «poder»: 할 수 있어요? = «¿puede hacerlo?». 모르겠어요 es más suave que 몰라요: suena a «no sabría decirle».',
            ex: [['한국어 잘 못해요', 'hangugeo jal motaeyo', 'No hablo bien coreano'], ['영어 할 수 있어요?', 'yeongeo hal su isseoyo?', '¿Habla inglés?']],
          },
          items: [
            ['한국어 잘 못해요', 'hangugeo jal motaeyo', 'No hablo bien coreano'], ['영어 할 수 있어요?', 'yeongeo hal su isseoyo?', '¿Habla inglés?', '🇬🇧'],
            ['다시 말해 주세요', 'dasi malhae juseyo', 'Repítalo, por favor', '🔁'], ['천천히 말해 주세요', 'cheoncheonhi malhae juseyo', 'Habla más despacio, por favor', '🐢'],
            ['잘 모르겠어요', 'jal moreugesseoyo', 'No estoy seguro/a', '🤔'], ['추천해 주세요', 'chucheonhae juseyo', 'Recomiéndeme algo, por favor', '👍'],
            ['도와주세요', 'dowajuseyo', '¡Ayúdeme, por favor!', '🆘'],
          ],
          s: [['한국어|잘|못해요', 'No hablo bien coreano'], ['다시|말해|주세요', 'Repítalo, por favor'], ['영어|할 수|있어요?', '¿Habla inglés?']],
        },
        {
          title: 'De viaje: orientarse', icon: '🗺️',
          note: {
            text: 'Para preguntar dónde está algo: lugar + 어디예요? 여기가 어디예요? es «¿dónde es aquí?», o sea, «¿dónde estoy?». 얼마나 걸려요? pregunta cuánto tiempo se tarda, y 여기서 («desde aquí») + 가까워요? si algo está cerca.',
            ex: [['화장실 어디예요?', 'hwajangsil eodiyeyo?', '¿Dónde está el baño?'], ['여기서 가까워요?', 'yeogiseo gakkawoyo?', '¿Está cerca de aquí?']],
          },
          items: [
            ['화장실 어디예요?', 'hwajangsil eodiyeyo?', '¿Dónde está el baño?', '🚻'], ['여기가 어디예요?', 'yeogiga eodiyeyo?', '¿Dónde estoy?', '📍'],
            ['지도 있어요?', 'jido isseoyo?', '¿Tienen un mapa?', '🗺️'], ['와이파이 있어요?', 'waipai isseoyo?', '¿Tienen wifi?', '📶'],
            ['얼마나 걸려요?', 'eolmana geollyeoyo?', '¿Cuánto se tarda?', '⏱️'], ['여기서 가까워요?', 'yeogiseo gakkawoyo?', '¿Está cerca de aquí?'],
            ['길을 잃었어요', 'gireul ireosseoyo', 'Me he perdido', '😵'],
          ],
          s: [['여기가|어디예요?', '¿Dónde estoy?'], ['여기서|가까워요?', '¿Está cerca de aquí?'], ['길을|잃었어요', 'Me he perdido'], ['역까지|얼마나|걸려요?', '¿Cuánto se tarda hasta la estación?']],
        },
      ],
    },
    {
      title: 'Experiencias y planes',
      cefr: 'B1',
      dialog: {
        title: 'Planes para el futuro', intro: 'Jun y Sofía hablan de sus planes después de la universidad. Fíjate en -아서/어서 (porque) y en -(으)려고 해요 (tener intención de).',
        people: { A: 'Jun', B: 'Sofía' },
        lines: [
          ['A', '소피아 씨, 졸업하고 뭐 할 거예요?', 'sopia ssi, joreopago mwo hal geoyeyo?', 'Sofía, ¿qué harás después de graduarte?', '졸업하고'],
          ['B', '한국에서 일하려고 해요. 한국 회사에 취직하고 싶어요.', 'hangugeseo ilharyeogo haeyo. hanguk hoesae chwijikago sipeoyo.', 'Tengo intención de trabajar en Corea. Quiero entrar en una empresa coreana.', '일하려고'],
          ['A', '와, 멋있어요! 한국에 가 본 적이 있어요?', 'wa, meosisseoyo! hanguge ga bon jeogi isseoyo?', '¡Qué bien! ¿Has estado alguna vez en Corea?', '가 본 적이'],
          ['B', '네, 작년에 부산에 가 봤어요. 바다가 정말 예뻤어요.', 'ne, jangnyeone busane ga bwasseoyo. badaga jeongmal yeppeosseoyo.', 'Sí, el año pasado fui a Busan. El mar era precioso.', '가 봤어요'],
          ['A', '저는 아직 한 번도 외국에 가 본 적이 없어요.', 'jeoneun ajik han beondo oeguge ga bon jeogi eopseoyo.', 'Yo todavía no he estado nunca en el extranjero.', '한 번도'],
          ['B', '왜요? 바빠서요?', 'waeyo? bappaseoyo?', '¿Por qué? ¿Porque estás ocupado?', '바빠서요'],
          ['A', '네, 일이 많아서 시간이 없었어요. 그래서 내년에 유학 가기로 했어요.', 'ne, iri manaseo sigani eopseosseoyo. geuraeseo naenyeone yuhak gagiro haesseoyo.', 'Sí, tenía mucho trabajo y no tenía tiempo. Por eso he decidido irme a estudiar fuera el año que viene.', '가기로 했어요'],
          ['B', '좋은 생각이에요! 꼭 준비 잘 하세요.', 'joeun saenggagieyo! kkok junbi jal haseyo.', '¡Buena idea! Prepáralo bien, sin falta.', '준비'],
        ],
      },
      units: [
        {
          title: 'Experiencias', icon: '🌏',
          note: {
            text: '-아/어 보다 = probar a hacer algo: 먹어 봤어요 (lo he probado). Para hablar de experiencias: -(으)ㄴ 적이 있어요 (alguna vez he…) / 없어요 (nunca he…): 한국에 가 본 적이 있어요.',
            ex: [['김치를 먹어 본 적이 있어요?', 'gimchireul meogeo bon jeogi isseoyo?', '¿Has probado alguna vez el kimchi?'], ['한 번도 없어요', 'han beondo eopseoyo', 'Nunca (ni una vez)']],
          },
          items: [
            ['가 본 적이 있어요', 'ga bon jeogi isseoyo', 'He estado alguna vez'], ['먹어 봤어요', 'meogeo bwasseoyo', 'Lo he probado (comida)', '😋'],
            ['해 보세요', 'hae boseyo', 'Pruébelo, inténtelo'], ['적이 없어요', 'jeogi eopseoyo', 'Nunca lo he hecho'], ['한 번도', 'han beondo', 'Ni una vez'],
            ['외국', 'oeguk', 'El extranjero', '🌍'], ['경험', 'gyeongheom', 'Experiencia'], ['작년', 'jangnyeon', 'El año pasado'], ['처음', 'cheoeum', 'Por primera vez'],
            ['아직', 'ajik', 'Todavía'],
          ],
          s: [['한국에|가|본|적이|있어요?', '¿Has estado alguna vez en Corea?'], ['떡볶이를|처음|먹어|봤어요', 'Probé el tteokbokki por primera vez'], ['아직|한|번도|없어요', 'Todavía no, ni una vez']],
        },
        {
          title: 'Razones', icon: '❓',
          note: {
            text: '-아서/어서 da la razón de algo: 아파서 못 갔어요 (no fui porque estaba enfermo). No se usa con órdenes ni propuestas: ahí va -(으)니까: 비가 오니까 우산을 가져가세요. 때문에 va detrás de un nombre: 일 때문에 (por el trabajo).',
            ex: [['늦어서 죄송합니다', 'neujeoseo joesonghamnida', 'Perdone por llegar tarde'], ['추우니까 코트를 입으세요', 'chuunikka koteureul ibeuseyo', 'Como hace frío, ponte el abrigo']],
          },
          items: [
            ['아파서', 'apaseo', 'Porque estoy/estaba enfermo'], ['바빠서', 'bappaseo', 'Porque estoy ocupado'], ['늦어서', 'neujeoseo', 'Por llegar tarde'],
            ['많아서', 'manaseo', 'Porque hay mucho'], ['비가 오니까', 'biga onikka', 'Como llueve'], ['때문에', 'ttaemune', 'Por, a causa de'],
            ['왜냐하면', 'waenyahamyeon', 'Es que… / porque'], ['그러니까', 'geureonikka', 'Así que, por eso'], ['늦게', 'neutge', 'Tarde'], ['일찍', 'iljjik', 'Temprano'],
          ],
          s: [['아파서|학교에|못|갔어요', 'No fui a clase porque estaba enfermo/a'], ['늦어서|죄송합니다', 'Perdone por llegar tarde'], ['일|때문에|바빠요', 'Estoy ocupado por el trabajo']],
        },
        {
          title: 'Intenciones y planes', icon: '🎯',
          note: {
            text: '-(으)려고 해요 = tener intención de: 내년에 이사하려고 해요. -기로 했어요 = haber decidido: 유학 가기로 했어요. -(으)ㄹ 계획이에요 = tener el plan de.',
            ex: [['다음 달에 이사하려고 해요', 'daeum dare isaharyeogo haeyo', 'Pienso mudarme el mes que viene'], ['담배를 끊기로 했어요', 'dambaereul kkeunkiro haesseoyo', 'He decidido dejar de fumar']],
          },
          items: [
            ['하려고 해요', 'haryeogo haeyo', 'Tengo intención de hacerlo'], ['하기로 했어요', 'hagiro haesseoyo', 'He decidido hacerlo'], ['계획', 'gyehoek', 'Plan', '📝'],
            ['졸업', 'joreop', 'Graduación', '🎓'], ['취직', 'chwijik', 'Encontrar trabajo (entrar en una empresa)'], ['유학', 'yuhak', 'Estudiar en el extranjero', '✈️'],
            ['이사', 'isa', 'Mudanza', '📦'], ['준비', 'junbi', 'Preparación'], ['목표', 'mokpyo', 'Objetivo, meta', '🎯'], ['꼭', 'kkok', 'Sin falta'],
          ],
          s: [['내년에|유학|가려고|해요', 'Pienso irme a estudiar fuera el año que viene'], ['이사하기로|했어요', 'He decidido mudarme'], ['제|목표는|취직이에요', 'Mi objetivo es encontrar trabajo']],
        },
        {
          title: 'El trabajo', icon: '💼',
          note: {
            text: '출근하다 = ir al trabajo, 퇴근하다 = salir del trabajo. 회사원 es "empleado de oficina". Entre compañeros se usa mucho el cargo + 님: 팀장님 (jefe de equipo).',
            ex: [['몇 시에 퇴근해요?', 'myeot sie toegeunhaeyo?', '¿A qué hora sales del trabajo?']],
          },
          items: [
            ['회사원', 'hoesawon', 'Empleado/a de oficina', '🧑‍💼'], ['출근해요', 'chulgeunhaeyo', 'Voy al trabajo'], ['퇴근해요', 'toegeunhaeyo', 'Salgo del trabajo'],
            ['야근', 'yageun', 'Horas extra (de noche)', '🌙'], ['회의', 'hoeui', 'Reunión', '👥'], ['동료', 'dongnyo', 'Compañero/a de trabajo'],
            ['월급', 'wolgeup', 'Sueldo (mensual)', '💰'], ['면접', 'myeonjeop', 'Entrevista de trabajo'], ['휴가', 'hyuga', 'Vacaciones', '🏖️'], ['팀장님', 'timjangnim', 'Jefe/a de equipo'],
          ],
          s: [['오늘|야근해요', 'Hoy hago horas extra'], ['내일|면접이|있어요', 'Mañana tengo una entrevista'], ['아홉|시에|출근해요', 'Entro a trabajar a las nueve']],
        },
      ],
    },
    {
      title: 'Cortesía, salud y cultura',
      cefr: 'B1',
      dialog: {
        title: 'Visita a la abuela', intro: 'Minsu presenta a su amiga a su abuela. Fíjate en los honoríficos: -(으)시-, 드시다, 계시다, 말씀.',
        people: { A: 'Minsu', B: 'La abuela' },
        lines: [
          ['A', '할머니, 제 친구 소피아예요.', 'halmeoni, je chingu sopiayeyo.', 'Abuela, es mi amiga Sofía.', '할머니'],
          ['B', '어서 와요. 한국말을 잘하네요!', 'eoseo wayo. hangungmareul jalhaneyo!', 'Bienvenida. ¡Qué bien hablas coreano!', '잘하네요'],
          ['A', '할머니, 점심 드셨어요?', 'halmeoni, jeomsim deusyeosseoyo?', 'Abuela, ¿has comido ya?', '드셨어요'],
          ['B', '아직이야. 같이 먹자. 떡국을 만들었어.', 'ajigiya. gachi meokja. tteokgugeul mandeureosseo.', 'Todavía no. Comamos juntos. He hecho sopa de pasta de arroz.', '떡국'],
          ['A', '할아버지는 어디 계세요?', 'harabeojineun eodi gyeseyo?', '¿Dónde está el abuelo?', '계세요'],
          ['B', '방에서 주무셔. 감기에 걸리셨어.', 'bangeseo jumusyeo. gamgie geollisyeosseo.', 'Está durmiendo en su cuarto. Se ha resfriado.', '주무셔'],
          ['A', '약은 드셨어요? 병원에 가셔야 해요.', 'yageun deusyeosseoyo? byeongwone gasyeoya haeyo.', '¿Ha tomado la medicina? Tiene que ir al hospital.', '가셔야 해요'],
          ['B', '괜찮아. 푹 쉬면 나을 거야.', 'gwaenchana. puk swimyeon naeul geoya.', 'No pasa nada. Si descansa bien, se pondrá bien.', '쉬면'],
        ],
      },
      units: [
        {
          title: 'Honoríficos', icon: '🙇',
          note: {
            text: 'Para hablar con respeto de alguien mayor se añade -(으)시- al verbo: 가세요, 가셨어요. Algunos verbos cambian: 먹다 → 드시다, 자다 → 주무시다, 있다 → 계시다. También algunos nombres: 나이 → 연세 (edad), 이름 → 성함 (nombre), 집 → 댁 (casa).',
            ex: [['할머니께서 주무세요', 'halmeonikkeseo jumuseyo', 'La abuela está durmiendo'], ['성함이 어떻게 되세요?', 'seonghami eotteoke doeseyo?', '¿Cómo se llama usted?']],
          },
          items: [
            ['드세요', 'deuseyo', 'Coma / beba (honorífico)', '🍵'], ['주무세요', 'jumuseyo', 'Duerma / duerme (honorífico)', '😴'], ['계세요', 'gyeseyo', 'Está (honorífico)'],
            ['말씀', 'malsseum', 'Palabras (honorífico)'], ['연세', 'yeonse', 'Edad (honorífico)'], ['성함', 'seongham', 'Nombre (honorífico)'],
            ['댁', 'daek', 'Casa (honorífico)', '🏡'], ['드려요', 'deuryeoyo', 'Doy (a alguien mayor)', '🎁'], ['께서', 'kkeseo', 'Partícula de sujeto (honorífica)'],
            ['존댓말', 'jondaenmal', 'Lenguaje formal'],
          ],
          s: [['할아버지께서|주무세요', 'El abuelo está durmiendo'], ['연세가|어떻게|되세요?', '¿Cuántos años tiene usted?'], ['어머니께|선물을|드렸어요', 'Le di un regalo a mi madre']],
        },
        {
          title: 'Condiciones y obligación', icon: '⚖️',
          note: {
            text: '-(으)면 = si: 시간이 있으면 와요 (si tienes tiempo, ven). -아/어도 = aunque: 비가 와도 가요. -아/어야 해요 = tener que: 가야 해요. -아/어도 돼요 = se puede: 여기 앉아도 돼요?',
            ex: [['비가 오면 집에 있을 거예요', 'biga omyeon jibe isseul geoyeyo', 'Si llueve, me quedaré en casa'], ['내일 일찍 일어나야 해요', 'naeil iljjik ireonaya haeyo', 'Mañana tengo que levantarme temprano']],
          },
          items: [
            ['시간이 있으면', 'sigani isseumyeon', 'Si tengo tiempo'], ['비가 오면', 'biga omyeon', 'Si llueve'], ['괜찮으면', 'gwaenchaneumyeon', 'Si te parece bien'],
            ['아파도', 'apado', 'Aunque esté enfermo'], ['가야 해요', 'gaya haeyo', 'Tengo que ir'], ['해야 해요', 'haeya haeyo', 'Tengo que hacerlo'],
            ['해도 돼요', 'haedo dwaeyo', 'Se puede hacer'], ['하면 안 돼요', 'hamyeon an dwaeyo', 'No se puede hacer', '🚫'], ['일어나요', 'ireonayo', 'Me levanto'], ['만약', 'manyak', 'Si (por si acaso)'],
          ],
          s: [['시간이|있으면|같이|가요', 'Si tienes tiempo, vamos juntos'], ['여기서|사진을|찍어도|돼요?', '¿Se pueden hacer fotos aquí?'], ['내일|일찍|일어나야|해요', 'Mañana tengo que levantarme temprano']],
        },
        {
          title: 'Salud', icon: '🩺',
          note: {
            text: 'Para síntomas se usa la parte del cuerpo + 이/가 아파요: 머리가 아파요 (me duele la cabeza). "Resfriarse" es 감기에 걸리다. Al despedir a un enfermo se dice 푹 쉬세요 (descansa bien).',
            ex: [['감기에 걸렸어요', 'gamgie geollyeosseoyo', 'Me he resfriado']],
          },
          items: [
            ['병원', 'byeongwon', 'Hospital, clínica', '🏥'], ['약국', 'yakguk', 'Farmacia', '💊'], ['약', 'yak', 'Medicina'], ['감기', 'gamgi', 'Resfriado', '🤧'],
            ['열이 나요', 'yeori nayo', 'Tengo fiebre', '🌡️'], ['머리가 아파요', 'meoriga apayo', 'Me duele la cabeza', '🤕'], ['기침', 'gichim', 'Tos'],
            ['목', 'mok', 'Garganta, cuello'], ['배', 'bae', 'Tripa, barriga'], ['푹 쉬세요', 'puk swiseyo', 'Descanse bien'],
          ],
          s: [['어제부터|열이|나요', 'Tengo fiebre desde ayer'], ['약국에서|약을|샀어요', 'Compré la medicina en la farmacia'], ['목이|아파요', 'Me duele la garganta']],
        },
        {
          title: 'Cultura coreana', icon: '🏮',
          note: {
            text: 'Las dos grandes fiestas son 설날 (Año Nuevo lunar), cuando se come 떡국 y los jóvenes hacen 세배 (una reverencia) a los mayores, y 추석 (la fiesta de la cosecha, en otoño). Con los mayores se habla en 존댓말 y entre amigos en 반말.',
            ex: [['설날에 떡국을 먹어요', 'seollare tteokgugeul meogeoyo', 'En Año Nuevo se come tteokguk']],
          },
          items: [
            ['명절', 'myeongjeol', 'Fiesta tradicional'], ['설날', 'seollal', 'Año Nuevo lunar', '🧧'], ['추석', 'chuseok', 'Fiesta de la cosecha', '🌕'],
            ['한복', 'hanbok', 'Traje tradicional', '👘'], ['떡국', 'tteokguk', 'Sopa de pasta de arroz', '🍲'], ['세배', 'sebae', 'Reverencia de Año Nuevo'],
            ['반말', 'banmal', 'Lenguaje informal'], ['선배', 'seonbae', 'Compañero/a veterano/a'], ['후배', 'hubae', 'Compañero/a más nuevo/a'], ['고향', 'gohyang', 'Pueblo natal'],
          ],
          s: [['추석에|고향에|가요', 'En Chuseok voy a mi pueblo'], ['설날에|한복을|입어요', 'En Año Nuevo me pongo el hanbok'], ['선배한테|존댓말을|써요', 'Con los veteranos hablo de forma formal']],
        },
      ],
    },
  ],
  readings: [
    {
      level: 0, title: 'Mi estación favorita', icon: '🍂',
      lines: [
        ['한국에는 봄, 여름, 가을, 겨울이 있어요.', 'hangugeneun bom, yeoreum, gaeul, gyeouri isseoyo.', 'En Corea hay primavera, verano, otoño e invierno.'],
        ['여름은 덥고 비가 많이 와요.', 'yeoreumeun deopgo biga mani wayo.', 'El verano es caluroso y llueve mucho.'],
        ['겨울은 아주 추워요. 그래서 따뜻한 코트가 필요해요.', 'gyeoureun aju chuwoyo. geuraeseo ttatteutan koteuga piryohaeyo.', 'El invierno es muy frío. Por eso hace falta un abrigo calentito.'],
        ['저는 가을을 제일 좋아해요.', 'jeoneun gaeureul jeil joahaeyo.', 'A mí el otoño es lo que más me gusta.'],
        ['가을은 날씨가 맑고 산이 정말 예뻐요.', 'gaeureun nalssiga malgo sani jeongmal yeppeoyo.', 'En otoño el cielo está despejado y las montañas son preciosas.'],
        ['봄도 좋지만 사람이 너무 많아요.', 'bomdo jochiman sarami neomu manayo.', 'La primavera también está bien, pero hay demasiada gente.'],
      ],
      questions: [
        ['¿Cómo es el verano en Corea?', 'Caluroso y lluvioso', 'Frío y seco', 'Con mucha nieve', 'Fresco y despejado'],
        ['¿Qué hace falta en invierno?', 'Un abrigo calentito', 'Un paraguas', 'Un ventilador', 'Gafas de sol'],
        ['¿Qué estación le gusta más?', 'El otoño', 'La primavera', 'El verano', 'El invierno'],
        ['¿Qué problema tiene la primavera?', 'Hay demasiada gente', 'Hace mucho frío', 'Llueve mucho', 'Es muy corta'],
      ],
    },
    {
      level: 1, title: 'Mi viaje a Busan', icon: '🌊',
      lines: [
        ['작년 여름에 처음으로 부산에 가 봤어요.', 'jangnyeon yeoreume cheoeumeuro busane ga bwasseoyo.', 'El verano pasado fui a Busan por primera vez.'],
        ['서울에서 기차로 세 시간쯤 걸렸어요.', 'seoureseo gicharo se siganjjeum geollyeosseoyo.', 'Desde Seúl tardé unas tres horas en tren.'],
        ['부산은 바다가 아름다워서 유명해요.', 'busaneun badaga areumdawoseo yumyeonghaeyo.', 'Busan es famosa porque su mar es precioso.'],
        ['해운대에서 수영하고 시장에서 생선회를 먹어 봤어요.', 'haeundaeeseo suyeonghago sijangeseo saengseonhoereul meogeo bwasseoyo.', 'Nadé en Haeundae y probé pescado crudo en el mercado.'],
        ['비가 와서 하루는 호텔에 있었지만 정말 재미있었어요.', 'biga waseo haruneun hotere isseotjiman jeongmal jaemiisseosseoyo.', 'Como llovió, un día me quedé en el hotel, pero fue muy divertido.'],
        ['내년에는 친구하고 같이 다시 가기로 했어요.', 'naenyeoneneun chinguhago gachi dasi gagiro haesseoyo.', 'He decidido volver el año que viene con un amigo.'],
      ],
      questions: [
        ['¿Cuándo fue a Busan?', 'El verano pasado', 'El invierno pasado', 'Este año en primavera', 'Hace cinco años'],
        ['¿Cómo viajó desde Seúl?', 'En tren', 'En avión', 'En autobús', 'En coche'],
        ['¿Por qué se quedó un día en el hotel?', 'Porque llovió', 'Porque estaba enfermo/a', 'Porque estaba cansado/a', 'Porque tenía trabajo'],
        ['¿Qué ha decidido hacer?', 'Volver el año que viene con un amigo', 'Mudarse a Busan', 'No volver nunca', 'Ir a Japón'],
      ],
    },
    {
      level: 2, title: 'Chuseok en casa de los abuelos', icon: '🌕',
      lines: [
        ['추석은 한국의 큰 명절이에요.', 'chuseogeun hangugui keun myeongjeorieyo.', 'Chuseok es una gran fiesta tradicional de Corea.'],
        ['추석에는 많은 사람들이 고향에 가요.', 'chuseogeneun maneun saramdeuri gohyange gayo.', 'En Chuseok mucha gente va a su pueblo.'],
        ['저도 할머니 댁에 가서 가족들과 송편을 만들었어요.', 'jeodo halmeoni daege gaseo gajokdeulgwa songpyeoneul mandeureosseoyo.', 'Yo también fui a casa de mi abuela e hice songpyeon con la familia.'],
        ['할머니께서는 연세가 많으시지만 아주 건강하세요.', 'halmeonikkeseoneun yeonsega maneusijiman aju geonganghaseyo.', 'Mi abuela es muy mayor, pero está muy sana.'],
        ['밤에는 다 같이 밖에 나가서 보름달을 봤어요.', 'bameneun da gachi bakke nagaseo boreumdareul bwasseoyo.', 'Por la noche salimos todos juntos a ver la luna llena.'],
        ['길이 막혀서 집에 늦게 돌아왔지만 행복했어요.', 'giri makyeoseo jibe neutge dorawatjiman haengbokaesseoyo.', 'Había atasco y volvimos tarde a casa, pero fuimos felices.'],
      ],
      questions: [
        ['¿Qué hace mucha gente en Chuseok?', 'Ir a su pueblo', 'Ir a la playa', 'Trabajar más', 'Viajar al extranjero'],
        ['¿Qué hicieron en casa de la abuela?', 'Songpyeon', 'Kimchi', 'Tteokguk', 'Pizza'],
        ['¿Cómo está la abuela?', 'Es mayor pero está muy sana', 'Está enferma', 'Es joven', 'Vive sola en Seúl'],
        ['¿Por qué volvieron tarde?', 'Porque había atasco', 'Porque perdieron el tren', 'Porque llovía', 'Porque se quedaron dormidos'],
      ],
    },
  ],
};
