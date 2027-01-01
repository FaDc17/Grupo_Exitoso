(function () {
  'use strict';

  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    const liveReload = document.createElement('script');
    liveReload.src = 'http://localhost:35729/livereload.js?snipver=1';
    liveReload.async = true;
    document.head.appendChild(liveReload);
  }

  const seed = {
    contentVersion: 2,
    hero: {
      label: 'Desde el 3 de octubre de 2024',
      title: 'GRUPO EXITOSO',
      subtitle: '…y un fracasado (J) 🕯️',
      welcome: '12 caballeros, una gestión legendaria, 9 partidos perdidos y una autodomada histórica.',
      button1: 'Conoce al plantel',
      button1Link: '#miembros',
      button2: 'Mira los Adwards 2026',
      button2Link: '#premios',
      stats: '12 miembros · +2 años de historia · 5 premios entregados · 9 partidos sin ganar · 1 autodomada histórica.',
      image: '',
      marquee: 'PASEN CP · C ON · 9 PARTIDOS · FIRME · GO LEFT · BILLAR NO · LA AUTODOMADA MÁS GRANDE DE LA HISTORIA'
    },
    members: [
      {id:'m1', name:'Fabián', photo:'', nick:'Carlos Zambrano', career:'Ingeniería de Sistemas — 6to ciclo', state:'El gestor del grupo', description:'El que organiza, cobra el Yape y cierra los debates con un “calla kk”. Fanático del fútbol, dueño del “Wazaaaa” y archivista oficial de las autodomadas ajenas.', message:'La autodomada más grande de la historia.', messageDate:'18/11/2026', count:'18,107'},
      {id:'m2', name:'Kaleb', photo:'', nick:'9 partidos (a.k.a. “Justin” en el chat)', career:'Derecho', state:'Racha negativa activa', description:'El hombre de los 9 partidos sin ganar. Según él, “promediaba buenos goles” y era “Kiki en el Madrid, sin Champions”. Su respuesta para todo es “C on”.', message:'9 de 500 💆', messageDate:'04/12/2026', count:'8,731'},
      {id:'m3', name:'Jhoncito', photo:'', nick:'Zombie', career:'Ingeniería de Sistemas', state:'Autodomado oficial', description:'Leyenda del 1 vs 1 contra Fabián, defensor de López Chau en el debate y autor de la autodomada más grande de la historia. Aparece a cualquier hora a pedir revancha en el Left.', message:'Ya dije, seré la revelación.', messageDate:'13/08/2026', count:'4,627'},
      {id:'m4', name:'Luis', photo:'', nick:'Gay', career:'Ingeniería de Sistemas', state:'El que llegó en marzo y se quedó', description:'Apareció en el chat el 4 de marzo de 2026 y se metió entre los que más hablan. Paga rápido cuando le toca, mete golazos y no deja que lo jodan.', message:'No jodas oe.', messageDate:'01/04/2026', count:'3,268'},
      {id:'m5', name:'Checho', photo:'', nick:'Fantasma', career:'Ingeniería de Sistemas (sufriendo)', state:'Sobreviviendo al ciclo', description:'El creador del legendario “Pasen cp”. Se autopostuló para el premio al más malo del left con un “faltó yo bro” y sobrevive al ciclo como puede.', message:'Pasen cp.', messageDate:'27/04/2025', count:'2,350'},
      {id:'m6', name:'Delegado', photo:'', nick:'El dibujito · El sin cuello · Bola 8', career:'Ingeniería Industrial', state:'Gerente de la pichanga', description:'Tiene el número de la seño para separar la cancha del Chávez. Al billar le dice no, pero para la pichanga siempre está.', message:'Digan para separar cancha en el Chávez, tengo el número de la seño.', messageDate:'21/06/2026', count:'1,749'},
      {id:'m7', name:'Eduardo', photo:'', nick:'zzz', career:'Ingeniería de Sistemas', state:'Pera un toque', description:'El de “pera un toque” y “ya p saquen cancha”. Aparece, yapea y se vuelve a dormir.', message:'ya p saquen cancha.', messageDate:'21/06/2026', count:'190'},
      {id:'m8', name:'Pino', photo:'', nick:'Miraflores', career:'Ingeniería de Sistemas', state:'Crack en el fútbol, malo en el left', description:'El hombre del Left 4 Dead 2: pregunta todos los días si juegan y nunca falta su “¿?” al final. En el fútbol, el chat lo tiene catalogado como crack. Un hombre de contrastes.', message:'Hoy amanecida para jugar Left 4 Dead 2 ¿?', messageDate:'24/12/2026', count:'317'},
      {id:'m9', name:'Sandro', photo:'', nick:'Ausente', career:'Chambeador', state:'El que pide contexto', description:'Aparece después de días y pregunta “contexto” porque no entiende nada.', message:'contexto / por q no entiendo nd.', messageDate:'17/09/2026', count:'325'},
      {id:'m10', name:'Roy', photo:'', nick:'El pobre', career:'Chambeador', state:'La revelación · El perdido que volvió', description:'Lo dimos por perdido y volvió al grupo el 5 de diciembre de 2026. En menos de un mes ya estaba jugando Left, pidiendo versus y preguntando “Left?” cada noche.', message:'K FUE COMO VAN.', messageDate:'05/12/2026', count:'268'},
      {id:'m11', name:'Rafael', photo:'', nick:'Q.E.P.D', career:'Nutrición (?)', state:'El resucitado', description:'El chat lo daba por muerto, pero volvió el 12 de junio de 2026 con un “Volví 😈” y pidió admin porque “lo merecía”. También pidió que agregaran a Roy.', message:'Volví 😈', messageDate:'12/06/2026', count:'198'},
      {id:'m12', name:'Edwin', photo:'', nick:'EL DURO', career:'Tiktoker', state:'Streamer exitoso en proceso', description:'Hermano de Pino y el tiktoker oficial del grupo. Se define como “un streamer exitoso en proceso” y el chat lo eligió como el más tacaño del año. Él ni se inmuta.', message:'Feliz navidad pe basuras.', messageDate:'25/12/2026', count:'383'}
    ],
    awards: [
      {id:'a1', category:'EL MÁS TACAÑO DEL AÑO', winner:'Edwin “EL DURO”', photo:'', description:'El tiktoker del grupo resultó más tacaño que nadie. Según el chat, ni pagaría a un clípero.', evidence:'• Fabián (21/03/2026): “Tu crees q Edwin con lo tacaño q es, pagaría a un clipero.”\n• Jhoncito (21/03/2026): “Tacaño haciendo ayuda social 🕊️” / “De 10 soles se kda con 9.”\n• Fabián (16/05/2026): “Creo q edwin vive en una realidad alterna en donde sus 20 soles al mes si Valen algo.”'},
      {id:'a2', category:'EL MÁS CRACK EN EL FÚTBOL', winner:'Pino “Miraflores”', photo:'', description:'En la cancha se nota. El chat ya lo tenía catalogado como crack desde hace tiempo.', evidence:'• Kaleb (10/12/2025): “TE CREOOO PINO SISISISI AY PINO Q CRACK 🗣️🗣️🗣️”\n• Kaleb (13/12/2025): “Q tienes q decir del señor pino q lo tienes catalogado como crack”'},
      {id:'a3', category:'PERSONAJE REVELACIÓN', winner:'Roy “El pobre”', photo:'', description:'Lo encontramos perdido y volvió al grupo recientemente. En menos de un mes ya estaba jugando Left, pidiendo versus y dejando su “Left?” en cada noche.', evidence:'• “Añadiste a ROY.” (05/12/2026, 10:44 p. m.)\n• ROY: “K FUE COMO VAN.” (05/12/2026, 10:50 p. m.) — primer mensaje al volver.\n• Rafael: “Agreguen a roy” (12/06/2026)\n• Pino (28/12/2026): “@ROY para cuando el versus en Left 4 Dead 2 ¿?”\n• ROY (26/12/2026): “Left?”'},
      {id:'a4', category:'EL MÁS MALO DEL LEFT', winner:'Pino “Miraflores”', photo:'', description:'Sí hay mensajes de eso. El crack del fútbol es el mismo que en el Left es catalogado como malo.', evidence:'• Fabián (23/06/2025): “Pino es un malo en left.”\n• Erick (17/03/2025): “Toy seguro que c pino juega con una mano al left.”\n• Fabián (26/12/2025): “Oe firme la gente de pino no tiene nivel en el left xd.”'},
      {id:'a5', category:'EL QUE MEJOR JUEGA LEFT', winner:'Fabián DC “Carlos Zambrano”', photo:'', description:'Por consistencia: es el que arma las noches de Left, invita a todos y aparece cuando se necesita. Además, él mismo lo tiene clarísimo.', evidence:'• Fabián (18/10/2025): “Yo te puedo decir q soy mucho mejor q checho en left.”\n• Diciembre 2026: es el organizador habitual de las noches de Left y el que más presente está.'}
    ],
    moments: [
      {id:'d1', date:'16/09/2026 (recordado hasta el 04/12/2026)', title:'LOS 9 PARTIDOS DE KALEB (“JUSTIN”)', context:'En una discusión futbolera, Fabián le sacó en cara a Kaleb (que en el chat aparece como “Justin”) que llevaba 9 partidos seguidos sin ganar. Kaleb se defendió: “Mi equipo perdía, pero yo cumplía”, “Promediaba buenos goles” y “Yo era Kiki en el madrid”. Fabián respondió “Sin champions” y remató: “Hasta al punto de botar a tu mejor amigo Sergio Díaz”. Al día siguiente el grupo usó la racha para burlarse de Cienciano (“Aplicaron la de justin y su tactica de 9 partidos perdidos”) y el 24/09 Fabián bromeó con que “la fifa amenazo a justin para que perdiera esos 9 partidos seguidos”. El 04/12 Kaleb lo resumió con un “9 de 500 💆”.', quotes:'Fabián: “9 partidos llenos de derrota.”\nKaleb: “Yo era Kiki en el madrid.” → Fabián: “Sin champions.”\nKaleb: “9 de 500 💆”', photo:''},
      {id:'d2', date:'05/05/2026 · 13/08/2026 · 21/06/2026', title:'LOS DÍAS RÉCORD DEL GRUPO', context:'Días en que el grupo no paró de hablar de fútbol y eFootball. El récord fue el 5 de mayo de 2026 con 1,486 mensajes en un solo día, seguido por el 13 de agosto con 1,420. El 21 de junio, con 1,091 mensajes, además se armó la pichanga: Eduardo tiró el “ya p saquen cancha” y el Delegado respondió con el contacto de la seño para separar la cancha del Chávez.', quotes:'Eduardo: “ya p saquen cancha.”\nDelegado: “Digan para separar cancha en el Chávez, tengo el número de la seño.”\nLuis: “por amor al fútbol.”', photo:''},
      {id:'d3', date:'Marzo 2026 (01, 02, 04 y 17) · Diciembre 2026 (26–30)', title:'LAS NOCHES DE LEFT 4 DEAD 2 Y EL 1 VS 1 FABIÁN VS JHONCITO', context:'El Left 4 Dead 2 fue el juego oficial del grupo. En marzo de 2026 Jhoncito retó a Fabián a un 1 vs 1: lo pidió el 1, 2 y 4 de marzo. El 17 de marzo Fabián lo presumió: “En 1 vs 1 te gané 2/2, domado 🗣️🗣️🗣️”. Jhoncito respondió: “¿Pero cuándo he rageado?”. En diciembre el grupo revivió el Left: Pino preguntando casi todos los días “¿Juegan Left 4 Dead 2?”, Jhoncito anunciando “El último left se juega el 30 de dic bro” y Roy sumándose con su “Left?”.', quotes:'Jhoncito: “Le digo a Fabi 1 vs 1” (02/03/2026).\nFabián: “En 1 vs 1 te gané 2/2, domado 🗣️🗣️🗣️” (17/03/2026).\nJhoncito: “¿Pero cuándo he rageado?”\nJhoncito: “El último left se juega el 30 de dic bro” (26/12/2026).\nPino: “¿Juegan Left 4 Dead 2?” (diciembre 2026).\nRoy: “Left?” (26/12/2026 y 29/12/2026).', photo:''},
      {id:'d4', date:'19/08/2026 · 01/12/2026 · 17/12/2026', title:'EL BILLAR: UNA IDA CONFIRMADA Y UN “NO” ETERNO', context:'El billar es el plan que nunca muere. Fabián le recordó al Delegado que sí habían ido alguna vez (“si fuimos al billar contigo no?”), pero cuando lo volvió a invitar el 1 de diciembre la respuesta fue un rotundo “Billar no”. Aun así, el 17 de diciembre Fabián seguía insistiendo con “venir a jugar billar”.', quotes:'Fabián: “@Delegado si fuimos al billar contigo no?”\nFabián: “go billar” → Delegado: “Billar no.”\nFabián: “venir a jugar billar” (17/12/2026).', photo:''},
      {id:'d5', date:'23/03/2026 (recordado el 16/09/2026 y el 18/11/2026)', title:'LA AUTODOMADA MÁS GRANDE DE LA HISTORIA', context:'Era noche de debate electoral y el grupo lo seguía en vivo. Jhoncito salió a defender a López Chau y a criticar a quienes lo criticaban: “Puro down le critica” y “Solo dijo q maximo el 10% chaparia pal peru”. Pero en un momento se le escapó: “Pero lopez tmb es down” y luego admitió: “Y le dije down a lopez chau x otro tema”. Fabián le marcó la contradicción: si supuestamente solo los “down” criticaban a López Chau, y Jhoncito acababa de criticarlo, entonces él también era “down”. Jhoncito intentó safar diciendo que hablaba “sobre un tema en especifico” y que “Utds son los downs”. Kaleb ya lo había sentenciado: “Su ingenio domó a su ignorancia, por ende se autodoma 🦖” y “Domada de la noche”. Fabián cerró con un “Bien dome dos veces”. La leyenda siguió creciendo: el 16/09/2026 Fabián lo recordó (“Desde q apoyaba a López Chau… y se autodomó”) y el 18/11/2026 lo bautizó como “La autodomada más grande de la historia”.', quotes:'Jhoncito: “Puro down le critica.”\nJhoncito: “Solo dijo q maximo el 10% chaparia pal peru.”\nJhoncito: “Pero lopez tmb es down.”\nJhoncito: “Y le dije down a lopez chau x otro tema.”\nFabián: “Osea tú dices q puro down lo crítica, pero después de eso dijiste q chau es down, osea eres down?”\nJhoncito: “Utds son los downs.”\nKaleb: “Su ingenio domó a su ignorancia, por ende se autodoma 🦖.”\nFabián: “Bien dome dos veces.”\nJoyas extra de esa noche (Jhoncito): “Para la agricultura se necesita agua” y “T en la plaza con los viejitos de comunismo”.', photo:''},
      {id:'d6', date:'27/04/2025 (recordado el 13/01/2026)', title:'“PASEN CP”', context:'Checho escribió “Aver cp”, “Cp” y “Que es cp” pensando que “cp” era “captura de pantalla”. Como nadie le respondía, le preguntó directamente a Meta AI: “@Meta AI que es cp”. La IA primero se negó a responder, pero después de que Checho insistiera con “ayuda”, soltó una definición que mejor no repetir. El grupo estalló. Meses después, Fabián lo recordó: “No olvidar las épocas cuando Checho decía ‘pasen cp’ cuando él quería decir en realidad ‘pasen captura’ todo xq era flojo para escribir”. Checho admitió que “luego Jaez me dijo que era eso, porque los demás kks no decían nada”.', quotes:'Checho: “Aver cp.” / “Que es cp.” / “@Meta AI que es cp.”\nFabián: “Pasen cp” (queriendo decir “pasen captura”).', photo:''},
      {id:'d7', date:'11/04/2026', title:'EL CAMBIO DE NOMBRE', context:'El grupo, que había nacido como “Grupo caballeros 👺”, pasó a llamarse “Grupo Exitoso 🕯️” a las 9:14 p. m. Con el tiempo llegó el nombre completo que hoy conocemos: “Grupo Exitoso y un fracasado (J) 🕯️”.', quotes:'“Cambiaste el nombre del grupo de Grupo caballeros 👺 a Grupo Exitoso 🕯️.”', photo:''},
      {id:'d8', date:'01/04/2026', title:'YAPEA MRD: LA COBRANZA', context:'Fabián salió a cobrar los 4 soles de cada uno. Etiquetó a Checho, Eduardo y Luis: “down, yapea mrd”. Eduardo respondió “pera un toque” y explicó que yapeaba 8 porque el otro pata no contestaba; Luis pagó al toque (“ya lo hice ya, no jodas oe”). Checho, en cambio, ni apareció. Fabián lo expuso esa noche: “lo expongo q está jugando Roblox y sale del juego automáticamente”.', quotes:'Fabián: “@Checho down, yapea mrd.”\nEduardo: “pera un toque.”\nLuis: “ya lo hice ya, no jodas oe.”\nFabián: “Lo vago, ya quisiera ser como él.”', photo:''}
    ],
    quotes: [
      {id:'q1', quote:'Pasen cp.', author:'Checho', date:'27/04/2025', context:'Quería decir “pasen captura”. Terminó preguntándole a Meta AI qué significaba.'},
      {id:'q2', quote:'C on.', author:'Kaleb', date:'Todo 2026', context:'Su respuesta comodín. La escribió más de 100 veces.'},
      {id:'q3', quote:'Calla kk.', author:'Fabián', date:'Todo 2026', context:'Su manera de cerrar cualquier debate.'},
      {id:'q4', quote:'9 de 500.', author:'Kaleb', date:'04/12/2026', context:'Resumen de su racha de 9 partidos sin ganar.'},
      {id:'q5', quote:'Yo era Kiki en el Madrid.', author:'Kaleb', date:'16/09/2026', context:'Fabián remató: “Sin Champions.”'},
      {id:'q6', quote:'Ya dije, seré la revelación.', author:'Jhoncito', date:'13/08/2026', context:'Antes de una noche de Left.'},
      {id:'q7', quote:'Para la agricultura se necesita agua.', author:'Jhoncito', date:'23/03/2026', context:'En pleno debate electoral.'},
      {id:'q8', quote:'Y le dije down a lopez chau x otro tema.', author:'Jhoncito', date:'23/03/2026', context:'El origen de la autodomada.'},
      {id:'q9', quote:'Su ingenio domó a su ignorancia, por ende se autodoma 🦖.', author:'Kaleb', date:'23/03/2026', context:'Dando cátedra.'},
      {id:'q10', quote:'La autodomada más grande de la historia.', author:'Fabián', date:'18/11/2026', context:'Recordando la hazaña.'},
      {id:'q11', quote:'Billar no.', author:'Delegado', date:'01/12/2026', context:'Respondiendo al “go billar” de Fabián.'},
      {id:'q12', quote:'Digan para separar cancha en el Chávez, tengo el número de la seño.', author:'Delegado', date:'21/06/2026', context:'El gerente de la pichanga.'},
      {id:'q13', quote:'Faltó yo bro.', author:'Checho', date:'07/03/2026', context:'Postulándose para el premio al más malo del left.'},
      {id:'q14', quote:'Left > tubo.', author:'Jhoncito', date:'25/07/2026', context:'Prioridades claras.'},
      {id:'q15', quote:'¿Juegan Left 4 Dead 2?', author:'Pino', date:'26–29/12/2026', context:'La pregunta que se repitió.'},
      {id:'q16', quote:'No jodas oe / Ya lo hice ya.', author:'Luis', date:'01/04/2026', context:'Cuando le cobraron el Yape.'},
      {id:'q17', quote:'Pera un toque.', author:'Eduardo', date:'01/04/2026', context:'Mientras yapeaba.'},
      {id:'q18', quote:'Contexto, por q no entiendo nd.', author:'Sandro', date:'17/09/2026', context:'Llegando tarde a la conversación.'},
      {id:'q19', quote:'Wazaaaa / Firme.', author:'Fabián', date:'2026', context:'Celebración y confirmación oficial del grupo.'},
      {id:'q20', quote:'Left?', author:'Roy', date:'Diciembre 2026', context:'Su aporte al mundo.'}
    ],
    gaming: { title:'[ESCRIBIR TÍTULO]', subtitle:'[ESCRIBIR SUBTÍTULO]', intro:'[ESCRIBIR TEXTO]', filters:['[CATEGORÍA 1]','[CATEGORÍA 2]','[CATEGORÍA 3]','[CATEGORÍA 4]'], videos:[
      {id:'v1', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'YouTube',duration:'--:--',date:'',author:''},
      {id:'v2', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'TikTok',duration:'--:--',date:'',author:''},
      {id:'v3', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'Instagram',duration:'--:--',date:'',author:''},
      {id:'v4', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'Drive',duration:'--:--',date:'',author:''},
      {id:'v5', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'Otro',duration:'--:--',date:'',author:''},
      {id:'v6', featured:false,title:'[RELLENAR]',category:'',description:'[RELLENAR]',thumbnail:'',link:'',platform:'Otro',duration:'--:--',date:'',author:''}
    ]},
    calendar: {
      title:'Calendario Grupo Exitoso 2027',
      subtitle:'Pichangas, noches de Left, cumples, apuestas y todo lo que se organice (o se intente organizar).',
      types:['Pichanga','Left 4 Dead 2','Billar','Cumpleaños','Apuestas','Reunión','Otro'],
      suggested:['Pichanga: sábados o feriados por la tarde.','Noche de Left: viernes o víspera de feriado, después de las 10 p. m.','Billar: cualquier día, siempre que el Delegado no diga “Billar no”.'],
      events:[
        {id:'e1', date:'2027-10-03', title:'3er Aniversario del Grupo Exitoso 🕯️', type:'Otro', time:'', place:'', description:'El grupo se creó el 3 de octubre de 2024. Festejo obligatorio.', confirmed:[]}
      ]
    },
    left4dead: { people:[], scores:[] }
  };

  let state = loadState();
  let session = null;
  let calendarMonth = new Date(2027, 0, 1);
  let calendarFilter = 'all';
  let adminTab = 'portada';
  let adminView = false;
  let csrfRequest = null;

  async function init() {
    try {
      session = await api('/api/auth/me');
      if (!session) {
        renderAuthGate();
        return;
      }
      await loadContent();
      adminView = window.location.pathname === '/admin' && isAdmin();
      if (window.location.pathname === '/admin' && !isAdmin()) {
        window.history.replaceState({}, '', '/');
      }
      render();
    } catch (error) {
      showError(error.message);
      render();
    }
  }

  async function loadContent() {
    state = await api('/api/content');
    normalizeLeft4Dead();
  }

  function normalizeLeft4Dead() {
    state.left4dead = state.left4dead || {};
    state.left4dead.people = Array.isArray(state.left4dead.people) ? state.left4dead.people : [];
    state.left4dead.scores = Array.isArray(state.left4dead.scores) ? state.left4dead.scores : [];
  }

  function loadState() {
    return structuredClone(seed);
  }

  async function csrfToken() {
    if (!csrfRequest) {
      csrfRequest = fetch('/api/auth/csrf', {credentials:'same-origin'})
        .then(async response => {
          if (!response.ok) throw new Error('No se pudo iniciar una solicitud segura.');
          return response.text();
        })
        .catch(error => {
          csrfRequest = null;
          throw error;
        });
    }
    return csrfRequest;
  }

  async function api(url, options) {
    const config = options || {};
    const headers = new Headers(config.headers || {});
    if (config.body && !(config.body instanceof FormData) && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    if (config.method && config.method !== 'GET') headers.set('X-XSRF-TOKEN', await csrfToken());
    const response = await fetch(url, { ...config, headers, credentials:'same-origin' });
    const text = await response.text();
    let result = null;
    if (text) {
      try { result = JSON.parse(text); } catch (_) { result = text; }
    }
    if (!response.ok) {
      // Si la sesión cambió, permite obtener un token nuevo en la siguiente acción.
      if (response.status === 403) csrfRequest = null;
      const message = result && result.error ? result.error : result && result.message ? result.message : `La solicitud falló (${response.status}).`;
      throw new Error(message);
    }
    return result;
  }

  async function uploadImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    const result = await api('/api/admin/images', {method:'POST', body:formData});
    return result.url;
  }

  async function saveState() {
    const saved = await api('/api/content', {method:'PUT', body:JSON.stringify(state)});
    if (!saved || typeof saved !== 'object') throw new Error('El servidor no confirmó el guardado.');
    state = saved;
    normalizeLeft4Dead();
  }

  function showError(message) {
    let alertBox = document.getElementById('ge-global-alert');
    if (!alertBox) {
      alertBox = document.createElement('div');
      alertBox.id = 'ge-global-alert';
      alertBox.className = 'ge-global-alert';
      document.body.appendChild(alertBox);
    }
    alertBox.textContent = message;
    alertBox.classList.add('visible');
    window.setTimeout(() => alertBox.classList.remove('visible'), 6000);
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }

  function isAdmin() { return session && session.role === 'admin'; }

  function render() {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.dataset.edition = 'arcade';
    renderHeader();
    renderMain();
    renderFooter();
  }

  function renderAuthGate() {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.dataset.edition = 'arcade';
    document.getElementById('pf-header').innerHTML = '';
    document.getElementById('main-content').innerHTML = `
      <section class="pf-section ge-auth-gate">
        <div class="container text-center">
          <p class="pf-kicker">GRUPO EXITOSO · ACCESO</p>
          <h1 class="pf-section-title">Inicia sesión para entrar</h1>
          <p class="pf-text-muted mb-4">Regístrate o inicia sesión para ver el contenido del grupo.</p>
          <div class="d-flex justify-content-center gap-2 flex-wrap">
            <button class="pf-btn pf-btn-primary" data-action="login">Iniciar sesión</button>
            <button class="pf-btn pf-btn-secondary" data-action="register">Registrarse</button>
          </div>
        </div>
      </section>`;
    renderFooter();
  }

  function authButtons() {
    if (!session) return '<button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="login">Iniciar sesión</button><button class="pf-btn pf-btn-primary pf-btn-sm" data-action="register">Registrarse</button>';
    let out = `<span class="ge-state">${esc(session.name)}</span>`;
    if (isAdmin()) out += '<a class="pf-btn pf-btn-secondary pf-btn-sm" href="/admin">Panel de administración</a>';
    out += '<button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="logout">Cerrar sesión</button>';
    return out;
  }

  function renderHeader() {
    const h = document.getElementById('pf-header');
    const activePage = currentPage();
    h.innerHTML = `<header class="pf-header ge-header"><div class="container"><nav class="pf-navbar">
      <a class="pf-brand ge-brand" href="index.html"><span class="pf-brand-mark">🕯️</span><span>Grupo Exitoso y un fracasado (J)</span></a>
      <button class="ge-nav-toggle" type="button" data-action="toggle-nav" aria-expanded="false" aria-controls="ge-primary-nav" aria-label="Abrir menú de navegación">
        <span></span><span></span><span></span>
      </button>
      <div class="ge-nav" id="ge-primary-nav">
        <a class="pf-nav-link ${activePage==='members'?'active':''}" href="members.html">Los 12 caballeros</a>
        <a class="pf-nav-link ${activePage==='awards'?'active':''}" href="awards.html">Adwards</a>
        <a class="pf-nav-link ${activePage==='moments'?'active':''}" href="moments.html">Momentos</a>
        <a class="pf-nav-link ${activePage==='quotes'?'active':''}" href="quotes.html">Frases</a>
        <a class="pf-nav-link ${activePage==='gaming'?'active':''}" href="gaming.html">Gaming</a>
        <a class="pf-nav-link ${activePage==='left4dead'?'active':''}" href="left4dead.html">Tabla de Left 4 dead</a>
        <a class="pf-nav-link ${activePage==='calendar'?'active':''}" href="calendar.html">Calendario</a>
      </div>
      <div class="ge-actions">${authButtons()}</div>
    </nav></div></header>`;
  }

  function editButton(action, id, title) {
    return isAdmin() ? `<button class="pf-btn pf-btn-secondary pf-btn-sm ge-edit-button" data-action="${esc(action)}" data-id="${esc(id || '')}" title="${esc(title || 'Editar')}">Editar</button>` : '';
  }

  function photoHtml(photo, label) {
    return photo ? `<img src="${esc(photo)}" alt="${esc(label)}">` : `[FOTO: ${esc(label)}]`;
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    if (adminView && isAdmin()) {
      renderAdmin();
      return;
    }
    const pages = {
      '/': renderMembers,
      '/index.html': renderMembers,
      '/members': renderMembers,
      '/members.html': renderMembers,
      '/awards': renderAwards,
      '/awards.html': renderAwards,
      '/moments': renderMoments,
      '/moments.html': renderMoments,
      '/quotes': renderQuotes,
      '/quotes.html': renderQuotes,
      '/gaming': renderGaming,
      '/gaming.html': renderGaming,
      '/left4dead': renderLeft4Dead,
      '/left4dead.html': renderLeft4Dead,
      '/calendar': renderCalendar,
      '/calendar.html': renderCalendar
    };
    const page = pages[window.location.pathname];
    main.innerHTML = page ? page() : renderMembers();
  }

  function currentPage() {
    const routes = {
      '/':'members','/index.html':'members','/members':'members','/members.html':'members',
      '/awards':'awards','/awards.html':'awards','/moments':'moments','/moments.html':'moments',
      '/quotes':'quotes','/quotes.html':'quotes','/gaming':'gaming','/gaming.html':'gaming',
      '/left4dead':'left4dead','/left4dead.html':'left4dead',
      '/calendar':'calendar','/calendar.html':'calendar'
    };
    return routes[window.location.pathname] || '';
  }

  function renderMembers() {
    const hero=state.hero;
    const homeHeader = window.location.pathname==='/' || window.location.pathname==='/index.html'
      ? `<section class="ge-home-banner ge-editable">${editButton('edit-hero','','Editar encabezado')}
          <div class="container ge-home-banner-inner">
            <div><p class="pf-kicker">${esc(hero.label)}</p><h1>${esc(hero.title)}</h1><p class="ge-home-subtitle">${esc(hero.subtitle)}</p></div>
            <div class="ge-home-photo">${hero.image?`<img src="${esc(hero.image)}" alt="Foto grupal del Grupo Exitoso">`:'[FOTO GRUPAL — espacio para foto de portada]'}</div>
          </div>
        </section>` : '';
    return `${homeHeader}<section class="pf-section ge-editable" id="miembros">${isAdmin()?'<button class="pf-btn pf-btn-accent pf-btn-sm ge-edit-button" data-action="add-member">+ Agregar miembro</button>':''}
      <div class="container"><header class="ge-roster-heading"><div><p class="pf-kicker"><span class="pf-kicker-num">01</span> LOS MIEMBROS</p><h2 class="pf-section-title mb-0">Los 12 caballeros</h2></div><p class="ge-roster-count"><strong>${state.members.length}</strong><span>integrantes<br>en el plantel</span></p></header>
      <div class="ge-grid ge-members-grid">${state.members.map((m,index) => `
        <article class="ge-member-card ge-editable">${editButton('edit-member',m.id,'Editar miembro')}
          <div class="ge-member-portrait">${m.photo?`<img src="${esc(m.photo)}" alt="${esc(m.name)}">`:`<span aria-hidden="true">${esc((m.name||'?').trim().slice(0,1))}</span>`}<span class="ge-member-number">${String(index+1).padStart(2,'0')}</span></div>
          <div class="ge-member-copy"><p class="ge-state">${esc(m.state||m.nick)}</p><h3>${esc(m.name)}</h3><p class="ge-member-nick">${esc(m.nick)}</p>
          <p class="small pf-text-muted mb-2">${esc(m.career)}</p><p class="small">${esc(m.description)}</p>
          <blockquote class="ge-message"><p>“${esc(m.message)}”</p><footer>— ${esc(m.messageDate)} <span>${esc(m.count)} mensajes</span></footer></blockquote></div>
        </article>`).join('')}</div></div></section>`;
  }

  function renderAwards() {
    const winnerCount=new Set(state.awards.map(a=>a.winner)).size;
    return `<section class="ge-awards-page ge-editable" id="premios">${isAdmin()?'<button class="pf-btn pf-btn-accent pf-btn-sm ge-edit-button" data-action="add-award">+ Agregar premio</button>':''}
      <div class="ge-awards-banner"><div class="container ge-awards-banner-inner"><div><p class="pf-kicker"><span class="pf-kicker-num">02</span> CEREMONIA · 2026</p><h1>Adwards del<br>Grupo Exitoso</h1><p class="lead mb-0">Los veredictos ya están. Pino se lleva dos premios: crack en el fútbol y el más malo del Left. Un hombre de contrastes.</p></div><div class="ge-awards-stats" aria-label="Resumen de premios"><strong>${String(state.awards.length).padStart(2,'0')}</strong><span>categorías</span><hr><strong>${String(winnerCount).padStart(2,'0')}</strong><span>galardonados</span></div></div></div>
      <div class="container ge-awards-list">${state.awards.map((a,index) => `<article class="ge-award-entry ge-editable">${editButton('edit-award',a.id,'Editar premio')}
        <div class="ge-award-rank"><span>${String(index+1).padStart(2,'0')}</span>${a.photo?`<img src="${esc(a.photo)}" alt="${esc(a.winner)}">`:'<span class="ge-award-star" aria-hidden="true">✦</span>'}</div>
        <div class="ge-award-main"><p class="ge-state">${esc(a.category)}</p><h2>${esc(a.winner)}</h2><p class="mb-0">${esc(a.description)}</p></div>
        <details class="ge-award-evidence"><summary>Ver pruebas del chat</summary><p>${esc(a.evidence).replace(/\n/g,'<br>')}</p></details>
      </article>`).join('')}</div></section>`;
  }

  function renderMoments() {
    return `<section class="ge-moments-page ge-editable" id="momentos">${isAdmin()?'<button class="pf-btn pf-btn-accent pf-btn-sm ge-edit-button" data-action="add-moment">+ Agregar momento</button>':''}
      <div class="container"><header class="ge-moments-heading"><p class="pf-kicker"><span class="pf-kicker-num">03</span> ARCHIVO DEL GRUPO</p><h1 class="pf-section-title">Momentos memorables</h1><p class="pf-text-muted mb-0">Una cronología de las historias que siguen apareciendo en el chat.</p><span class="ge-moments-total">${String(state.moments.length).padStart(2,'0')} <small>recuerdos</small></span></header>
      <div class="ge-moments-timeline">${state.moments.map((d,index) => `<article class="ge-moment-entry ge-editable">${editButton('edit-moment',d.id,'Editar momento')}
        <span class="ge-moment-node" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><div class="ge-moment-card"><p class="ge-state">${esc(d.date)}</p><h2>${esc(d.title)}</h2>
        ${d.photo?`<div class="ge-moment-photo"><img src="${esc(d.photo)}" alt="${esc(d.title)}"></div>`:''}
        <p class="ge-moment-teaser">${esc(d.context.slice(0,170))}${d.context.length>170?'…':''}</p>
        <details class="ge-moment-details"><summary>Leer la historia completa</summary><p>${esc(d.context)}</p>${d.quotes?`<blockquote>${esc(d.quotes).replace(/\n/g,'<br>')}</blockquote>`:''}</details>
        </div></article>`).join('')}</div></div></section>`;
  }

  function renderQuotes() {
    return `<section class="pf-section pf-section-alt ge-editable" id="frases">${isAdmin()?'<button class="pf-btn pf-btn-accent pf-btn-sm ge-edit-button" data-action="add-quote">+ Agregar frase</button>':''}
      <div class="container"><p class="pf-kicker"><span class="pf-kicker-num">04</span> FRASES</p><h2 class="pf-section-title mb-4">Frases célebres</h2>
      <div class="ge-grid ge-quotes-grid">${state.quotes.map(q => `<article class="ge-quote-card ge-editable">${editButton('edit-quote',q.id,'Editar frase')}
        <blockquote>“${esc(q.quote)}”</blockquote><p class="ge-state mt-3 mb-1">${esc(q.author)} · ${esc(q.date)}</p><p class="small pf-text-muted mb-0">${esc(q.context)}</p>
      </article>`).join('')}</div></div></section>`;
  }

  function renderGaming() {
    const g = state.gaming;
    return `<section class="pf-section ge-editable" id="gaming">${isAdmin()?'<button class="pf-btn pf-btn-accent pf-btn-sm ge-edit-button" data-action="edit-gaming">Editar sección</button>':''}
      <div class="container"><p class="pf-kicker"><span class="pf-kicker-num">05</span> GAMING</p>
      <h2 class="pf-section-title">${esc(g.title)}</h2><p class="pf-text-muted">${esc(g.subtitle)}</p><p>${esc(g.intro)}</p>
      <div class="d-flex flex-wrap gap-2 mb-4"><label class="pf-mono small" for="ge-video-filter">Filtrar videos</label><select class="form-select form-select-sm w-auto" id="ge-video-filter" data-ge-filter><option value="all">Todas</option>${g.filters.map(f=>`<option value="${esc(f)}">${esc(f)}</option>`).join('')}</select>${isAdmin()?'<button class="pf-btn pf-btn-primary pf-btn-sm" data-action="add-video">+ Agregar otro video</button>':''}</div>
      <div class="ge-grid ge-video-grid">${g.videos.map(v => `<article class="ge-video-card ge-editable" data-category="${esc(v.category)}">${editButton('edit-video',v.id,'Editar video')}
        <div class="ge-video-thumb">${v.thumbnail?`<img src="${esc(v.thumbnail)}" alt="${esc(v.title)}">`:'[SUBIR IMAGEN — 16:9]'}</div>
        ${v.featured?'<p class="ge-state">DESTACADO</p>':''}<h3>${esc(v.title)}</h3><p class="ge-state">${esc(v.category)} · ${esc(v.platform)}</p>
        <p class="small pf-text-muted">${esc(v.description)}</p><p class="pf-mono small mb-0">${esc(v.duration)} · ${esc(v.date)} · ${esc(v.author)}</p>
        ${v.link?`<a class="pf-btn pf-btn-primary pf-btn-sm mt-3" href="${esc(v.link)}" target="_blank" rel="noopener noreferrer">Ver video</a>`:''}
      </article>`).join('')}</div></div></section>`;
  }

  function renderLeft4Dead() {
    const scores = state.left4dead.scores || [];
    const people = state.left4dead.people || [];
    const rows = scores.map((score, index) => {
      const person = people.find(candidate => candidate.id === score.personId);
      return `<tr><th scope="row">${index + 1}</th><td>${esc(person ? person.name : 'Persona no disponible')}</td><td>${esc(score.points)}</td></tr>`;
    }).join('');
    return `<section class="pf-section pf-section-alt" id="tabla-left-4-dead">
      <div class="container"><p class="pf-kicker"><span class="pf-kicker-num">07</span> GAMING · CLASIFICACIÓN</p>
        <h1 class="pf-section-title">Tabla de Left 4 dead</h1>
        <p class="pf-text-muted">Puntajes de las partidas. Los nombres de esta tabla son independientes de los 12 caballeros.</p>
        <div class="ge-score-table-wrap"><table class="ge-score-table">
          <thead><tr><th scope="col">#</th><th scope="col">Nombre</th><th scope="col">Puntos</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="3" class="ge-score-empty">Aún no hay puntajes registrados.</td></tr>'}</tbody>
        </table></div>
      </div></section>`;
  }

  function renderCalendar() {
    const c = state.calendar;
    const year = calendarMonth.getFullYear(), month = calendarMonth.getMonth();
    const first = new Date(year,month,1);
    const mondayOffset = (first.getDay()+6)%7;
    const start = new Date(year,month,1-mondayOffset);
    const cells = [];
    for (let i=0;i<42;i++) {
      const d = new Date(start); d.setDate(start.getDate()+i);
      const iso = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      const events = c.events.filter(e=>e.date===iso);
      const visibleEvents=events.filter(e=>calendarFilter==='all'||e.type===calendarFilter);
      cells.push(`<div class="ge-day ${d.getMonth()!==month?'outside':''} ${visibleEvents.length?'has-event':''}" ${visibleEvents.length?`data-action="event-detail" data-id="${esc(visibleEvents[0].id)}"`:''}>
        <span class="ge-day-number">${d.getDate()}</span>${visibleEvents.map(e=>`<span class="ge-event-chip">${esc(e.title)}</span>`).join('')}
      </div>`);
    }
    const monthName = first.toLocaleDateString('es-PE',{month:'long',year:'numeric'});
    const upcoming = c.events.filter(e=>e.date>= '2027-01-01'&&(calendarFilter==='all'||e.type===calendarFilter)).sort((a,b)=>a.date.localeCompare(b.date));
    return `<section class="pf-section pf-section-alt ge-editable" id="calendario">${isAdmin()?'<button class="pf-btn pf-btn-primary pf-btn-sm ge-edit-button" data-action="add-event">+ Agregar evento</button>':''}
      <div class="container"><p class="pf-kicker"><span class="pf-kicker-num">06</span> CALENDARIO 2027</p>
      <h2 class="pf-section-title">${esc(c.title)}</h2><p class="lead pf-text-muted">${esc(c.subtitle)}</p>
      <ul class="small pf-text-muted">${(c.suggested||[]).map(item=>`<li>${esc(item)}</li>`).join('')}</ul>
      ${isAdmin()?'<button class="pf-btn pf-btn-secondary pf-btn-sm mb-3" data-action="edit-calendar">Editar textos y tipos</button>':''}
      <label class="pf-mono small d-inline-flex align-items-center gap-2 mb-3">Filtrar por tipo
        <select class="form-select form-select-sm w-auto" data-calendar-filter><option value="all">Todos</option>${c.types.map(type=>`<option value="${esc(type)}" ${calendarFilter===type?'selected':''}>${esc(type)}</option>`).join('')}</select>
      </label>
      <div class="ge-calendar-shell"><div class="ge-calendar-head"><button class="pf-icon-btn" data-action="prev-month" aria-label="Mes anterior">‹</button>
        <h3 class="h5 mb-0 pf-pixel" id="ge-month-title">${esc(monthName)}</h3><button class="pf-icon-btn" data-action="next-month" aria-label="Mes siguiente">›</button></div>
        <div class="ge-calendar-grid">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(x=>`<div class="day-name">${x}</div>`).join('')}${cells.join('')}</div></div>
      <div class="ge-upcoming"><h3>Próximos eventos</h3>${upcoming.map(e=>`<article class="ge-admin-row"><div><span class="ge-state">${esc(e.date)} · ${esc(e.type)}</span><h4 class="h6 mt-2">${esc(e.title)}</h4><p class="small pf-text-muted mb-0">${esc(e.place)} ${e.time?`· ${esc(e.time)}`:''}</p></div>
      <button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="event-detail" data-id="${esc(e.id)}">Ver detalle</button></article>`).join('')}</div>
      </div></section>`;
  }

  function renderFooter() {
    document.getElementById('pf-footer').innerHTML = `<footer class="pf-footer"><div class="container py-4"><p class="pf-pixel mb-0" style="font-size:.58rem">Grupo Exitoso y un fracasado (J) 🕯️ · Desde el 3 de octubre de 2024</p></div></footer>`;
  }

  function modal(title, fields, submitLabel, onSubmit) {
    let existing = document.getElementById('ge-modal');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'ge-modal';
      existing.className = 'ge-modal';
      document.body.appendChild(existing);
    }
    existing.innerHTML = `<div class="ge-modal-box" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <h2 class="h4 mb-3">${esc(title)}</h2><div id="ge-modal-alert"></div>
      <form id="ge-modal-form"><div class="ge-form-grid">
      ${fields.map(f => {
        if (f.type === 'textarea') return `<label class="full">${esc(f.label)}<textarea name="${esc(f.key)}">${esc(f.value || '')}</textarea></label>`;
        if (f.type === 'select') {
          const options = (f.options || []).map(option => {
            const value = typeof option === 'object' ? option.value : option;
            const label = typeof option === 'object' ? option.label : option;
            return `<option value="${esc(value)}" ${String(f.value)===String(value)?'selected':''}>${esc(label)}</option>`;
          }).join('');
          const placeholder = f.placeholder
            ? `<option value="" disabled ${f.value?'':'selected'}>${esc(f.placeholder)}</option>`
            : '';
          return `<label>${esc(f.label)}<select name="${esc(f.key)}" ${f.required?'required':''}>${placeholder}${options}</select></label>`;
        }
        if (f.type === 'checkbox') return `<label>${esc(f.label)}<input type="checkbox" name="${esc(f.key)}" ${f.value?'checked':''}></label>`;
        if (f.type === 'file') return `<label class="full">${esc(f.label)}<input type="file" accept="image/png,image/jpeg,image/gif" data-image-key="${esc(f.key)}"><input type="url" name="${esc(f.key)}" value="${esc(f.value || '')}" placeholder="URL de imagen (o selecciona un archivo)"></label>`;
        const constraints = ['min','max','step'].filter(key => f[key] != null).map(key => `${key}="${esc(f[key])}"`).join(' ');
        return `<label class="${f.full?'full':''}">${esc(f.label)}<input type="${esc(f.type || 'text')}" name="${esc(f.key)}" value="${esc(f.value || '')}" ${f.required?'required':''} ${constraints}></label>`;
      }).join('')}
      </div><div class="ge-modal-actions"><button type="button" class="pf-btn pf-btn-secondary" data-action="close-modal">Cancelar</button><button type="submit" class="pf-btn pf-btn-primary">${esc(submitLabel || 'Guardar')}</button></div></form></div>`;
    existing.classList.add('open');
    existing.querySelectorAll('[data-image-key]').forEach(input => {
      input.addEventListener('change', () => {
        const file = input.files[0];
        if (!file) return;
        if (file.size > 2 * 1024 * 1024) {
          document.getElementById('ge-modal-alert').innerHTML = '<div class="ge-alert">La imagen supera 2 MB. Elige otra o usa una URL.</div>';
          input.value = '';
        }
      });
    });
    existing.querySelector('form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const data = {};
      fields.forEach(f => {
        const el = existing.querySelector(`[name="${CSS.escape(f.key)}"]`);
        if (!el) return;
        data[f.key] = f.type === 'checkbox' ? el.checked : el.value;
      });
      const submitButton = existing.querySelector('button[type="submit"]');
      const alert = document.getElementById('ge-modal-alert');
      submitButton.disabled = true;
      try {
        for (const input of existing.querySelectorAll('[data-image-key]')) {
          const file = input.files[0];
          if (file) data[input.dataset.imageKey] = await uploadImage(file);
        }
        await onSubmit(data);
      } catch (error) {
        alert.innerHTML = `<div class="ge-alert">${esc(error.message)}</div>`;
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  function closeModal() {
    const el = document.getElementById('ge-modal');
    if (el) el.classList.remove('open');
  }

  function openAuth(mode) {
    if (mode === 'register') {
      modal('Crear cuenta', [
        {key:'name',label:'Nombre',required:true},
        {key:'gmail',label:'Gmail',type:'email',required:true},
        {key:'password',label:'Contraseña',type:'password',required:true},
        {key:'confirm',label:'Confirmar contraseña',type:'password',required:true}
      ], 'Registrarse', async data => {
        const alertEl = document.getElementById('ge-modal-alert');
        if (data.password.length < 6) { alertEl.innerHTML='<div class="ge-alert">La contraseña debe tener al menos 6 caracteres.</div>'; return; }
        if (data.password !== data.confirm) { alertEl.innerHTML='<div class="ge-alert">Las contraseñas no coinciden.</div>'; return; }
        try {
          session = await api('/api/auth/register', {method:'POST', body:JSON.stringify({name:data.name,email:data.gmail,password:data.password})});
          await loadContent(); closeModal(); adminView=false; render();
        } catch (error) {
          alertEl.innerHTML=`<div class="ge-alert">${esc(error.message)}</div>`;
        }
      });
    } else {
      modal('Iniciar sesión', [
        {key:'login',label:'Nombre',required:true},
        {key:'password',label:'Contraseña',type:'password',required:true}
      ], 'Entrar', async data => {
        try {
          session = await api('/api/auth/login', {method:'POST', body:JSON.stringify({login:data.login,password:data.password})});
          await loadContent(); closeModal(); adminView=false; render();
        } catch (error) {
          document.getElementById('ge-modal-alert').innerHTML=`<div class="ge-alert">${esc(error.message)}</div>`;
        }
      });
    }
  }

  function openHeroEditor() {
    const h = state.hero;
    modal('Editar portada', [
      {key:'label',label:'Etiqueta',value:h.label,full:true},{key:'title',label:'Título',value:h.title},
      {key:'subtitle',label:'Subtítulo',value:h.subtitle},{key:'welcome',label:'Frase de bienvenida',value:h.welcome,full:true,type:'textarea'},
      {key:'button1',label:'Texto botón 1',value:h.button1},{key:'button1Link',label:'Destino botón 1',value:h.button1Link},
      {key:'button2',label:'Texto botón 2',value:h.button2},{key:'button2Link',label:'Destino botón 2',value:h.button2Link},
      {key:'stats',label:'Estadísticas',value:h.stats,full:true,type:'textarea'},
      {key:'marquee',label:'Marquesina',value:h.marquee,full:true,type:'textarea'},
      {key:'image',label:'Imagen de portada',value:h.image,type:'file',full:true}
    ], 'Guardar portada', async data => {
      state.hero={...h,...data};
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function memberFields(item) {
    return [
      {key:'name',label:'Nombre',value:item?.name || ''},{key:'nick',label:'Apodo(s)',value:item?.nick || ''},
      {key:'career',label:'Carrera / Ocupación',value:item?.career || ''},{key:'state',label:'Estado',value:item?.state || ''},
      {key:'description',label:'Descripción',value:item?.description || '',type:'textarea',full:true},
      {key:'message',label:'Mejor mensaje',value:item?.message || '',full:true},{key:'messageDate',label:'Fecha del mensaje',value:item?.messageDate || ''},
      {key:'count',label:'Mensajes 2026',value:item?.count || ''},{key:'photo',label:'Foto',value:item?.photo || '',type:'file',full:true}
    ];
  }

  function memberForLabel(value, matchNameWithinLabel) {
    const label = String(value || '').trim().toLocaleLowerCase();
    return state.members.find(member => {
      const name = String(member.name || '').trim().toLocaleLowerCase();
      const nick = String(member.nick || '').trim().toLocaleLowerCase();
      return label === name || (nick && label === nick) || (matchNameWithinLabel && name && label.includes(name));
    });
  }

  function memberOptions() {
    return state.members.map(member => ({
      value: member.id,
      label: member.nick ? `${member.name} — ${member.nick}` : member.name
    }));
  }

  function winnerLabel(member) {
    return member.nick ? `${member.name} “${member.nick}”` : member.name;
  }

  function awardFields(item) {
    return [
      {key:'category',label:'Categoría',value:item?.category || ''},
      {key:'winnerMemberId',label:'Ganador',value:item?.winnerMemberId || memberForLabel(item?.winner, true)?.id || '',type:'select',options:memberOptions(),placeholder:'Selecciona un miembro',required:true},
      {key:'description',label:'Descripción',value:item?.description || '',type:'textarea',full:true},
      {key:'evidence',label:'Evidencia',value:item?.evidence || '',type:'textarea',full:true},
      {key:'photo',label:'Foto del ganador',value:item?.photo || '',type:'file',full:true}
    ];
  }

  function momentFields(item) {
    return [
      {key:'date',label:'Fecha',value:item?.date || ''},{key:'title',label:'Título',value:item?.title || '',full:true},
      {key:'context',label:'Contexto completo',value:item?.context || '',type:'textarea',full:true},
      {key:'quotes',label:'Citas',value:item?.quotes || '',type:'textarea',full:true},
      {key:'photo',label:'Foto / video',value:item?.photo || '',type:'file',full:true}
    ];
  }

  function quoteFields(item) {
    return [
      {key:'quote',label:'Frase',value:item?.quote || '',full:true},
      {key:'authorMemberId',label:'Autor',value:item?.authorMemberId || memberForLabel(item?.author, false)?.id || '',type:'select',options:memberOptions(),placeholder:'Selecciona un miembro',required:true},
      {key:'date',label:'Fecha / contexto',value:item?.date || ''},{key:'context',label:'Contexto',value:item?.context || '',type:'textarea',full:true}
    ];
  }

  function openCollectionEditor(type, id, isNew) {
    const config = {
      member:{key:'members',fields:memberFields,defaults:{id:'m'+Date.now(),name:'',nick:'',career:'',state:'',description:'',message:'',messageDate:'',count:'',photo:''}},
      award:{key:'awards',fields:awardFields,defaults:{id:'a'+Date.now(),category:'',winner:'',winnerMemberId:'',description:'',evidence:'',photo:''}},
      moment:{key:'moments',fields:momentFields,defaults:{id:'d'+Date.now(),date:'',title:'',context:'',quotes:'',photo:''}},
      quote:{key:'quotes',fields:quoteFields,defaults:{id:'q'+Date.now(),quote:'',author:'',authorMemberId:'',date:'',context:''}},
      video:{key:'videos',fields:videoFields,defaults:{id:'v'+Date.now(),featured:false,title:'',category:'',description:'',thumbnail:'',link:'',platform:'Otro',duration:'--:--',date:'',author:''}}
    };
    const conf = config[type];
    let item = id ? (type==='video'?state.gaming.videos.find(x=>x.id===id):state[conf.key].find(x=>x.id===id)) : {...conf.defaults};
    if (!item) item={...conf.defaults};
    modal(isNew?'Agregar '+type:'Editar '+type, conf.fields(item), 'Guardar', async data => {
      if (type === 'award') {
        const member = state.members.find(candidate => String(candidate.id) === String(data.winnerMemberId));
        if (!member) { showError('Selecciona un miembro para el premio.'); return; }
        if (String(item.winnerMemberId || memberForLabel(item.winner, true)?.id || '') !== String(member.id)) item.winner = winnerLabel(member);
        data.winnerMemberId = member.id;
      }
      if (type === 'quote') {
        const member = state.members.find(candidate => String(candidate.id) === String(data.authorMemberId));
        if (!member) { showError('Selecciona un miembro para la frase.'); return; }
        if (String(item.authorMemberId || memberForLabel(item.author, false)?.id || '') !== String(member.id)) item.author = member.name;
        data.authorMemberId = member.id;
      }
      item={...item,...data};
      if (type === 'member') {
        state.awards.forEach(award => {
          const member = award.winnerMemberId
            ? state.members.find(candidate => String(candidate.id) === String(award.winnerMemberId))
            : memberForLabel(award.winner, true);
          if (String(member?.id) === String(item.id)) {
            award.winnerMemberId = item.id;
            award.winner = winnerLabel(item);
          }
        });
        state.quotes.forEach(quote => {
          const member = quote.authorMemberId
            ? state.members.find(candidate => String(candidate.id) === String(quote.authorMemberId))
            : memberForLabel(quote.author, false);
          if (String(member?.id) === String(item.id)) {
            quote.authorMemberId = item.id;
            quote.author = item.name;
          }
        });
      }
      if (type==='video') {
        const i=state.gaming.videos.findIndex(x=>x.id===item.id);
        if (i>=0) state.gaming.videos[i]=item; else state.gaming.videos.push(item);
      } else if (isNew) state[conf.key].push(item);
      else {
        const i=state[conf.key].findIndex(x=>x.id===item.id);
        if (i>=0) state[conf.key][i]=item;
      }
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function videoFields(item) {
    return [
      {key:'title',label:'Título',value:item?.title || ''},{key:'category',label:'Categoría',value:item?.category || ''},
      {key:'description',label:'Descripción',value:item?.description || '',type:'textarea',full:true},
      {key:'thumbnail',label:'Miniatura',value:item?.thumbnail || '',type:'file',full:true},
      {key:'link',label:'Link del video',value:item?.link || '',full:true},
      {key:'platform',label:'Plataforma',value:item?.platform || 'Otro',type:'select',options:['YouTube','TikTok','Instagram','Drive','Otro']},
      {key:'duration',label:'Duración',value:item?.duration || '--:--'},
      {key:'date',label:'Fecha',value:item?.date || ''},{key:'author',label:'Autor',value:item?.author || ''},
      {key:'featured',label:'Destacado',value:item?.featured || false,type:'checkbox'}
    ];
  }

  function openGamingEditor() {
    const g=state.gaming;
    modal('Editar sección Gaming', [
      {key:'title',label:'Título',value:g.title,full:true},{key:'subtitle',label:'Subtítulo',value:g.subtitle,full:true,type:'textarea'},
      {key:'intro',label:'Introducción',value:g.intro,full:true,type:'textarea'},
      {key:'filters',label:'Filtros separados por |',value:g.filters.join(' | '),full:true}
    ], 'Guardar', async data=>{
      g.title=data.title; g.subtitle=data.subtitle; g.intro=data.intro; g.filters=data.filters.split('|').map(x=>x.trim()).filter(Boolean);
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function openEventEditor(item, isNew) {
    const c=state.calendar;
    item=item || {id:'e'+Date.now(),date:'',title:'',type:c.types[0],time:'',place:'',description:'',confirmed:[]};
    modal(isNew?'Agregar evento':'Editar evento', [
      {key:'date',label:'Fecha',value:item.date,type:'date'},{key:'title',label:'Título',value:item.title,full:true},
      {key:'type',label:'Tipo',value:item.type,type:'select',options:c.types},{key:'time',label:'Hora',value:item.time,type:'time'},
      {key:'place',label:'Lugar',value:item.place},{key:'description',label:'Descripción',value:item.description,type:'textarea',full:true},
      {key:'confirmed',label:'Confirmados separados por coma',value:(item.confirmed||[]).join(', '),full:true}
    ], 'Guardar', async data=>{
      const event={...item,...data,confirmed:data.confirmed.split(',').map(x=>x.trim()).filter(Boolean)};
      const i=c.events.findIndex(x=>x.id===item.id);
      if(i>=0)c.events[i]=event;else c.events.push(event);
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function openCalendarEditor() {
    const c=state.calendar;
    modal('Editar calendario', [
      {key:'title',label:'Título',value:c.title,full:true},{key:'subtitle',label:'Subtítulo',value:c.subtitle,type:'textarea',full:true},
      {key:'types',label:'Tipos separados por |',value:c.types.join(' | '),full:true},
      {key:'suggested',label:'Horarios sugeridos separados por |',value:(c.suggested||[]).join(' | '),type:'textarea',full:true}
    ], 'Guardar', async data=>{
      c.title=data.title; c.subtitle=data.subtitle; c.types=data.types.split('|').map(x=>x.trim()).filter(Boolean);
      c.suggested=data.suggested.split('|').map(x=>x.trim()).filter(Boolean);
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function showEvent(id) {
    const e=state.calendar.events.find(x=>x.id===id);
    if (!e) return;
    modal(e.title, [
      {key:'date',label:'Fecha',value:e.date,type:'date'},
      {key:'type',label:'Tipo',value:e.type,type:'text'},
      {key:'time',label:'Hora',value:e.time,type:'text'},
      {key:'place',label:'Lugar',value:e.place,type:'text',full:true},
      {key:'description',label:'Descripción',value:e.description,type:'textarea',full:true},
      {key:'confirmed',label:'Confirmados',value:(e.confirmed||[]).join(', '),full:true}
    ], isAdmin()?'Guardar cambios':'Cerrar', data=>{
      if (!isAdmin()) { closeModal(); return; }
      openEventEditor(e,false);
    });
  }

  const adminTabs = [
    ['portada','Portada'],['members','Miembros'],['awards','Premios'],['moments','Momentos'],
    ['quotes','Frases'],['gaming','Gaming'],['left4dead','Tabla de Left 4 dead'],['calendar','Calendario'],['users','Usuarios']
  ];

  function renderAdmin() {
    const root=document.getElementById('main-content');
    root.innerHTML=`<section class="pf-section"><div class="container">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div><p class="pf-kicker"><span class="pf-kicker-num">ADMIN</span> ZONA DE GESTIÓN</p><h1 class="pf-section-title mb-0">Panel de administración</h1></div>
        <button class="pf-btn pf-btn-secondary" data-action="exit-admin">Volver al sitio</button>
      </div>
      <div class="ge-admin-layout"><nav class="ge-admin-tabs" aria-label="Secciones de administración">
        ${adminTabs.map(([key,label])=>`<button class="pf-btn pf-btn-secondary pf-btn-sm ge-tab ${adminTab===key?'active':''}" data-action="admin-tab" data-tab="${key}">${label}</button>`).join('')}
      </nav><div class="pf-card ge-admin-content" id="ge-admin-content"></div></div>
    </div></section>`;
    renderAdminTab();
  }

  function renderAdminTab() {
    const box=document.getElementById('ge-admin-content');
    if(!box)return;
    if(adminTab==='users') { renderAdminUsers(box); return; }
    if(adminTab==='portada') {
      box.innerHTML=`<h2 class="h4">Portada</h2><p class="pf-text-muted">Edita el texto inicial y los enlaces principales.</p><button class="pf-btn pf-btn-primary" data-action="edit-hero">Editar portada</button>`;
      return;
    }
    if(adminTab==='gaming') {
      box.innerHTML=`<h2 class="h4">Gaming</h2><button class="pf-btn pf-btn-primary mb-3" data-action="edit-gaming">Editar textos y filtros</button>${renderAdminRows(state.gaming.videos,'video',v=>v.title||'[RELLENAR]')}`;
      return;
    }
    if(adminTab==='calendar') {
      box.innerHTML=`<h2 class="h4">Calendario</h2><div class="d-flex flex-wrap gap-2 mb-3"><button class="pf-btn pf-btn-primary" data-action="edit-calendar">Editar textos y tipos</button><button class="pf-btn pf-btn-secondary" data-action="add-event">+ Agregar evento</button></div>${renderAdminRows(state.calendar.events,'event',e=>`${e.date} · ${e.title}`)}`;
      return;
    }
    if(adminTab==='left4dead') { renderAdminLeft4Dead(box); return; }
    const table={members:['members','member',m=>m.name],awards:['awards','award',a=>a.category],moments:['moments','moment',m=>m.title],quotes:['quotes','quote',q=>q.quote]}[adminTab];
    if(!table)return;
    const [key,type,label]=table;
    const labels={members:'Miembros',awards:'Premios',moments:'Momentos',quotes:'Frases'};
    box.innerHTML=`<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><h2 class="h4 mb-0">${labels[adminTab]}</h2><button class="pf-btn pf-btn-primary pf-btn-sm" data-action="add-${type}">+ Agregar</button></div>${renderAdminRows(state[key],type,label)}`;
  }

  function renderAdminLeft4Dead(box) {
    const section = state.left4dead;
    const personRows = section.people.length
      ? section.people.map(person => `<div class="ge-admin-row"><div><strong>${esc(person.name)}</strong><div class="small pf-text-muted">Persona mencionada (fuera de los 12)</div></div>
          <div class="ge-admin-row-actions"><button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="delete-left-person" data-id="${esc(person.id)}">Quitar persona</button></div></div>`).join('')
      : '<p class="pf-text-muted">Todavía no hay personas mencionadas.</p>';
    const scoreRows = section.scores.length
      ? section.scores.map(score => {
          const person = section.people.find(candidate => candidate.id === score.personId);
          return `<div class="ge-admin-row"><div><strong>${esc(person ? person.name : 'Persona no disponible')}</strong><div class="small pf-text-muted">${esc(score.points)} puntos</div></div>
            <div class="ge-admin-row-actions"><button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="delete-left-score" data-id="${esc(score.id)}">Quitar fila</button></div></div>`;
        }).join('')
      : '<p class="pf-text-muted">No hay filas de puntaje. La tabla pública está vacía.</p>';
    box.innerHTML = `<h2 class="h4">Tabla de Left 4 dead</h2>
      <div class="d-flex flex-wrap gap-2 mb-4">
         <button class="pf-btn pf-btn-primary" data-action="add-left-score">+ Agregar fila</button>
        <button class="pf-btn pf-btn-secondary" data-action="add-left-person">+ Añadir persona</button>
      </div>
      <h3 class="h5">Puntajes</h3>${scoreRows}
      <h3 class="h5 mt-4">Personas para mencionar</h3><p class="small pf-text-muted">Lista separada de los 12 miembros; solo se usan los nombres que agregues aquí.</p>${personRows}`;
  }

  function renderAdminRows(items,type,label) {
    if(!items.length)return '<p class="pf-text-muted">No hay elementos en esta sección.</p>';
    return items.map((item,index)=>`<div class="ge-admin-row">
      <div><strong>${esc(label(item))}</strong>${item.winner?`<div class="small pf-text-muted">${esc(item.winner)}</div>`:''}</div>
      <div class="ge-admin-row-actions">
        <button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="move-item" data-type="${type}" data-id="${esc(item.id)}" data-direction="-1" aria-label="Mover arriba" ${index===0?'disabled':''}>↑</button>
        <button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="move-item" data-type="${type}" data-id="${esc(item.id)}" data-direction="1" aria-label="Mover abajo" ${index===items.length-1?'disabled':''}>↓</button>
        <button class="pf-btn pf-btn-primary pf-btn-sm" data-action="edit-${type}" data-id="${esc(item.id)}">Editar</button>
        <button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="delete-item" data-type="${type}" data-id="${esc(item.id)}">Eliminar</button>
      </div></div>`).join('');
  }

  async function renderAdminUsers(box) {
    box.innerHTML='<h2 class="h4">Usuarios</h2><p class="pf-text-muted">Cargando usuarios…</p>';
    try {
      const users=await api('/api/admin/users');
      if(!document.getElementById('ge-admin-content'))return;
      box.innerHTML=`<h2 class="h4">Usuarios</h2>${users.map(user=>`<div class="ge-admin-row">
        <div><strong>${esc(user.name)}</strong><div class="small pf-text-muted">${esc(user.email)}</div></div>
        <div class="ge-admin-row-actions"><select class="form-select form-select-sm" data-user-role="${user.id}" aria-label="Rol de ${esc(user.name)}">
          <option value="usuario" ${user.role==='usuario'?'selected':''}>usuario</option><option value="admin" ${user.role==='admin'?'selected':''}>admin</option>
        </select><button class="pf-btn pf-btn-primary pf-btn-sm" data-action="save-user-role" data-id="${user.id}">Guardar rol</button>
        <button class="pf-btn pf-btn-secondary pf-btn-sm" data-action="delete-user" data-id="${user.id}" ${String(user.name).toLowerCase()===String(session.name).toLowerCase()?'disabled':''}>Eliminar</button></div>
      </div>`).join('')}`;
    } catch(error) {
      box.innerHTML=`<h2 class="h4">Usuarios</h2><div class="ge-alert">${esc(error.message)}</div>`;
    }
  }

  function collectionFor(type) {
    if(type==='video')return state.gaming.videos;
    if(type==='event')return state.calendar.events;
    const key={member:'members',award:'awards',moment:'moments',quote:'quotes'}[type];
    return key ? state[key] : null;
  }

  async function removeItem(type,id) {
    const collection=collectionFor(type);
    if(!collection)return;
    const item=collection.find(x=>x.id===id);
    if (type === 'member') {
      const linkedAward = state.awards.some(award =>
        String(award.winnerMemberId || memberForLabel(award.winner, true)?.id || '') === String(id));
      const linkedQuote = state.quotes.some(quote =>
        String(quote.authorMemberId || memberForLabel(quote.author, false)?.id || '') === String(id));
      if (linkedAward || linkedQuote) {
        showError('Primero reasigna o elimina los premios y frases vinculados a este miembro.');
        return;
      }
    }
    if(!item||!window.confirm(`¿Eliminar "${item.title||item.name||item.category||item.quote||item.date}"?`))return;
    const index=collection.findIndex(x=>x.id===id);
    collection.splice(index,1);
    try { await saveState(); render(); } catch(error) { showError(error.message); }
  }

  async function moveItem(type,id,direction) {
    const collection=collectionFor(type);
    if(!collection)return;
    const current=collection.findIndex(x=>x.id===id);
    const target=current+direction;
    if(current<0||target<0||target>=collection.length)return;
    [collection[current],collection[target]]=[collection[target],collection[current]];
    try { await saveState(); render(); } catch(error) { showError(error.message); }
  }

  async function addLeftPerson() {
    modal('Añadir persona para mencionar', [
      {key:'name',label:'Nombre',required:true,full:true}
    ], 'Añadir persona', async data => {
      const name = data.name.trim();
      if (!name) {
        document.getElementById('ge-modal-alert').innerHTML = '<div class="ge-alert">Escribe un nombre.</div>';
        return;
      }
      if (state.left4dead.people.some(person => person.name.trim().toLocaleLowerCase() === name.toLocaleLowerCase())) {
        document.getElementById('ge-modal-alert').innerHTML = '<div class="ge-alert">Esa persona ya está en la lista.</div>';
        return;
      }
      state.left4dead.people.push({id:'l4p'+Date.now(),name});
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  function addLeftScore() {
    if (!state.left4dead.people.length) {
      addLeftPerson();
      return;
    }
    modal('Agregar fila de puntaje', [
      {key:'personId',label:'Persona',type:'select',options:state.left4dead.people.map(person=>({value:person.id,label:person.name})),placeholder:'Selecciona una persona',required:true},
      {key:'points',label:'Puntos',type:'number',value:'0',min:'0',step:'1',required:true}
    ], 'Agregar fila', async data => {
      const points = Number(data.points);
      if (!Number.isSafeInteger(points) || points < 0) {
        document.getElementById('ge-modal-alert').innerHTML = '<div class="ge-alert">Los puntos deben ser un número entero igual o mayor que cero.</div>';
        return;
      }
      state.left4dead.scores.push({id:'l4s'+Date.now(),personId:data.personId,points});
      try { await saveState(); closeModal(); render(); } catch(error) { showError(error.message); }
    });
  }

  async function removeLeftScore(id) {
    const scores = state.left4dead.scores;
    const index = scores.findIndex(score => score.id === id);
    if (index < 0 || !window.confirm('¿Quitar esta fila de puntaje?')) return;
    scores.splice(index,1);
    try { await saveState(); render(); } catch(error) { showError(error.message); }
  }

  async function removeLeftPerson(id) {
    if (state.left4dead.scores.some(score => score.personId === id)) {
      showError('Quita primero las filas de puntaje de esta persona.');
      return;
    }
    const people = state.left4dead.people;
    const index = people.findIndex(person => person.id === id);
    if (index < 0 || !window.confirm('¿Quitar esta persona de la lista?')) return;
    people.splice(index,1);
    try { await saveState(); render(); } catch(error) { showError(error.message); }
  }

  async function handleAction(actionElement) {
    const action=actionElement.dataset.action;
    const id=actionElement.dataset.id;
    if(action==='toggle-nav') {
      const nav=document.getElementById('ge-primary-nav');
      const isOpen=actionElement.getAttribute('aria-expanded')==='true';
      actionElement.setAttribute('aria-expanded',String(!isOpen));
      actionElement.setAttribute('aria-label',isOpen?'Abrir menú de navegación':'Cerrar menú de navegación');
      nav.classList.toggle('is-open',!isOpen);
      return;
    }
    if(action==='login'||action==='register'){openAuth(action);return;}
    if(action==='close-modal'){closeModal();return;}
    if(action==='logout') {
      try { await api('/api/auth/logout',{method:'POST'});session=null;adminView=false;renderAuthGate(); }
      catch(error){showError(error.message);}
      return;
    }
    if(action==='admin'){if(!isAdmin()){showError('Se requiere rol admin.');return;}adminView=true;render();return;}
    if(action==='exit-admin'){adminView=false;render();return;}
    if(action==='admin-tab'){adminTab=actionElement.dataset.tab;renderAdmin();return;}
    if(action==='edit-hero'){openHeroEditor();return;}
    if(action==='edit-gaming'){openGamingEditor();return;}
    if(action==='edit-calendar'){openCalendarEditor();return;}
    if(action==='add-left-person'){if(isAdmin())addLeftPerson();return;}
    if(action==='add-left-score'){if(isAdmin())addLeftScore();return;}
    if(action==='delete-left-score'){if(isAdmin())await removeLeftScore(id);return;}
    if(action==='delete-left-person'){if(isAdmin())await removeLeftPerson(id);return;}
    if(action==='add-event'){openEventEditor(null,true);return;}
    if(action==='event-detail'){showEvent(id);return;}
    if(action==='prev-month'||action==='next-month') {
      const next=new Date(calendarMonth);
      next.setMonth(next.getMonth()+(action==='prev-month'?-1:1));
      if(next.getFullYear()===2027){calendarMonth=next;render();}
      return;
    }
    const editor=action.match(/^(add|edit)-(member|award|moment|quote|video)$/);
    if(editor){openCollectionEditor(editor[2],editor[1]==='add'?null:id,editor[1]==='add');return;}
    if(action==='delete-item'){if(isAdmin())await removeItem(actionElement.dataset.type,id);return;}
    if(action==='move-item'){if(isAdmin())await moveItem(actionElement.dataset.type,id,Number(actionElement.dataset.direction));return;}
    if(action==='save-user-role') {
      if(!isAdmin())return;
      const select=document.querySelector(`[data-user-role="${CSS.escape(id)}"]`);
      try {
        const updated=await api(`/api/admin/users/${encodeURIComponent(id)}/role`,{method:'PUT',body:JSON.stringify({role:select.value})});
        if(String(updated.id)===String(session.id)) {
          session=updated;
          if(!isAdmin()){adminView=false;render();return;}
        }
        renderAdminTab();
      }
      catch(error){showError(error.message);}
      return;
    }
    if(action==='delete-user') {
      if(!isAdmin()||!window.confirm('¿Eliminar este usuario? Esta acción no se puede deshacer.'))return;
      try { await api(`/api/admin/users/${encodeURIComponent(id)}`,{method:'DELETE'});renderAdminTab(); }
      catch(error){showError(error.message);}
    }
    if(action==='edit-event') {
      if(isAdmin())openEventEditor(state.calendar.events.find(item=>item.id===id),false);
    }
  }

  document.addEventListener('click', event => {
    const target=event.target.closest('[data-action]');
    if(target)handleAction(target);
  });
  document.addEventListener('change', event => {
    const calendarSelect=event.target.closest('[data-calendar-filter]');
    if(calendarSelect){calendarFilter=calendarSelect.value;render();return;}
    const filter=event.target.closest('[data-ge-filter]');
    if(filter) {
      const selected=filter.value;
      document.querySelectorAll('.ge-video-card').forEach(card=>card.hidden=selected!=='all'&&card.dataset.category!==selected);
    }
  });
  init();
}());
