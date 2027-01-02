import type { Language, Translations } from './types';

export const translations: Record<Language, Translations> = {
  en: {
    navbar: {
      home: 'Home',
      games: 'Games',
      story: 'Story',
      team: 'Team',
      sponsors: 'Partners',
      services: 'Services',
    },
    hero: {
      titleLine1: 'FROM PLAYERS',
      titleLine2Pre: 'TO ',
      titleLine2Highlight: 'CREATORS',
      description:
        'Crafting worlds that inspire. We transform our love for gaming into unique interactive experiences.',
      badge: 'Córdoba, Argentina • Indie Studio',
      explore: 'Explore',
      playPrototype: 'Play the latest build',
    },
    games: {
      badge: 'Idea Lab',
      titlePre: 'Games in ',
      titleHighlight: 'Development',
      subtitle:
        "The projects taking shape at the core of It's Me Games. Where code meets raw creativity.",
      statusLabel: 'STATUS',
      viewGame: 'View the game',
      playPrototype: 'Play the latest build',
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
          description: "It's Me Games becomes an indie studio and starts The Kernel Keeper.",
        },
        {
          year: '2026',
          title: 'First Playable Prototype',
          description: 'Chapter 1 of The Kernel Keeper is now playable on PC.',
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
        home: "It's Me Games",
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
        genre:
          'Tactical twin-stick roguelite shooter · Isometric and first person · 1 to 4 players · PC (Steam)',
        play: 'Play the latest build',
        accessNote: 'PC download · request access to get it',
        beta: 'Join the beta',
        mobileNotice:
          'The build is for PC, with keyboard and mouse or a controller. Download it on a computer.',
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
            desc: 'Dash straight through danger and send projectiles back with the Data-Blade. Breakable cover, terrain that fights against you, and health that never regenerates.',
          },
          {
            title: 'One Glitch at a time.',
            desc: 'Corruptions that grant massive power at a price: double damage, but no invulnerability on your Dash. Your memory can only hold one.',
          },
          {
            title: 'Risk it or extract.',
            desc: 'Before the boss you can bail out with your progress, or go all in.',
          },
          {
            title: 'Two cameras.',
            desc: "In single-player, switch from isometric to first person anytime: from above you see the system, from inside you see the code. In first person, the interface moves into the Keeper's CRT visor.",
          },
          {
            title: 'Up to four Keepers.',
            desc: 'Local co-op on the same screen: two players in Story, up to four in the other modes. There is no friendly fire, and if one goes down, another can bring them back.',
          },
          {
            title: '90s tech-horror.',
            desc: 'Faceted hard-surface 3D with stylized materials, a dark atmosphere and light that comes from the screens themselves. CRT monitors, green phosphor and original synthwave that rises with the fight.',
          },
        ],
      },
      modes: {
        window: 'NEW_GAME.EXE',
        title: 'Game modes',
        items: [
          {
            name: 'STORY',
            players: '1-2 players',
            desc: 'The full run, with its characters, your upgrades and hidden logs about what Vanguard is hiding.',
          },
          {
            name: 'ARCADE',
            players: '1-4 players',
            desc: 'The whole run without the story: straight into the fight, with a clean screen.',
          },
          {
            name: 'ARENA',
            players: '1-4 players',
            desc: 'Endless waves in the stress test room. Hold out as long as you can and beat your record.',
          },
          {
            name: 'INSERT SEED',
            players: '1-4 players',
            desc: 'Type in six numbers and play the same floors as someone else.',
          },
        ],
      },
      screenshots: {
        window: 'SCREENSHOTS.BMP',
        title: 'Screenshots',
        items: [
          { id: 'hub', caption: "The Keeper's shelter, before going in" },
          { id: 'firstPerson', caption: 'First person: the interface moves into the visor' },
          { id: 'coop', caption: 'Four Keepers in the drawing program' },
          { id: 'pinball', caption: 'Purging the pinball table' },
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
          'Played the build? Tell us what worked, what broke, or what you want to see. We read every message.',
        cta: '> OPEN FEEDBACK FORM',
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
        studio: "A game by It's Me Games · Córdoba, Argentina",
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
          "Relax, you didn't break anything. This is the It's Me Games team saying hi.",
          'Thanks for digging this deep. The next chapters are still compiling.',
        ],
        dismiss: 'Press any key to return to the system _',
      },
    },
    switch: {
      ariaLabel: 'Language selector',
      enTitle: 'English',
      esTitle: 'Spanish',
      ptTitle: 'Portuguese',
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
      services: 'Servicios',
    },
    hero: {
      titleLine1: 'FROM PLAYERS',
      titleLine2Pre: 'TO ',
      titleLine2Highlight: 'CREATORS',
      description:
        'Creando mundos que inspiran. Transformamos nuestra pasión por jugar en experiencias interactivas únicas.',
      badge: 'Córdoba, Argentina • Estudio Indie',
      explore: 'Explorar',
      playPrototype: 'Jugá la última build',
    },
    games: {
      badge: 'Laboratorio de Ideas',
      titlePre: 'Juegos en ',
      titleHighlight: 'Desarrollo',
      subtitle:
        "Los proyectos que están tomando forma en el corazón de It's Me Games. Donde el código se cruza con la creatividad.",
      statusLabel: 'ESTADO',
      viewGame: 'Ver el juego',
      playPrototype: 'Jugá la última build',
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
          description:
            "It's Me Games se convierte en un estudio indie y arranca The Kernel Keeper.",
        },
        {
          year: '2026',
          title: 'Primer prototipo jugable',
          description: 'El Capítulo 1 de The Kernel Keeper ya se puede jugar en PC.',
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
        home: "It's Me Games",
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
        genre:
          'Roguelite twin-stick shooter táctico · Isométrico y primera persona · 1 a 4 jugadores · PC (Steam)',
        play: 'Jugá la última build',
        accessNote: 'Descarga para PC · pedí acceso para bajarla',
        beta: 'Anotarme a la beta',
        mobileNotice:
          'La build es para PC, con teclado y mouse o joystick. Descargala desde una compu.',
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
            desc: 'Atravesá el peligro con el Dash y devolvé los proyectiles con la Data-Blade. Coberturas que se rompen, un terreno que juega en tu contra y una salud que no se regenera.',
          },
          {
            title: 'Un solo Glitch a la vez.',
            desc: 'Corrupciones que te dan un poder enorme a cambio de un precio: el doble de daño, pero sin invulnerabilidad en el Dash. Tu memoria solo soporta una.',
          },
          {
            title: 'Arriesgá o extraé.',
            desc: 'Antes del jefe podés retirarte con tu progreso o jugártela por todo.',
          },
          {
            title: 'Dos cámaras.',
            desc: 'En un jugador, pasá de isométrico a primera persona cuando quieras: arriba ves el sistema, adentro ves el código. En primera persona, la interfaz pasa al visor CRT del Keeper.',
          },
          {
            title: 'Hasta cuatro Keepers.',
            desc: 'Cooperativo local en la misma pantalla: de a dos en Historia y hasta cuatro en los demás modos. No hay fuego amigo, y si uno cae, otro lo puede levantar.',
          },
          {
            title: 'Tech-horror noventero.',
            desc: '3D facetado de superficies duras con materiales estilizados, atmósfera oscura y luz que sale de las propias pantallas. Monitores CRT, fósforo verde y synthwave original que sube con la pelea.',
          },
        ],
      },
      modes: {
        window: 'NUEVA_PARTIDA.EXE',
        title: 'Modos de juego',
        items: [
          {
            name: 'HISTORIA',
            players: '1-2 jugadores',
            desc: 'La partida completa, con sus personajes, tus mejoras y registros escondidos sobre lo que Vanguard oculta.',
          },
          {
            name: 'ARCADE',
            players: '1-4 jugadores',
            desc: 'Toda la partida sin la historia: directo a pelear y con la pantalla limpia.',
          },
          {
            name: 'ARENA',
            players: '1-4 jugadores',
            desc: 'Oleadas sin fin en la sala de pruebas de estrés. Aguantá todo lo que puedas y superá tu récord.',
          },
          {
            name: 'INSERTAR SEMILLA',
            players: '1-4 jugadores',
            desc: 'Escribís seis números y jugás los mismos pisos que otra persona.',
          },
        ],
      },
      screenshots: {
        window: 'CAPTURAS.BMP',
        title: 'Capturas',
        items: [
          { id: 'hub', caption: 'El refugio del Keeper, antes de entrar' },
          { id: 'firstPerson', caption: 'Primera persona: la interfaz pasa al visor' },
          { id: 'coop', caption: 'Cuatro Keepers en el programa de dibujo' },
          { id: 'pinball', caption: 'Purgando la mesa de pinball' },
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
          '¿Jugaste la build? Contanos qué te gustó, qué falló o qué te gustaría ver. Leemos todos los mensajes.',
        cta: '> ABRIR FORMULARIO',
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
        studio: "Un juego de It's Me Games · Córdoba, Argentina",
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
          "Tranquilo: no rompiste nada. Es el equipo de It's Me Games saludándote.",
          'Gracias por bajar hasta acá. Los próximos capítulos todavía se están compilando.',
        ],
        dismiss: 'Presioná cualquier tecla para volver al sistema _',
      },
    },
    switch: {
      ariaLabel: 'Selector de idioma',
      enTitle: 'Inglés',
      esTitle: 'Español',
      ptTitle: 'Portugués',
    },
    notFound: {
      description:
        'Te has salido del mapa. El archivo que buscas ha sido eliminado o nunca existió en este sector.',
      respawn: 'Respawn (Volver al Inicio)',
    },
  },
  pt: {
    navbar: {
      home: 'Início',
      games: 'Jogos',
      story: 'História',
      team: 'Equipe',
      sponsors: 'Parceiros',
      services: 'Serviços',
    },
    hero: {
      titleLine1: 'DE JOGADORES',
      titleLine2Pre: 'A ',
      titleLine2Highlight: 'CRIADORES',
      description:
        'Criando mundos que inspiram. Transformamos nossa paixão por games em experiências interativas únicas.',
      badge: 'Córdoba, Argentina • Estúdio indie',
      explore: 'Explorar',
      playPrototype: 'Jogue a última build',
    },
    games: {
      badge: 'Laboratório de ideias',
      titlePre: 'Jogos em ',
      titleHighlight: 'desenvolvimento',
      subtitle:
        "Os projetos que estão tomando forma no coração da It's Me Games. Onde o código encontra a criatividade.",
      statusLabel: 'STATUS',
      viewGame: 'Ver o jogo',
      playPrototype: 'Jogue a última build',
      layer8: {
        title: 'THE KERNEL KEEPER',
        status: 'EM DESENVOLVIMENTO',
        stage: 'Capítulo 1 jogável',
        tagline: 'O sistema está podre. Você é o expurgo.',
        hook: 'Um roguelite twin-stick tático contra um vírus que volta em cada época do computador. Começa em 1995.',
        tags: ['Roguelite', 'TwinStick', 'TechHorror'],
      },
    },
    about: {
      title: 'Nossa evolução',
      subtitle: 'O caminho de um hobby de fim de semana até um estúdio criativo de jogos.',
      milestones: [
        {
          year: '2020',
          title: 'O começo',
          description:
            'Nasce durante a pandemia como um hobby compartilhado e um canal de streaming.',
        },
        {
          year: '2021',
          title: 'Comunidade e streaming',
          description: 'O canal da Twitch itsmegames_ vira um ponto de encontro.',
        },
        {
          year: '2026',
          title: 'Nasce o estúdio',
          description: "A It's Me Games vira um estúdio indie e começa The Kernel Keeper.",
        },
        {
          year: '2026',
          title: 'Primeiro protótipo jogável',
          description: 'O Capítulo 1 de The Kernel Keeper já pode ser jogado no PC.',
        },
      ],
    },
    team: {
      title: 'A família',
      subtitle: 'As mentes apaixonadas por trás da magia.',
      viewInfo: 'Ver info',
      members: {
        Brunito: {
          name: 'Brunito',
          fullName: 'Bruno Aresu Barella',
          role: 'Produtor executivo',
          description:
            'Produtor executivo, direção criativa, game design, economia, personagens e narrativa.',
        },
        Maxi: {
          name: 'Maxi',
          fullName: 'Máxima Gentili',
          role: 'Estratégia comercial',
          description: 'Estratégia comercial, marketing e imprensa.',
        },
        Azul: {
          name: 'Azul',
          fullName: 'Azul Talavera',
          role: 'QA lead',
          description: 'QA lead, design de interfaces (UI/UX diegética) e desenvolvimento web.',
        },
        Fran: {
          name: 'Fran',
          fullName: 'Francisco Merlini',
          role: 'QA e tester',
          description: 'QA e tester.',
        },
        Lucas: {
          name: 'Lucas',
          fullName: 'Lucas Segovia',
          role: 'Direção de arte',
          description:
            'Direção de arte, modelagem 3D, animação, shading e iluminação, e arte promocional.',
        },
        Nico: {
          name: 'Nico',
          fullName: 'Nicolás Bugedo',
          role: 'Design de som',
          description: 'Design de som, áudio diegético e trilha sonora original.',
        },
        Valen: {
          name: 'Valen',
          fullName: 'Valentino Bongiorno',
          role: 'Tech lead',
          description: 'Tech lead, programação C# (Unity URP), level design e gameplay.',
        },
      },
    },
    sponsors: {
      badge: 'Parcerias',
      titlePre: 'Parceiros ',
      titleHighlight: 'estratégicos',
      subtitle:
        'Unindo forças com instituições e líderes visionários para expandir os limites do entretenimento digital.',
      viewInfo: 'Info do parceiro',
      partners: {
        'UTN FRC': {
          name: 'UTN FRC',
          tier: 'Parceiro acadêmico',
          description:
            'Universidade Tecnológica Nacional - Faculdade Regional Córdoba. Promovendo a inovação tecnológica e a formação profissional.',
        },
        'Lanas Córdoba': {
          name: 'Lanas Córdoba',
          tier: 'Parceiro estratégico',
          description:
            'Referência na indústria têxtil. Colabora ativamente no crescimento de projetos com forte impacto local.',
        },
      },
    },
    footer: {
      founderRole: 'FUNDADOR',
      emailLabel: 'EMAIL:',
    },
    kernelKeeper: {
      boot: {
        lines: [
          'VANGUARD BIOS v4.51 · (C) 1995 Vanguard Mainframes',
          'Memória base: 640K OK',
          'Dispositivo USB detectado: KERNEL_KEEPER.SYS',
          'Descriptografando ambiente…',
          'Iniciando protocolo de expurgo.',
        ],
        skip: 'Pressione qualquer tecla ou clique para pular',
      },
      ui: {
        home: "It's Me Games",
        settingsLabel: 'Opções de exibição',
        fx: 'CRT',
        legibleFont: 'Fonte legível',
        on: 'ON',
        off: 'OFF',
        photosensitivity:
          'Aviso de fotossensibilidade: esta página tem distorções visuais breves. Você pode desativá-las com o botão CRT.',
        minimize: 'Minimizar',
        restore: 'Restaurar',
        close: 'Fechar',
        taskbarLabel: 'Janelas minimizadas',
        memLabel: 'MEM',
        scrollTop: 'Voltar ao topo',
        artPending: 'ARTE PENDENTE',
      },
      hero: {
        status: 'EM DESENVOLVIMENTO · CAPÍTULO 1 JOGÁVEL',
        tagline: 'O sistema está podre. Você é o expurgo.',
        genre:
          'Roguelite twin-stick shooter tático · Isométrico e primeira pessoa · 1 a 4 jogadores · PC (Steam)',
        play: 'Jogue a última build',
        accessNote: 'Download para PC · peça acesso para baixar',
        beta: 'Entrar na beta',
        mobileNotice: 'A build é para PC, com teclado e mouse ou controle. Baixe no computador.',
      },
      story: {
        window: 'REGISTRO_RECUPERADO.TXT',
        title: 'A premissa',
        lines: [
          'Um vírus ciberterrorista ameaça derrubar a rede global. O sistema infectado pertence à **Vanguard Mainframes**.',
          'Como último recurso, um técnico conecta um pendrive de emergência: **o KERNEL Keeper**, um protocolo de expurgo.',
          'Sua missão começa em uma área de trabalho de 1995. Mas a infecção não vai ficar por lá… e a Vanguard esconde algo.',
        ],
      },
      layer7: {
        window: 'ÁREA DE TRABALHO · 1995',
        tag: 'CAPÍTULO 1 // 1995',
        title: 'A área de trabalho',
        intro:
          'O primeiro capítulo é uma área de trabalho dos anos 90 transformada em campo de batalha. Cada zona é a paródia de um programa da época, mostrada do jeito que o software a desenha: janelas, ícones e grades de pixels.',
        hint: 'Não precisa de clique duplo. Um clique basta.',
        zones: [
          {
            id: 'paint',
            name: 'Programa de desenho',
            file: 'DESENHO.EXE',
            line: 'A tela está viva. E não gosta de visitas.',
          },
          {
            id: 'sheet',
            name: 'Planilha',
            file: 'PLANILHA.EXE',
            line: 'Células, fórmulas e algo se movendo entre as linhas.',
          },
          {
            id: 'sandbox',
            name: 'Sala de testes de estresse (opcional)',
            file: 'SANDBOX.EXE',
            line: 'Um desvio opcional. O chão muda entre as ondas, e a recompensa vale o risco.',
          },
          {
            id: 'mail',
            name: 'Programa de e-mail',
            file: 'CORREIO.EXE',
            line: '9.999 mensagens não lidas. Todas querem te matar.',
          },
          {
            id: 'pinball',
            name: 'Mesa de pinball',
            file: 'PINBALL.EXE',
            line: 'Luzes, bumpers e zero piedade.',
          },
          {
            id: 'explorer',
            name: 'Explorador de arquivos (refúgio)',
            file: 'EXPLORADOR.EXE',
            line: 'Um bunker feito de pastas. Aqui não tem combate: você decide se segue em frente ou extrai.',
          },
          {
            id: 'chat',
            name: 'Mensageiro instantâneo',
            file: 'MENSAGEIRO.EXE',
            line: 'Você tem 99+ mensagens não lidas. Nenhuma é de um humano.',
          },
        ],
        hydra: {
          name: 'Hydra Browser',
          file: 'HYDRA.EXE',
          text: 'Uma massa de janelas de navegador que nunca para de abrir abas.',
          warning: 'AMEAÇA DETECTADA',
        },
      },
      howToPlay: {
        window: 'COMO_SE_JOGA.HLP',
        title: 'Como se joga',
        items: [
          {
            title: 'Combate frenético.',
            desc: 'Atravesse o perigo com o Dash e devolva os projéteis com a Data-Blade. Coberturas destrutíveis, um terreno que joga contra você e uma vida que nunca se regenera.',
          },
          {
            title: 'Um Glitch por vez.',
            desc: 'Corrupções que dão um poder enorme, mas cobram seu preço: o dobro de dano, mas sem invulnerabilidade no Dash. Sua memória só consegue guardar uma.',
          },
          {
            title: 'Arriscar ou extrair.',
            desc: 'Antes do chefe, você pode sair com seu progresso ou apostar tudo.',
          },
          {
            title: 'Duas câmeras.',
            desc: 'No modo solo, alterne entre isométrica e primeira pessoa a qualquer momento: de cima você vê o sistema, de dentro você vê o código. Em primeira pessoa, a interface passa para o visor CRT do Keeper.',
          },
          {
            title: 'Até quatro Keepers.',
            desc: 'Cooperativo local na mesma tela: em dupla na História e até quatro nos outros modos. Não há fogo amigo e, se um cair, outro pode levantá-lo.',
          },
          {
            title: 'Tech-horror dos anos 90.',
            desc: '3D facetado de superfícies duras com materiais estilizados, atmosfera escura e uma luz que sai das próprias telas. Monitores CRT, fósforo verde e synthwave original que cresce com a luta.',
          },
        ],
      },
      modes: {
        window: 'NOVO_JOGO.EXE',
        title: 'Modos de jogo',
        items: [
          {
            name: 'HISTÓRIA',
            players: '1-2 jogadores',
            desc: 'A partida completa, com seus personagens, suas melhorias e registros escondidos sobre o que a Vanguard esconde.',
          },
          {
            name: 'ARCADE',
            players: '1-4 jogadores',
            desc: 'A partida inteira sem a história: direto para a luta e com a tela limpa.',
          },
          {
            name: 'ARENA',
            players: '1-4 jogadores',
            desc: 'Ondas sem fim na sala de testes de estresse. Aguente o quanto puder e supere seu recorde.',
          },
          {
            name: 'INSERIR SEMENTE',
            players: '1-4 jogadores',
            desc: 'Digite seis números e jogue os mesmos andares que outra pessoa.',
          },
        ],
      },
      screenshots: {
        window: 'CAPTURAS.BMP',
        title: 'Capturas de tela',
        items: [
          { id: 'hub', caption: 'O refúgio do Keeper, antes de entrar' },
          { id: 'firstPerson', caption: 'Primeira pessoa: a interface passa para o visor' },
          { id: 'coop', caption: 'Quatro Keepers no programa de desenho' },
          { id: 'pinball', caption: 'Limpando a mesa de pinball' },
        ],
      },
      dilemma: {
        pre: 'Cada Glitch que você absorve te deixa mais poderoso. E mais corrompido.',
        question: 'Você vai morrer como herói... ou viver o bastante para se tornar o vilão?',
      },
      locked: {
        window: 'UNIDADE D:\\',
        title: 'PONTO DE RESTAURAÇÃO INDISPONÍVEL',
        text: 'Você limpou o sistema em 1995. A infecção esperou.',
        eras: [
          { year: '1995', label: 'CAPÍTULO 1 · JOGÁVEL', playable: true },
          { year: '2001', label: 'ACESSO NEGADO' },
          { year: '2009', label: 'ACESSO NEGADO' },
          { year: '2021', label: 'ACESSO NEGADO' },
        ],
        retry: 'Tentar novamente',
      },
      signup: {
        window: 'CADASTRO.EXE',
        title: 'Beta fechada',
        prompt:
          'Deixe seu e-mail para se inscrever na próxima beta fechada e apoiar o desenvolvimento.',
        emailLabel: 'Seu e-mail',
        placeholder: 'usuario@setor.com',
        submit: '> CADASTRAR USUÁRIO',
        loading: 'Descriptografando ambiente…',
        success: 'Usuário cadastrado. Avisaremos quando a beta abrir.',
        invalid: 'ERRO 0x0E: esse e-mail não é válido. Confira e tente de novo.',
        error: 'ERRO 0x1F: não foi possível conectar ao servidor. Tente de novo mais tarde.',
      },
      feedback: {
        window: 'FEEDBACK.TXT',
        title: 'Deixe seu feedback',
        prompt:
          'Jogou a build? Conte o que funcionou, o que quebrou ou o que você quer ver. Lemos todas as mensagens.',
        cta: '> ABRIR FORMULÁRIO',
      },
      credits: {
        window: 'CREDITS.LOG',
        title: 'Equipe e estúdio',
        command: '> ler CREDITS.LOG',
        members: [
          {
            name: 'Bruno Aresu Barella',
            role: 'Produtor executivo, direção criativa, game design, economia, personagens e narrativa.',
          },
          {
            name: 'Maxi Gentili',
            role: 'Estratégia comercial, marketing e imprensa.',
          },
          {
            name: 'Azul Talavera',
            role: 'QA lead, design de interfaces (UI/UX diegética) e desenvolvimento web.',
          },
          {
            name: 'Fran Merlini',
            role: 'QA e tester.',
          },
          {
            name: 'Valen Bongiorno',
            role: 'Tech lead, programação C# (Unity URP), level design e gameplay.',
          },
          {
            name: 'Lucas Segovia',
            role: 'Direção de arte, modelagem 3D, animação, shading e iluminação, e arte promocional.',
          },
          {
            name: 'Nico Bugedo',
            role: 'Design de som, áudio diegético e trilha sonora original.',
          },
        ],
        partnersLabel: 'Parceiros estratégicos',
        partners: 'UTN FRC · Lanas Córdoba',
        studio: "Um jogo da It's Me Games · Córdoba, Argentina",
      },
      footer: {
        tagline: 'From Players to Creators',
        location: 'Córdoba, Argentina',
        contactLabel: 'Contato',
        followLabel: 'Siga a gente',
        createdBy: 'Criado por',
      },
      bsod: {
        title: 'KERNEL_KEEPER.SYS',
        lines: [
          'KERNEL_KEEPER.SYS parou de responder. Código de parada: 0xC0FFEE.',
          "Calma, você não quebrou nada. É a equipe da It's Me Games dando um oi.",
          'Obrigado por chegar até aqui. Os próximos capítulos ainda estão compilando.',
        ],
        dismiss: 'Pressione qualquer tecla para voltar ao sistema _',
      },
    },
    switch: {
      ariaLabel: 'Seletor de idioma',
      enTitle: 'Inglês',
      esTitle: 'Espanhol',
      ptTitle: 'Português',
    },
    notFound: {
      description:
        'Você saiu do mapa. O arquivo que você procura foi apagado ou nunca existiu neste setor.',
      respawn: 'Respawn (Voltar ao início)',
    },
  },
};
