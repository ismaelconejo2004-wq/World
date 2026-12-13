// Chino, ampliación: un tema más de A2 (≈ HSK 2-3) y dos temas de B1 (≈ HSK 3-4).
// Mismo formato que zh.js. En readings, "level" cuenta desde el primer tema de este archivo.
export default {
  levels: [
    {
      title: 'Casa, rutinas y comparar',
      cefr: 'A2',
      dialog: {
        title: 'La casa nueva', intro: 'Anna se ha mudado y Wang Ming la llama. Fíjate en 比 (comparar), 正在 (estar haciendo) y 得 (cómo se hace algo).',
        people: { A: 'Wang Ming', B: 'Anna' },
        lines: [
          ['A', '安娜，你搬家了吗？', 'Ānnà, nǐ bānjiā le ma?', 'Anna, ¿ya te has mudado?', '搬家'],
          ['B', '搬了！新房子比以前的大。', 'bān le! xīn fángzi bǐ yǐqián de dà.', '¡Sí! La casa nueva es más grande que la de antes.', '比'],
          ['A', '有几个房间？', 'yǒu jǐ ge fángjiān?', '¿Cuántas habitaciones tiene?', '房间'],
          ['B', '两个卧室，一个客厅，厨房也很大。', 'liǎng ge wòshì, yí ge kètīng, chúfáng yě hěn dà.', 'Dos dormitorios, un salón, y la cocina también es grande.', '客厅'],
          ['A', '你现在在做什么呢？', 'nǐ xiànzài zài zuò shénme ne?', '¿Qué estás haciendo ahora?', '在做'],
          ['B', '我正在打扫房间，有点儿累。', 'wǒ zhèngzài dǎsǎo fángjiān, yǒudiǎnr lèi.', 'Estoy limpiando la casa; estoy un poco cansada.', '打扫'],
          ['A', '我明天去帮你吧！', 'wǒ míngtiān qù bāng nǐ ba!', '¡Mañana voy a ayudarte!', '帮'],
          ['B', '太好了！你做饭做得很好，我们一起吃饭。', 'tài hǎo le! nǐ zuò fàn zuò de hěn hǎo, wǒmen yìqǐ chī fàn.', '¡Genial! Tú cocinas muy bien: comemos juntos.', '做得很好'],
        ],
      },
      units: [
        {
          title: 'Comparar con 比', icon: '⚖️',
          note: {
            text: 'A 比 B + adjetivo: 我比他高 (soy más alto que él). Con 比 no se usa 很. Para negar: A 没有 B (那么) + adjetivo. Igualdad: A 跟 B 一样 + adjetivo. 最 = el más.',
            ex: [['今天比昨天冷', 'jīntiān bǐ zuótiān lěng', 'Hoy hace más frío que ayer'], ['我没有他那么高', 'wǒ méiyǒu tā nàme gāo', 'No soy tan alto como él']],
          },
          items: [
            ['比', 'bǐ', 'Que (al comparar)'], ['更', 'gèng', 'Todavía más'], ['最', 'zuì', 'El más'], ['一样', 'yíyàng', 'Igual'],
            ['差不多', 'chàbuduō', 'Más o menos igual'], ['长', 'cháng', 'Largo', '📏'], ['短', 'duǎn', 'Corto'], ['新', 'xīn', 'Nuevo'],
            ['旧', 'jiù', 'Viejo (cosas)'], ['胖', 'pàng', 'Gordo'],
          ],
          s: [['我|比|你|高', 'Soy más alto/a que tú'], ['这个|比|那个|贵', 'Este es más caro que ese'], ['我|最|喜欢|秋天', 'El otoño es lo que más me gusta']],
        },
        {
          title: 'La casa', icon: '🏠',
          note: {
            text: '住在 + lugar = vivir en: 我住在三楼 (vivo en el tercer piso). 楼 es el edificio o la planta; 层 cuenta plantas. 搬家 = mudarse.',
            ex: [['我住在三楼', 'wǒ zhù zài sān lóu', 'Vivo en el tercer piso']],
          },
          items: [
            ['房子', 'fángzi', 'Casa (edificio)', '🏠'], ['房间', 'fángjiān', 'Habitación'], ['客厅', 'kètīng', 'Salón', '🛋️'], ['厨房', 'chúfáng', 'Cocina', '🍳'],
            ['卧室', 'wòshì', 'Dormitorio', '🛏️'], ['洗澡', 'xǐzǎo', 'Ducharse, bañarse', '🚿'], ['搬家', 'bānjiā', 'Mudarse', '📦'], ['住', 'zhù', 'Vivir, alojarse'],
            ['楼', 'lóu', 'Edificio, planta', '🏢'], ['层', 'céng', 'Planta (clasificador)'],
          ],
          s: [['我|家|有|三|个|房间', 'Mi casa tiene tres habitaciones'], ['我|明天|搬家', 'Mañana me mudo'], ['厨房|很|小', 'La cocina es pequeña']],
        },
        {
          title: 'Estar haciendo algo', icon: '⏳',
          note: {
            text: '正在 o 在 + verbo (y a menudo 呢 al final) = estar haciendo algo: 我正在吃饭呢. La negación es 没在 + verbo: 我没在看电视.',
            ex: [['他正在打电话', 'tā zhèngzài dǎ diànhuà', 'Está hablando por teléfono'], ['你在做什么呢？', 'nǐ zài zuò shénme ne?', '¿Qué estás haciendo?']],
          },
          items: [
            ['正在', 'zhèngzài', 'Estar (haciendo algo)'], ['打电话', 'dǎ diànhuà', 'Llamar por teléfono', '📞'], ['看电视', 'kàn diànshì', 'Ver la tele', '📺'],
            ['上网', 'shàngwǎng', 'Navegar por internet', '🌐'], ['玩', 'wán', 'Jugar, divertirse'], ['做作业', 'zuò zuòyè', 'Hacer los deberes', '📝'],
            ['洗衣服', 'xǐ yīfu', 'Lavar la ropa', '🧺'], ['打扫', 'dǎsǎo', 'Limpiar', '🧹'], ['电脑', 'diànnǎo', 'Ordenador', '💻'], ['手机', 'shǒujī', 'Móvil', '📱'],
          ],
          s: [['我|正在|看电视', 'Estoy viendo la tele'], ['妈妈|在|洗衣服', 'Mamá está lavando la ropa'], ['你|在|做|什么？', '¿Qué estás haciendo?']],
        },
        {
          title: 'Cómo se hace: 得', icon: '🏃',
          note: {
            text: 'Para decir cómo se hace algo: verbo + 得 + adjetivo: 他跑得很快 (corre muy rápido). Si hay objeto, se repite el verbo: 她说中文说得很流利.',
            ex: [['他跑得很快', 'tā pǎo de hěn kuài', 'Corre muy rápido'], ['你说得很好', 'nǐ shuō de hěn hǎo', 'Lo dices muy bien']],
          },
          items: [
            ['得', 'de', 'Partícula de manera (verbo + 得)'], ['快', 'kuài', 'Rápido'], ['慢', 'màn', 'Lento'], ['早', 'zǎo', 'Temprano'],
            ['晚', 'wǎn', 'Tarde'], ['清楚', 'qīngchu', 'Claro'], ['流利', 'liúlì', 'Con fluidez'], ['认真', 'rènzhēn', 'Con cuidado, en serio'],
            ['跑', 'pǎo', 'Correr', '🏃'], ['唱', 'chàng', 'Cantar (verbo)', '🎤'],
          ],
          s: [['他|跑|得|很|快', 'Corre muy rápido'], ['你|说|得|很|好', 'Lo dices muy bien'], ['她|唱|得|很|好', 'Canta muy bien']],
        },
      ],
    },
    {
      title: 'Viajes y experiencias',
      cefr: 'B1',
      dialog: {
        title: 'Antes del viaje', intro: 'Anna y Wang Ming van a coger un avión a Xi’an. Fíjate en 过 (experiencias), 把 y los complementos (带来, 回去, 下来).',
        people: { A: 'Wang Ming', B: 'Anna' },
        lines: [
          ['A', '安娜，你把护照带来了吗？', 'Ānnà, nǐ bǎ hùzhào dàilai le ma?', 'Anna, ¿has traído el pasaporte?', '护照'],
          ['B', '带来了。机票和签证也在这儿。', 'dàilai le. jīpiào hé qiānzhèng yě zài zhèr.', 'Sí. El billete de avión y el visado también están aquí.', '签证'],
          ['A', '你去过西安吗？', 'nǐ qù guo Xī’ān ma?', '¿Has estado en Xi’an?', '去过'],
          ['B', '没去过。这是我第一次去。', 'méi qù guo. zhè shì wǒ dì yī cì qù.', 'No. Es la primera vez que voy.', '第一次'],
          ['A', '我去过两次，兵马俑非常有意思。', 'wǒ qù guo liǎng cì, bīngmǎyǒng fēicháng yǒu yìsi.', 'Yo he ido dos veces; los guerreros de terracota son muy interesantes.', '两次'],
          ['B', '糟糕！我把行李箱的钥匙忘在家里了。', 'zāogāo! wǒ bǎ xínglixiāng de yàoshi wàng zài jiā li le.', '¡Vaya! Me he dejado la llave de la maleta en casa.', '钥匙'],
          ['A', '别着急，我们回去拿吧，时间还来得及。', 'bié zháojí, wǒmen huíqu ná ba, shíjiān hái láidejí.', 'Tranquila, volvemos a por ella: todavía llegamos a tiempo.', '回去'],
          ['B', '好，我马上下来！', 'hǎo, wǒ mǎshàng xiàlai!', '¡Vale, bajo enseguida!', '下来'],
        ],
      },
      units: [
        {
          title: 'Experiencias con 过', icon: '🌏',
          note: {
            text: 'Verbo + 过 = haberlo hecho alguna vez: 我去过长城. La negación es 没(有)…过; 从来没…过 = nunca jamás. 次 cuenta las veces y va detrás del verbo: 我去过两次.',
            ex: [['我去过两次上海', 'wǒ qù guo liǎng cì Shànghǎi', 'He ido dos veces a Shanghái'], ['我从来没吃过北京烤鸭', 'wǒ cónglái méi chī guo Běijīng kǎoyā', 'Nunca he comido pato laqueado de Pekín']],
          },
          items: [
            ['次', 'cì', 'Vez (clasificador)'], ['旅游', 'lǚyóu', 'Viajar (por turismo)', '🧳'], ['长城', 'Chángchéng', 'La Gran Muralla', '🏯'], ['爬', 'pá', 'Subir, trepar', '🧗'],
            ['护照', 'hùzhào', 'Pasaporte', '🛂'], ['签证', 'qiānzhèng', 'Visado'], ['机场', 'jīchǎng', 'Aeropuerto', '🛫'], ['行李', 'xíngli', 'Equipaje', '🧳'],
            ['从来', 'cónglái', 'Nunca (con 没)'], ['酒店', 'jiǔdiàn', 'Hotel', '🏨'],
          ],
          s: [['你|爬|过|长城|吗？', '¿Has subido a la Gran Muralla?'], ['我|去|过|两|次', 'He ido dos veces'], ['我|从来|没|去|过|中国', 'Nunca he estado en China']],
        },
        {
          title: 'Complementos de resultado', icon: '🎯',
          note: {
            text: 'Detrás del verbo se pone el resultado de la acción: 看完 (terminar de leer), 听懂 (oír y entender), 找到 (buscar y encontrar), 写错 (escribir mal). La negación va con 没: 我没听懂.',
            ex: [['我听懂了', 'wǒ tīngdǒng le', 'Lo he entendido'], ['你找到钥匙了吗？', 'nǐ zhǎodào yàoshi le ma?', '¿Has encontrado las llaves?']],
          },
          items: [
            ['完', 'wán', 'Terminar (resultado)'], ['懂', 'dǒng', 'Entender'], ['到', 'dào', 'Llegar a, conseguir'], ['错', 'cuò', 'Equivocado'],
            ['找到', 'zhǎodào', 'Encontrar'], ['听懂', 'tīngdǒng', 'Entender (lo que se oye)', '👂'], ['看完', 'kànwán', 'Terminar de ver o leer'],
            ['做好', 'zuòhǎo', 'Dejar hecho'], ['写错', 'xiěcuò', 'Escribir mal'], ['钥匙', 'yàoshi', 'Llave', '🔑'],
          ],
          s: [['我|没|听懂', 'No lo he entendido'], ['你|看完|了|吗？', '¿Lo has terminado (de leer)?'], ['我|找到|钥匙|了', 'He encontrado las llaves']],
        },
        {
          title: 'Complementos de dirección', icon: '↩️',
          note: {
            text: '来 indica movimiento hacia quien habla y 去 alejándose: 进来 (entra aquí), 出去 (sal fuera). Un lugar va antes de 来/去: 他回家去了. Con 带 y 拿: 带护照来 (traer el pasaporte).',
            ex: [['请进来', 'qǐng jìnlai', 'Pasa, por favor'], ['他回家去了', 'tā huí jiā qù le', 'Se ha ido a casa']],
          },
          items: [
            ['进来', 'jìnlai', 'Entrar (hacia aquí)'], ['出去', 'chūqu', 'Salir (hacia fuera)', '🚪'], ['回来', 'huílai', 'Volver (aquí)'], ['上去', 'shàngqu', 'Subir (hacia allí)'],
            ['下来', 'xiàlai', 'Bajar (hacia aquí)'], ['过来', 'guòlai', 'Venir hacia aquí'], ['起来', 'qǐlai', 'Levantarse'], ['拿', 'ná', 'Coger, llevar en la mano'],
            ['带', 'dài', 'Llevar, traer (consigo)'], ['门', 'mén', 'Puerta', '🚪'],
          ],
          s: [['请|进来', 'Pasa, por favor'], ['我|马上|回来', 'Vuelvo enseguida'], ['你|带|护照|了|吗？', '¿Has traído el pasaporte?']],
        },
        {
          title: 'La construcción con 把', icon: '🫴',
          note: {
            text: '把 pone el objeto delante del verbo para decir qué se hace con él: 我把门关了 (he cerrado la puerta). El verbo no va solo: lleva 了, un complemento o un lugar: 把书放在桌子上.',
            ex: [['请把窗户打开', 'qǐng bǎ chuānghu dǎkāi', 'Abre la ventana, por favor'], ['我把钥匙丢了', 'wǒ bǎ yàoshi diū le', 'He perdido las llaves']],
          },
          items: [
            ['把', 'bǎ', 'Partícula que adelanta el objeto'], ['放', 'fàng', 'Poner, dejar'], ['关', 'guān', 'Cerrar, apagar'], ['开', 'kāi', 'Abrir, encender'],
            ['窗户', 'chuānghu', 'Ventana', '🪟'], ['桌子', 'zhuōzi', 'Mesa'], ['忘', 'wàng', 'Olvidar'], ['丢', 'diū', 'Perder'],
            ['收拾', 'shōushi', 'Ordenar, recoger', '🧹'], ['行李箱', 'xínglixiāng', 'Maleta'],
          ],
          s: [['我|把|钥匙|丢|了', 'He perdido las llaves'], ['请|把|行李|放|在|这儿', 'Deja el equipaje aquí, por favor'], ['她|把|房间|收拾|好|了', 'Ha ordenado la habitación']],
        },
      ],
    },
    {
      title: 'Trabajo y sociedad',
      cefr: 'B1',
      dialog: {
        title: 'La entrevista', intro: 'Anna tiene una entrevista de trabajo en Shanghái. Fíjate en los conectores: 因为, 不但…而且, 虽然…但是, 如果…就.',
        people: { A: 'El director', B: 'Anna' },
        lines: [
          ['A', '请坐。请先介绍一下你自己。', 'qǐng zuò. qǐng xiān jièshào yíxià nǐ zìjǐ.', 'Siéntese. Primero preséntese, por favor.', '介绍'],
          ['B', '我叫安娜，是西班牙人，在中国工作过两年。', 'wǒ jiào Ānnà, shì Xībānyá rén, zài Zhōngguó gōngzuò guo liǎng nián.', 'Me llamo Anna, soy española y he trabajado dos años en China.', '工作过'],
          ['A', '你为什么想来我们公司？', 'nǐ wèishénme xiǎng lái wǒmen gōngsī?', '¿Por qué quiere venir a nuestra empresa?', '为什么'],
          ['B', '因为贵公司不但很有名，而且很重视环保。', 'yīnwèi guì gōngsī búdàn hěn yǒumíng, érqiě hěn zhòngshì huánbǎo.', 'Porque su empresa no solo es famosa, sino que además da mucha importancia al medio ambiente.', '而且'],
          ['A', '我们这儿经常加班，你可以吗？', 'wǒmen zhèr jīngcháng jiābān, nǐ kěyǐ ma?', 'Aquí hacemos horas extra a menudo. ¿Le parece bien?', '加班'],
          ['B', '虽然有点儿累，但是我没问题。', 'suīrán yǒudiǎnr lèi, dànshì wǒ méi wèntí.', 'Aunque cansa un poco, para mí no hay problema.', '虽然'],
          ['A', '好。如果没有问题，你下个月就可以上班。', 'hǎo. rúguǒ méiyǒu wèntí, nǐ xià ge yuè jiù kěyǐ shàngbān.', 'Bien. Si no hay ningún problema, puede empezar el mes que viene.', '如果'],
          ['B', '太好了！谢谢您！', 'tài hǎo le! xièxie nín!', '¡Estupendo! ¡Muchas gracias!'],
        ],
      },
      units: [
        {
          title: 'Conectores', icon: '🔗',
          note: {
            text: '如果…就… = si…, entonces…; 虽然…但是… = aunque…; 不但…而且… = no solo…, sino también…; 一边…一边… = hacer dos cosas a la vez; 然后 = después.',
            ex: [['如果明天下雨，我就不去了', 'rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le', 'Si mañana llueve, no iré'], ['虽然很累，但是很高兴', 'suīrán hěn lèi, dànshì hěn gāoxìng', 'Aunque estoy cansado, estoy contento']],
          },
          items: [
            ['如果', 'rúguǒ', 'Si (condición)'], ['就', 'jiù', 'Entonces, ya'], ['虽然', 'suīrán', 'Aunque'], ['但是', 'dànshì', 'Pero'],
            ['不但', 'búdàn', 'No solo'], ['而且', 'érqiě', 'Sino también, además'], ['只要', 'zhǐyào', 'Con tal de que'], ['一边', 'yìbiān', 'Mientras (a la vez)'],
            ['然后', 'ránhòu', 'Después, luego'], ['另外', 'lìngwài', 'Por otro lado'],
          ],
          s: [['虽然|很|贵|但是|很|好吃', 'Aunque es caro, está muy rico'], ['我|一边|吃|一边|看电视', 'Como mientras veo la tele'], ['如果|下雨|我|就|不|去', 'Si llueve, no voy']],
        },
        {
          title: 'El trabajo', icon: '💼',
          note: {
            text: '在 + lugar + 工作 = trabajar en un sitio. 当 + profesión = trabajar de: 她当经理. 上班 / 下班 = entrar / salir del trabajo.',
            ex: [['我在一家公司当经理', 'wǒ zài yì jiā gōngsī dāng jīnglǐ', 'Trabajo de director en una empresa']],
          },
          items: [
            ['经理', 'jīnglǐ', 'Director/a, gerente', '🧑‍💼'], ['同事', 'tóngshì', 'Compañero/a de trabajo'], ['工资', 'gōngzī', 'Sueldo', '💰'], ['面试', 'miànshì', 'Entrevista de trabajo'],
            ['简历', 'jiǎnlì', 'Currículum', '📄'], ['加班', 'jiābān', 'Hacer horas extra'], ['开会', 'kāihuì', 'Tener una reunión', '👥'], ['辞职', 'cízhí', 'Dimitir, dejar el trabajo'],
            ['经验', 'jīngyàn', 'Experiencia'], ['上班', 'shàngbān', 'Ir a trabajar'],
          ],
          s: [['我|今天|要|加班', 'Hoy tengo que hacer horas extra'], ['我们|明天|开会', 'Mañana tenemos reunión'], ['他|有|很|多|经验', 'Tiene mucha experiencia']],
        },
        {
          title: 'Sociedad y medio ambiente', icon: '🌱',
          note: {
            text: '越来越 + adjetivo = cada vez más: 城市越来越大. 对…有好处 / 有坏处 = ser bueno / malo para…: 跑步对身体有好处.',
            ex: [['北京的变化越来越大', 'Běijīng de biànhuà yuè lái yuè dà', 'Pekín cambia cada vez más']],
          },
          items: [
            ['环境', 'huánjìng', 'Medio ambiente', '🌍'], ['污染', 'wūrǎn', 'Contaminación', '🏭'], ['保护', 'bǎohù', 'Proteger'], ['垃圾', 'lājī', 'Basura', '🗑️'],
            ['节约', 'jiéyuē', 'Ahorrar (recursos)'], ['交通', 'jiāotōng', 'Tráfico, transporte', '🚦'], ['城市', 'chéngshì', 'Ciudad', '🏙️'], ['农村', 'nóngcūn', 'Campo, zona rural', '🌾'],
            ['发展', 'fāzhǎn', 'Desarrollarse'], ['变化', 'biànhuà', 'Cambio'],
          ],
          s: [['我们|要|保护|环境', 'Tenemos que proteger el medio ambiente'], ['城市|越来越|大', 'La ciudad es cada vez más grande'], ['我们|要|节约|用|水', 'Tenemos que ahorrar agua']],
        },
        {
          title: 'La pasiva con 被', icon: '🚨',
          note: {
            text: '被 marca la pasiva, sobre todo para cosas desagradables: 我的钱包被偷了 (me han robado la cartera). Quien hace la acción va detrás de 被: 他被老师批评了 (el profesor le regañó).',
            ex: [['我的自行车被偷了', 'wǒ de zìxíngchē bèi tōu le', 'Me han robado la bici']],
          },
          items: [
            ['被', 'bèi', 'Partícula de pasiva'], ['偷', 'tōu', 'Robar'], ['撞', 'zhuàng', 'Chocar, atropellar'], ['批评', 'pīpíng', 'Criticar, regañar'],
            ['表扬', 'biǎoyáng', 'Elogiar'], ['骗', 'piàn', 'Engañar'], ['拿走', 'názǒu', 'Llevarse'], ['弄坏', 'nònghuài', 'Estropear'],
            ['打破', 'dǎpò', 'Romper'], ['钱包', 'qiánbāo', 'Cartera', '👛'],
          ],
          s: [['我|的|钱包|被|偷|了', 'Me han robado la cartera'], ['他|被|老师|表扬|了', 'El profesor le elogió'], ['手机|被|弄坏|了', 'El móvil se ha estropeado']],
        },
      ],
    },
  ],
  readings: [
    {
      level: 0, title: 'Mi casa nueva', icon: '🏠',
      lines: [
        ['我上个月搬家了。', 'wǒ shàng ge yuè bānjiā le.', 'Me mudé el mes pasado.'],
        ['新家在八楼，有三个房间。', 'xīn jiā zài bā lóu, yǒu sān ge fángjiān.', 'La casa nueva está en el octavo piso y tiene tres habitaciones.'],
        ['新家比以前的家大，可是房租也更贵。', 'xīn jiā bǐ yǐqián de jiā dà, kěshì fángzū yě gèng guì.', 'Es más grande que la de antes, pero el alquiler también es más caro.'],
        ['我最喜欢厨房，因为我喜欢做饭。', 'wǒ zuì xǐhuan chúfáng, yīnwèi wǒ xǐhuan zuò fàn.', 'Lo que más me gusta es la cocina, porque me gusta cocinar.'],
        ['我的室友是日本人，她说中文说得很流利。', 'wǒ de shìyǒu shì Rìběn rén, tā shuō Zhōngwén shuō de hěn liúlì.', 'Mi compañera de piso es japonesa y habla chino con mucha fluidez.'],
        ['现在她正在厨房做饭呢。', 'xiànzài tā zhèngzài chúfáng zuò fàn ne.', 'Ahora mismo está cocinando en la cocina.'],
      ],
      questions: [
        ['¿Cuándo se mudó?', 'El mes pasado', 'La semana pasada', 'Ayer', 'El año pasado'],
        ['¿En qué piso está la casa nueva?', 'En el octavo', 'En el tercero', 'En el primero', 'En el décimo'],
        ['¿Qué parte de la casa le gusta más?', 'La cocina', 'El salón', 'El dormitorio', 'El baño'],
        ['¿Cómo habla chino su compañera de piso?', 'Con mucha fluidez', 'Un poco', 'Muy despacio', 'No habla chino'],
      ],
    },
    {
      level: 1, title: 'Mi viaje a Xi’an', icon: '🏯',
      lines: [
        ['去年夏天，我第一次去西安旅游。', 'qùnián xiàtiān, wǒ dì yī cì qù Xī’ān lǚyóu.', 'El verano pasado fui de viaje a Xi’an por primera vez.'],
        ['我从北京坐火车去，坐了五个小时。', 'wǒ cóng Běijīng zuò huǒchē qù, zuò le wǔ ge xiǎoshí.', 'Fui en tren desde Pekín: tardé cinco horas.'],
        ['到了酒店以后，我才发现把手机忘在火车上了。', 'dào le jiǔdiàn yǐhòu, wǒ cái fāxiàn bǎ shǒujī wàng zài huǒchē shang le.', 'Al llegar al hotel me di cuenta de que me había dejado el móvil en el tren.'],
        ['我很着急，可是火车站的人帮我找到了。', 'wǒ hěn zháojí, kěshì huǒchēzhàn de rén bāng wǒ zhǎodào le.', 'Me preocupé mucho, pero la gente de la estación me lo encontró.'],
        ['第二天我去看了兵马俑，还爬了城墙。', 'dì èr tiān wǒ qù kàn le bīngmǎyǒng, hái pá le chéngqiáng.', 'Al día siguiente fui a ver los guerreros de terracota y subí a la muralla.'],
        ['西安的面条好吃极了，我一定还要再去一次。', 'Xī’ān de miàntiáo hǎochī jíle, wǒ yídìng hái yào zài qù yí cì.', 'Los fideos de Xi’an están buenísimos: seguro que vuelvo otra vez.'],
      ],
      questions: [
        ['¿Cómo fue a Xi’an?', 'En tren', 'En avión', 'En autobús', 'En coche'],
        ['¿Qué se dejó en el tren?', 'El móvil', 'El pasaporte', 'La maleta', 'Las llaves'],
        ['¿Quién le ayudó?', 'La gente de la estación', 'Un policía', 'Su amigo', 'Nadie'],
        ['¿Qué hizo el segundo día?', 'Ver los guerreros de terracota y subir a la muralla', 'Ir de compras', 'Descansar en el hotel', 'Volver a Pekín'],
      ],
    },
    {
      level: 2, title: 'Mi pueblo cambia', icon: '🌾',
      lines: [
        ['我的老家在一个小农村。', 'wǒ de lǎojiā zài yí ge xiǎo nóngcūn.', 'Mi pueblo natal es una pequeña aldea.'],
        ['十年前，那儿的空气很好，可是交通很不方便。', 'shí nián qián, nàr de kōngqì hěn hǎo, kěshì jiāotōng hěn bù fāngbiàn.', 'Hace diez años el aire era muy bueno, pero el transporte era muy incómodo.'],
        ['现在农村发展得越来越快，有了新的公路和超市。', 'xiànzài nóngcūn fāzhǎn de yuè lái yuè kuài, yǒu le xīn de gōnglù hé chāoshì.', 'Ahora el campo se desarrolla cada vez más rápido: hay carreteras nuevas y supermercados.'],
        ['但是垃圾也越来越多，河水被污染了。', 'dànshì lājī yě yuè lái yuè duō, héshuǐ bèi wūrǎn le.', 'Pero también hay cada vez más basura, y el río se ha contaminado.'],
        ['如果大家不保护环境，问题就会更严重。', 'rúguǒ dàjiā bù bǎohù huánjìng, wèntí jiù huì gèng yánzhòng.', 'Si no protegemos todos el medio ambiente, el problema será más grave.'],
        ['所以我们村现在一起节约用水，还把垃圾分类。', 'suǒyǐ wǒmen cūn xiànzài yìqǐ jiéyuē yòng shuǐ, hái bǎ lājī fēnlèi.', 'Por eso en nuestro pueblo ahora ahorramos agua entre todos y separamos la basura.'],
      ],
      questions: [
        ['¿Cómo era el transporte hace diez años?', 'Muy incómodo', 'Muy bueno', 'Igual que ahora', 'No había carreteras'],
        ['¿Qué hay ahora en el pueblo?', 'Carreteras nuevas y supermercados', 'Un aeropuerto', 'Fábricas', 'Un hospital grande'],
        ['¿Qué problema ha aparecido?', 'Más basura y el río contaminado', 'Hay menos gente', 'Hay mucho ruido', 'Falta agua'],
        ['¿Qué hacen ahora en el pueblo?', 'Ahorrar agua y separar la basura', 'Plantar árboles', 'Prohibir los coches', 'Mudarse a la ciudad'],
      ],
    },
  ],
};
