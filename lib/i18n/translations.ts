import type { Language, Translations } from './types';

export const translations: Record<Language, Translations> = {
  en: {
    navbar: {
      home: 'Home',
      games: 'Games',
      story: 'Story',
      team: 'Team',
      sponsors: 'Partners',
    },
    hero: {
      titleLine1: 'FROM PLAYERS',
      titleLine2Pre: 'TO ',
      titleLine2Highlight: 'CREATORS',
      description:
        'Crafting worlds that inspire. We transform our love for gaming into unique interactive experiences.',
      badge: 'Córdoba, Argentina • Indie Studio',
      explore: 'Explore',
      playPrototype: 'Play the prototype',
    },
    games: {
      badge: 'Idea Lab',
      titlePre: 'Games in ',
      titleHighlight: 'Development',
      subtitle:
        'The projects taking shape at the core of ItsMeGames. Where code meets raw creativity.',
      statusLabel: 'STATUS',
      viewGame: 'View the game',
      playPrototype: 'Play the prototype',
      layer8: {
        title: 'THE KERNEL KEEPER',
        status: 'IN DEVELOPMENT',
        stage: 'Chapter 1 playable',
        tagline: 'The system is rotten. You are the purge.',
        hook: 'A tactical twin-stick roguelite against a virus that returns in every era of the PC. It starts in 1995.',
        tags: ['Roguelite', 'TwinStick', 'TechHorror'],
      },
    },
    about: {
      title: 'Our Evolution',
      subtitle: 'The journey from a weekend hobby to a creative game studio.',
      milestones: [
        {
          year: '2020',
          title: 'The Beginning',
          description: 'Born during the pandemic as a shared hobby and a streaming channel.',
        },
        {
          year: '2021',
          title: 'Community & Streaming',
          description: 'The Twitch channel itsmegames_ becomes a meeting point.',
        },
        {
          year: '2026',
          title: 'The Studio Is Born',
          description: 'ItsMeGames becomes an indie studio and starts The Kernel Keeper.',
        },
        {
          year: '2026',
          title: 'First Playable Prototype',
          description: 'Chapter 1 of The Kernel Keeper is now playable in the browser.',
        },
      ],
    },
    team: {
      title: 'The Family',
      subtitle: 'The passionate minds behind the magic.',
      viewInfo: 'View Info',
      members: {
        Brunito: {
          name: 'Brunito',
          fullName: 'Bruno Aresu Barella',
          role: 'Executive producer',
          description:
            'Executive producer, creative direction, game design, economy, characters and narrative.',
        },
        Maxi: {
          name: 'Maxi',
          fullName: 'Máxima Gentili',
          role: 'Business strategy',
          description: 'Business strategy, marketing and press.',
        },
        Azul: {
          name: 'Azul',
          fullName: 'Azul Talavera',
          role: 'QA lead',
          description: 'QA lead, diegetic UI/UX design and web development.',
        },
        Fran: {
          name: 'Fran',
          fullName: 'Francisco Merlini',
          role: 'QA and tester',
          description: 'QA and tester.',
        },
        Lucas: {
          name: 'Lucas',
          fullName: 'Lucas Segovia',
          role: 'Art direction',
          description:
            'Art direction, 3D modeling, animation, shading and lighting, and promotional art.',
        },
        Nico: {
          name: 'Nico',
          fullName: 'Nicolás Bugedo',
          role: 'Sound design',
          description: 'Sound design, diegetic audio and original soundtrack.',
        },
        Valen: {
          name: 'Valen',
          fullName: 'Valentino Bongiorno',
          role: 'Tech lead',
          description: 'Tech lead, C# programming (Unity URP), level design and gameplay.',
        },
      },
    },
    sponsors: {
      badge: 'Partnerships',
      titlePre: 'Strategic ',
      titleHighlight: 'Partners',
      subtitle:
        'Teaming up with forward-thinking institutions and leaders to push the boundaries of digital entertainment.',
      viewInfo: 'Partner Info',
      partners: {
        'UTN FRC': {
          name: 'UTN FRC',
          tier: 'Academic Partner',
          description:
            'National Technological University - Córdoba Regional Faculty. Fostering technological innovation and professional training.',
        },
        'Lanas Córdoba': {
          name: 'Lanas Córdoba',
          tier: 'Strategic Partner',
          description:
            'Benchmark leader in the textile industry. Actively collaborating in the growth of projects with strong local impact.',
        },
      },
    },
    footer: {
      founderRole: 'FOUNDER',
      emailLabel: 'EMAIL:',
    },
    kernelKeeper: {
      boot: {
        lines: [
          'VANGUARD BIOS v4.51 · (C) 1995 Vanguard Mainframes',
          'Base memory: 640K OK',
          'USB device detected: KERNEL_KEEPER.SYS',
          'Decrypting environment…',
          'Starting purge protocol.',
        ],
        skip: 'Press any key or click to skip',
      },
      ui: {
        home: 'ItsMeGames',
        settingsLabel: 'Display options',
        fx: 'CRT',
        legibleFont: 'Readable font',
        on: 'ON',
        off: 'OFF',
        photosensitivity:
          'Photosensitivity notice: this page has brief visual distortions. You can turn them off with the CRT button.',
        minimize: 'Minimize',
        restore: 'Restore',
        close: 'Close',
        taskbarLabel: 'Minimized windows',
        memLabel: 'MEM',
        scrollTop: 'Back to top',
        artPending: 'ART PENDING',
      },
      hero: {
        status: 'IN DEVELOPMENT · CHAPTER 1 PLAYABLE',
        tagline: 'The system is rotten. You are the purge.',
        genre: 'Tactical twin-stick roguelite shooter · Isometric and first person · PC (Steam)',
        play: 'Play the prototype',
        beta: 'Join the beta',
        mobileNotice: 'The prototype needs a keyboard and mouse. Open it on a computer.',
      },
      story: {
        window: 'RECOVERED_LOG.TXT',
        title: 'The setup',
        lines: [
          'A cyberterrorist virus threatens to shut down the global network. The infected system belongs to **Vanguard Mainframes**.',
          'As a last resort, a technician plugs in an emergency USB drive: **the KERNEL Keeper**, a purge protocol.',
          "Your mission starts on a 1995 desktop. But the infection won't stay there… and Vanguard is hiding something.",
        ],
      },
      layer7: {
        window: 'DESKTOP · 1995',
        tag: 'CHAPTER 1 // 1995',
        title: 'The desktop',
        intro:
          'The first chapter is a 90s desktop turned battlefield. Every zone is a parody of a program from that era, shown the way the software draws it: windows, icons and pixel grids.',
        hint: 'No need to double-click. One click will do.',
        zones: [
          {
            id: 'paint',
            name: 'Drawing program',
            file: 'DRAW.EXE',
            line: "The canvas is alive. It doesn't like visitors.",
          },
          {
            id: 'sheet',
            name: 'Spreadsheet',
            file: 'SHEET.EXE',
            line: 'Cells, formulas, and something moving between the rows.',
          },
          {
            id: 'sandbox',
            name: 'Stress test room (optional)',
            file: 'SANDBOX.EXE',
            line: 'An optional detour. The floor shifts between waves, and the reward is worth the risk.',
          },
          {
            id: 'mail',
            name: 'Email program',
            file: 'MAIL.EXE',
            line: '9,999 unread messages. All of them want you dead.',
          },
          {
            id: 'pinball',
            name: 'Pinball table',
            file: 'PINBALL.EXE',
            line: 'Lights, bumpers and zero mercy.',
          },
          {
            id: 'explorer',
            name: 'File explorer (shelter)',
            file: 'EXPLORER.EXE',
            line: 'A bunker built from folders. No fighting here: you decide whether to press on or extract.',
          },
          {
            id: 'chat',
            name: 'Instant messenger',
            file: 'MESSENGER.EXE',
            line: 'You have 99+ unread messages. None of them are from a human.',
          },
        ],
        hydra: {
          name: 'Hydra Browser',
          file: 'HYDRA.EXE',
          text: 'A mass of browser windows that never stops opening tabs.',
          warning: 'THREAT DETECTED',
        },
      },
      howToPlay: {
        window: 'HOW_TO_PLAY.HLP',
        title: 'How it plays',
        items: [
          {
            title: 'Frantic combat.',
            desc: 'High-pressure arenas, breakable cover and terrain that fights against you. Health never regenerates.',
          },
          {
            title: 'One Glitch at a time.',
            desc: 'Corruptions that grant massive power at a price. Your memory can only hold one.',
          },
          {
            title: 'Risk it or extract.',
            desc: 'Before the boss you can bail out with your progress, or go all in.',
          },
          {
            title: 'Two cameras.',
            desc: "Switch from isometric to first person anytime: from above you see the system, from inside you see the code. In first person, the interface moves into the Keeper's CRT visor.",
          },
          {
            title: '90s tech-horror.',
            desc: 'Faceted hard-surface 3D with stylized materials, a dark atmosphere and light that comes from the screens themselves. CRT monitors, green phosphor and original synthwave.',
          },
        ],
      },
      dilemma: {
        pre: 'Every Glitch you absorb makes you more powerful. And more corrupt.',
        question: 'Will you die a hero... or live long enough to become the villain?',
      },
      locked: {
        window: 'DRIVE D:\\',
        title: 'RESTORE POINT UNAVAILABLE',
        text: 'You cleaned the system in 1995. The infection waited.',
        eras: [
          { year: '1995', label: 'CHAPTER 1 · PLAYABLE', playable: true },
          { year: '2001', label: 'ACCESS DENIED' },
          { year: '2009', label: 'ACCESS DENIED' },
          { year: '2021', label: 'ACCESS DENIED' },
        ],
        retry: 'Retry',
      },
      signup: {
        window: 'REGISTER.EXE',
        title: 'Closed beta',
        prompt: 'Leave your email to sign up for the upcoming closed beta and support development.',
        emailLabel: 'Your email',
        placeholder: 'user@sector.com',
        submit: '> REGISTER USER',
        loading: 'Decrypting environment…',
        success: "User registered. We'll let you know when the beta opens.",
        invalid: "ERROR 0x0E: that email isn't valid. Check it and try again.",
        error: "ERROR 0x1F: couldn't reach the server. Please try again later.",
      },
      feedback: {
        window: 'FEEDBACK.TXT',
        title: 'Leave us feedback',
        prompt:
          'Played the prototype? Tell us what worked, what broke, or what you want to see. We read every message.',
        messageLabel: 'Your feedback',
        messagePlaceholder: '> type your message here…',
        emailLabel: 'Email (optional, if you want a reply)',
        emailPlaceholder: 'user@sector.com',
        submit: '> SEND FEEDBACK',
        loading: 'Transmitting packet…',
        success: 'Feedback received. Thanks for helping us build the game!',
        empty: 'ERROR 0x0D: the message is empty. Write something before sending.',
        invalidEmail: "ERROR 0x0E: that email isn't valid. Fix it or leave it blank.",
        error: "ERROR 0x1F: couldn't reach the server. Please try again later.",
      },
      credits: {
        window: 'CREDITS.LOG',
        title: 'Team & studio',
        command: '> read CREDITS.LOG',
        members: [
          {
            name: 'Bruno Aresu Barella',
            role: 'Executive producer, creative direction, game design, economy, characters and narrative.',
          },
          {
            name: 'Maxi Gentili',
            role: 'Business strategy, marketing and press.',
          },
          {
            name: 'Azul Talavera',
            role: 'QA lead, diegetic UI/UX design and web development.',
          },
          {
            name: 'Fran Merlini',
            role: 'QA and tester.',
          },
          {
            name: 'Valen Bongiorno',
            role: 'Tech lead, C# programming (Unity URP), level design and gameplay.',
          },
          {
            name: 'Lucas Segovia',
            role: 'Art direction, 3D modeling, animation, shading and lighting, and promotional art.',
          },
          {
            name: 'Nico Bugedo',
            role: 'Sound design, diegetic audio and original soundtrack.',
          },
        ],
        partnersLabel: 'Strategic partners',
        partners: 'UTN FRC · Lanas Córdoba',
        studio: 'A game by ItsMeGames · Córdoba, Argentina',
      },
      footer: {
        tagline: 'From Players to Creators',
        location: 'Córdoba, Argentina',
        contactLabel: 'Contact',
        followLabel: 'Follow us',
        createdBy: 'Created by',
      },
      bsod: {
        title: 'KERNEL_KEEPER.SYS',
        lines: [
          'KERNEL_KEEPER.SYS stopped responding. Stop code: 0xC0FFEE.',
          "Relax, you didn't break anything. This is the ItsMeGames team saying hi.",
          'Thanks for digging this deep. The next chapters are still compiling.',
        ],
        dismiss: 'Press any key to return to the system _',
      },
    },
    switch: {
      ariaLabel: 'Language selector',
      enTitle: 'English',
      esTitle: 'Spanish',
    },
    notFound: {
      description:
        'You have gone off the map. The file you are looking for has been deleted or never existed in this sector.',
      respawn: 'Respawn (Back to Home)',
    },
  },
  es: {
    navbar: {
      home: 'Inicio',
      games: 'Juegos',
      story: 'Historia',
      team: 'Equipo',
      sponsors: 'Socios',
    },
    hero: {
      titleLine1: 'FROM PLAYERS',
      titleLine2Pre: 'TO ',
      titleLine2Highlight: 'CREATORS',
      description:
        'Creando mundos que inspiran. Transformamos nuestra pasión por jugar en experiencias interactivas únicas.',
      badge: 'Córdoba, Argentina • Estudio Indie',
      explore: 'Explorar',
      playPrototype: 'Jugar el prototipo',
    },
    games: {
      badge: 'Laboratorio de Ideas',
      titlePre: 'Juegos en ',
      titleHighlight: 'Desarrollo',
      subtitle:
        'Los proyectos que están tomando forma en el corazón de ItsMeGames. Donde el código se cruza con la creatividad.',
      statusLabel: 'ESTADO',
      viewGame: 'Ver el juego',
      playPrototype: 'Jugar el prototipo',
      layer8: {
        title: 'THE KERNEL KEEPER',
        status: 'EN DESARROLLO',
        stage: 'Capítulo 1 jugable',
        tagline: 'El sistema está podrido. Vos sos la purga.',
        hook: 'Un roguelite twin-stick táctico contra un virus que vuelve en cada época de la computadora. Empieza en 1995.',
        tags: ['Roguelite', 'TwinStick', 'TechHorror'],
      },
    },
    about: {
      title: 'Nuestra Evolución',
      subtitle: 'De un hobby de fin de semana a un estudio creativo de videojuegos.',
      milestones: [
        {
          year: '2020',
          title: 'El comienzo',
          description:
            'Nace durante la pandemia como un pasatiempo compartido y un canal de streaming.',
        },
        {
          year: '2021',
          title: 'Comunidad y streaming',
          description: 'El canal de Twitch itsmegames_ se vuelve punto de encuentro.',
        },
        {
          year: '2026',
          title: 'Nace el estudio',
          description: 'ItsMeGames se convierte en un estudio indie y arranca The Kernel Keeper.',
        },
        {
          year: '2026',
          title: 'Primer prototipo jugable',
          description: 'El Capítulo 1 de The Kernel Keeper ya se puede jugar en el navegador.',
        },
      ],
    },
    team: {
      title: 'La Familia',
      subtitle: 'El equipo detrás de la magia.',
      viewInfo: 'Ver Info',
      members: {
        Brunito: {
          name: 'Brunito',
          fullName: 'Bruno Aresu Barella',
          role: 'Producción general',
          description:
            'Producción general, dirección creativa, game design, economía, personajes y narrativa.',
        },
        Maxi: {
          name: 'Maxi',
          fullName: 'Máxima Gentili',
          role: 'Estrategia comercial',
          description: 'Estrategia comercial, marketing y prensa.',
        },
        Azul: {
          name: 'Azul',
          fullName: 'Azul Talavera',
          role: 'QA lead',
          description: 'QA lead, diseño de interfaces (UI/UX diegética) y desarrollo web.',
        },
        Fran: {
          name: 'Fran',
          fullName: 'Francisco Merlini',
          role: 'QA y tester',
          description: 'QA y tester.',
        },
        Lucas: {
          name: 'Lucas',
          fullName: 'Lucas Segovia',
          role: 'Dirección de arte',
          description:
            'Dirección de arte, modelado 3D, animación, shading e iluminación y arte promocional.',
        },
        Nico: {
          name: 'Nico',
          fullName: 'Nicolás Bugedo',
          role: 'Diseño de sonido',
          description: 'Diseño de sonido, audio diegético y banda sonora original.',
        },
        Valen: {
          name: 'Valen',
          fullName: 'Valentino Bongiorno',
          role: 'Tech lead',
          description: 'Tech lead, programación C# (Unity URP), level design y gameplay.',
        },
      },
    },
    sponsors: {
      badge: 'Alianzas',
      titlePre: 'Socios ',
      titleHighlight: 'Estratégicos',
      subtitle:
        'Colaborando con instituciones y empresas líderes para expandir los límites del entretenimiento digital.',
      viewInfo: 'Info del Socio',
      partners: {
        'UTN FRC': {
          name: 'UTN FRC',
          tier: 'Socio Académico',
          description:
            'Universidad Tecnológica Nacional - Facultad Regional Córdoba. Impulsando la innovación técnica y formación profesional.',
        },
        'Lanas Córdoba': {
          name: 'Lanas Córdoba',
          tier: 'Socio Estratégico',
          description:
            'Referente en la industria textil. Colaborando en el crecimiento de proyectos con impacto local.',
        },
      },
    },
    footer: {
      founderRole: 'FOUNDER',
      emailLabel: 'EMAIL:',
    },
    kernelKeeper: {
      boot: {
        lines: [
          'VANGUARD BIOS v4.51 · (C) 1995 Vanguard Mainframes',
          'Memoria base: 640K OK',
          'Dispositivo USB detectado: KERNEL_KEEPER.SYS',
          'Desencriptando entorno…',
          'Iniciando protocolo de purga.',
        ],
        skip: 'Presioná una tecla o hacé clic para saltear',
      },
      ui: {
        home: 'ItsMeGames',
        settingsLabel: 'Opciones de pantalla',
        fx: 'CRT',
        legibleFont: 'Fuente legible',
        on: 'ON',
        off: 'OFF',
        photosensitivity:
          'Aviso de fotosensibilidad: esta página tiene distorsiones visuales breves. Podés apagarlas con el botón CRT.',
        minimize: 'Minimizar',
        restore: 'Restaurar',
        close: 'Cerrar',
        taskbarLabel: 'Ventanas minimizadas',
        memLabel: 'MEM',
        scrollTop: 'Volver arriba',
        artPending: 'ARTE PENDIENTE',
      },
      hero: {
        status: 'EN DESARROLLO · CAPÍTULO 1 JUGABLE',
        tagline: 'El sistema está podrido. Vos sos la purga.',
        genre: 'Roguelite twin-stick shooter táctico · Isométrico y primera persona · PC (Steam)',
        play: 'Jugar el prototipo',
        beta: 'Anotarme a la beta',
        mobileNotice: 'El prototipo necesita teclado y mouse. Abrilo desde una compu.',
      },
      story: {
        window: 'REGISTRO_RECUPERADO.TXT',
        title: 'El planteo',
        lines: [
          'Un virus ciberterrorista amenaza con apagar la red global. El sistema infectado pertenece a **Vanguard Mainframes**.',
          'Como último recurso, un técnico conecta un pendrive de emergencia: **el KERNEL Keeper**, un protocolo de purga.',
          'Tu misión empieza en un escritorio de 1995. Pero la infección no se queda ahí… y Vanguard oculta algo.',
        ],
      },
      layer7: {
        window: 'ESCRITORIO · 1995',
        tag: 'CAPÍTULO 1 // 1995',
        title: 'El escritorio',
        intro:
          'El primer capítulo es un escritorio de los 90 convertido en campo de batalla. Cada zona es la parodia de un programa de la época, mostrada como la dibuja el software: ventanas, íconos y grillas de píxeles.',
        hint: 'No hace falta doble clic. Con uno alcanza.',
        zones: [
          {
            id: 'paint',
            name: 'Programa de dibujo',
            file: 'DIBUJO.EXE',
            line: 'El lienzo está vivo. Y no le gustan las visitas.',
          },
          {
            id: 'sheet',
            name: 'Planilla de cálculo',
            file: 'PLANILLA.EXE',
            line: 'Celdas, fórmulas y algo que se mueve entre las filas.',
          },
          {
            id: 'sandbox',
            name: 'Sala de pruebas de estrés (opcional)',
            file: 'SANDBOX.EXE',
            line: 'Un desvío opcional. El piso cambia entre oleadas, y la recompensa vale el riesgo.',
          },
          {
            id: 'mail',
            name: 'Programa de correo',
            file: 'CORREO.EXE',
            line: '9.999 mensajes sin leer. Todos quieren matarte.',
          },
          {
            id: 'pinball',
            name: 'Mesa de pinball',
            file: 'PINBALL.EXE',
            line: 'Luces, rebotes y cero piedad.',
          },
          {
            id: 'explorer',
            name: 'Explorador de archivos (refugio)',
            file: 'EXPLORADOR.EXE',
            line: 'Un búnker hecho de carpetas. Acá no se pelea: se decide si seguir o extraer.',
          },
          {
            id: 'chat',
            name: 'Mensajero instantáneo',
            file: 'MENSAJERO.EXE',
            line: 'Tenés 99+ mensajes sin leer. Ninguno es de un humano.',
          },
        ],
        hydra: {
          name: 'Hydra Browser',
          file: 'HYDRA.EXE',
          text: 'Una masa de ventanas de navegador que no deja de abrir pestañas.',
          warning: 'AMENAZA DETECTADA',
        },
      },
      howToPlay: {
        window: 'COMO_SE_JUEGA.HLP',
        title: 'Cómo se juega',
        items: [
          {
            title: 'Combate frenético.',
            desc: 'Arenas de presión máxima, coberturas que se rompen y un terreno que juega en tu contra. La salud no se regenera.',
          },
          {
            title: 'Un solo Glitch a la vez.',
            desc: 'Corrupciones que te dan un poder enorme a cambio de un precio. Tu memoria solo soporta una.',
          },
          {
            title: 'Arriesgá o extraé.',
            desc: 'Antes del jefe podés retirarte con tu progreso o jugártela por todo.',
          },
          {
            title: 'Dos cámaras.',
            desc: 'Pasá de isométrico a primera persona cuando quieras: arriba ves el sistema, adentro ves el código. En primera persona, la interfaz pasa al visor CRT del Keeper.',
          },
          {
            title: 'Tech-horror noventero.',
            desc: '3D facetado de superficies duras con materiales estilizados, atmósfera oscura y luz que sale de las propias pantallas. Monitores CRT, fósforo verde y synthwave original.',
          },
        ],
      },
      dilemma: {
        pre: 'Cada Glitch que absorbés te hace más poderoso. Y más corrupto.',
        question:
          '¿Vas a morir siendo un héroe... o vas a vivir lo suficiente para convertirte en el villano?',
      },
      locked: {
        window: 'UNIDAD D:\\',
        title: 'PUNTO DE RESTAURACIÓN NO DISPONIBLE',
        text: 'Limpiaste el sistema en 1995. La infección esperó.',
        eras: [
          { year: '1995', label: 'CAPÍTULO 1 · JUGABLE', playable: true },
          { year: '2001', label: 'ACCESO DENEGADO' },
          { year: '2009', label: 'ACCESO DENEGADO' },
          { year: '2021', label: 'ACCESO DENEGADO' },
        ],
        retry: 'Reintentar',
      },
      signup: {
        window: 'REGISTRO.EXE',
        title: 'Beta cerrada',
        prompt: 'Dejá tu mail para anotarte en la próxima beta cerrada y apoyar el desarrollo.',
        emailLabel: 'Tu email',
        placeholder: 'usuario@sector.com',
        submit: '> REGISTRAR USUARIO',
        loading: 'Desencriptando entorno…',
        success: 'Usuario registrado. Te avisamos cuando abra la beta.',
        invalid: 'ERROR 0x0E: el mail no es válido. Revisalo y probá de nuevo.',
        error: 'ERROR 0x1F: no pudimos conectar con el servidor. Probá de nuevo más tarde.',
      },
      feedback: {
        window: 'FEEDBACK.TXT',
        title: 'Dejanos tu feedback',
        prompt:
          '¿Jugaste el prototipo? Contanos qué te gustó, qué falló o qué te gustaría ver. Leemos todos los mensajes.',
        messageLabel: 'Tu feedback',
        messagePlaceholder: '> escribí tu mensaje acá…',
        emailLabel: 'Email (opcional, si querés que te respondamos)',
        emailPlaceholder: 'usuario@sector.com',
        submit: '> ENVIAR FEEDBACK',
        loading: 'Transmitiendo paquete…',
        success: '¡Feedback recibido! Gracias por ayudarnos a construir el juego.',
        empty: 'ERROR 0x0D: el mensaje está vacío. Escribí algo antes de enviar.',
        invalidEmail: 'ERROR 0x0E: el mail no es válido. Corregilo o dejalo vacío.',
        error: 'ERROR 0x1F: no pudimos conectar con el servidor. Probá de nuevo más tarde.',
      },
      credits: {
        window: 'CREDITS.LOG',
        title: 'Equipo y estudio',
        command: '> leer CREDITS.LOG',
        members: [
          {
            name: 'Bruno Aresu Barella',
            role: 'Producción general, dirección creativa, game design, economía, personajes y narrativa.',
          },
          {
            name: 'Maxi Gentili',
            role: 'Estrategia comercial, marketing y prensa.',
          },
          {
            name: 'Azul Talavera',
            role: 'QA lead, diseño de interfaces (UI/UX diegética) y desarrollo web.',
          },
          {
            name: 'Fran Merlini',
            role: 'QA y tester.',
          },
          {
            name: 'Valen Bongiorno',
            role: 'Tech lead, programación C# (Unity URP), level design y gameplay.',
          },
          {
            name: 'Lucas Segovia',
            role: 'Dirección de arte, modelado 3D, animación, shading e iluminación y arte promocional.',
          },
          {
            name: 'Nico Bugedo',
            role: 'Diseño de sonido, audio diegético y banda sonora original.',
          },
        ],
        partnersLabel: 'Socios estratégicos',
        partners: 'UTN FRC · Lanas Córdoba',
        studio: 'Un juego de ItsMeGames · Córdoba, Argentina',
      },
      footer: {
        tagline: 'From Players to Creators',
        location: 'Córdoba, Argentina',
        contactLabel: 'Contacto',
        followLabel: 'Seguinos',
        createdBy: 'Creado por',
      },
      bsod: {
        title: 'KERNEL_KEEPER.SYS',
        lines: [
          'KERNEL_KEEPER.SYS dejó de responder. Código de detención: 0xC0FFEE.',
          'Tranquilo: no rompiste nada. Es el equipo de ItsMeGames saludándote.',
          'Gracias por bajar hasta acá. Los próximos capítulos todavía se están compilando.',
        ],
        dismiss: 'Presioná cualquier tecla para volver al sistema _',
      },
    },
    switch: {
      ariaLabel: 'Selector de idioma',
      enTitle: 'Inglés',
      esTitle: 'Español',
    },
    notFound: {
      description:
        'Te has salido del mapa. El archivo que buscas ha sido eliminado o nunca existió en este sector.',
      respawn: 'Respawn (Volver al Inicio)',
    },
  },
};
