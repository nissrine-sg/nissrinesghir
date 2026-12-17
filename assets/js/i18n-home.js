/* Site translations are kept locally; no external translation service is loaded. */
(() => {
  const nav = document.querySelector(".nav-inner") || document.querySelector(".hero .shell");
  if (!nav) return;

  const rows = [
    ["Accueil", "Home", "Inicio", "الرئيسية"],
    ["À propos", "About", "Sobre mí", "نبذة عني"],
    ["Services", "Services", "Servicios", "الخدمات"],
    ["Portfolio", "Portfolio", "Portafolio", "الأعمال"],
    ["Expertise", "Expertise", "Experiencia", "الخبرات"],
    ["Contact", "Contact", "Contacto", "التواصل"],
    ["Réserver un appel", "Book a call", "Reservar una llamada", "حجز مكالمة"],
    ["Lyon · Toulouse · France & à distance", "Lyon · Toulouse · Across France & remote", "Lyon · Toulouse · Toda Francia y a distancia", "ليون · تولوز · في أنحاء فرنسا وعن بُعد"],
    ["Développement Full Stack et solutions IA pour vos projets.", "Full-stack development and AI solutions for your projects.", "Desarrollo full stack y soluciones de IA para sus proyectos.", "تطوير متكامل وحلول ذكاء اصطناعي لمشاريعكم."],
    ["J’interviens sur des missions web, mobile et d’automatisation IA.", "I work on web, mobile and AI automation projects.", "Trabajo en proyectos web, móviles y de automatización con IA.", "أعمل على مشاريع الويب والجوال والأتمتة بالذكاء الاصطناعي."],
    ["TJM adapté au besoin, au périmètre et au mode d’intervention.", "Daily rate tailored to the need, scope and engagement model.", "Tarifa diaria adaptada a las necesidades, el alcance y la modalidad de colaboración.", "الأجر اليومي يُحدَّد بحسب الاحتياجات ونطاق العمل وطريقة التعاون."],
    ["Discuter de votre mission", "Discuss your project", "Hablemos de su proyecto", "لنتحدث عن مشروعكم"],
    ["Ouverte aux opportunités en CDI", "Open to permanent roles", "Abierta a puestos permanentes", "منفتحة على فرص العمل الدائم"],
    ["Disponible pour de nouveaux projets", "Available for new projects", "Disponible para nuevos proyectos", "متاحة لمشاريع جديدة"],
    ["MISSIONS", "PROJECTS", "PROYECTOS", "المشاريع"],
    ["TJM adapté au besoin et au périmètre", "Daily rate based on needs and scope", "Tarifa diaria según necesidades y alcance", "الأجر اليومي حسب الحاجة ونطاق العمل"],
    ["CDI", "PERMANENT ROLE", "PUESTO FIJO", "عمل دائم"],
    ["FRANCE", "FRANCE", "FRANCIA", "فرنسا"],
    ["Présentiel ou à distance", "On-site or remote", "Presencial o a distancia", "حضوريًا أو عن بُعد"],
    ["Approche de réalisation", "Delivery approach", "Método de trabajo", "منهجية التنفيذ"],
    ["Construire avec méthode.", "Build with a clear method.", "Construir con método.", "البناء بمنهجية واضحة."],
    ["Cadrer le besoin", "Define the need", "Definir la necesidad", "تحديد الاحتياج"],
    ["Concevoir la solution", "Design the solution", "Diseñar la solución", "تصميم الحل"],
    ["Développer et vérifier", "Develop and verify", "Desarrollar y verificar", "التطوير والتحقق"],
    ["Faire évoluer", "Improve over time", "Seguir mejorando", "التحسين المستمر"],
    ["Pour une mission", "For a project", "Para un proyecto", "لمشروع"],
    ["Un renfort technique qui comprend le produit.", "Technical support that understands the product.", "Apoyo técnico que entiende el producto.", "دعم تقني يفهم المنتج."],
    ["Après un premier échange, nous clarifions le périmètre, les priorités et le mode d’intervention.", "After an initial conversation, we clarify the scope, priorities and way of working.", "Tras una primera conversación, definimos el alcance, las prioridades y la forma de colaboración.", "بعد محادثة أولى، نحدد نطاق العمل والأولويات وطريقة التعاون."],
    ["Parler de votre projet", "Discuss your project", "Hablemos de su proyecto", "لنتحدث عن مشروعكم"],
    ["Pour un recrutement", "For hiring", "Para contratación", "للتوظيف"],
    ["Une développeuse Full Stack ouverte à un CDI.", "A full-stack developer open to a permanent role.", "Desarrolladora full stack abierta a un puesto permanente.", "مطوّرة متكاملة منفتحة على وظيفة دائمة."],
    ["Découvrez les domaines, le parcours et les projets présentés dans ce portfolio avant de prendre contact.", "Explore my areas of work, experience and projects before getting in touch.", "Conozca mis áreas de trabajo, trayectoria y proyectos antes de contactarme.", "اطّلعوا على مجالات عملي وخبرتي ومشاريعي قبل التواصل معي."],
    ["Consulter mon profil", "View my profile", "Ver mi perfil", "عرض ملفي"],
    ["Ce que je peux construire", "What I can build", "Lo que puedo crear", "ما يمكنني إنجازه"],
    ["Des réponses techniques à des besoins concrets.", "Technical solutions for real needs.", "Soluciones técnicas para necesidades reales.", "حلول تقنية لاحتياجات فعلية."],
    ["Chaque intervention commence par le besoin, les contraintes et les livrables attendus — pas par une liste de technologies.", "Every engagement starts with the need, constraints and expected deliverables — not a list of technologies.", "Cada proyecto empieza por las necesidades, las limitaciones y los resultados esperados, no por una lista de tecnologías.", "يبدأ كل مشروع بفهم الاحتياج والقيود والمخرجات المطلوبة، وليس بقائمة من التقنيات."],
    ["Créer une application métier", "Build a business application", "Crear una aplicación empresarial", "إنشاء تطبيق أعمال"],
    ["Définir les fonctionnalités utiles, construire les APIs et réaliser une interface web adaptée aux utilisateurs.", "Define useful features, build APIs and create a web interface suited to its users.", "Definir funciones útiles, crear API y desarrollar una interfaz web adaptada a los usuarios.", "تحديد الوظائف المفيدة وبناء واجهات برمجية وتصميم واجهة ويب تناسب المستخدمين."],
    ["Faire évoluer une application", "Improve an existing application", "Mejorar una aplicación existente", "تطوير تطبيق قائم"],
    ["Clarifier les parcours, intégrer une nouvelle fonctionnalité ou faire communiquer vos outils existants.", "Refine user journeys, add features or connect existing tools.", "Mejorar los recorridos de usuario, añadir funciones o conectar herramientas existentes.", "تحسين رحلة المستخدم وإضافة مزايا جديدة أو ربط الأدوات الحالية."],
    ["Automatiser avec l’IA", "Automate with AI", "Automatizar con IA", "الأتمتة بالذكاء الاصطناعي"],
    ["Identifier les tâches répétitives et étudier une automatisation utile, contrôlable et adaptée à votre contexte.", "Identify repetitive tasks and assess automation that is useful, controllable and suited to your context.", "Identificar tareas repetitivas y estudiar una automatización útil, controlable y adaptada a su contexto.", "تحديد المهام المتكررة ودراسة أتمتة مفيدة وقابلة للتحكم ومناسبة للسياق."],
    ["Deux parcours", "Two ways to work together", "Dos formas de colaborar", "طريقتان للتعاون"],
    ["Choisir la bonne façon de collaborer.", "Choose the right way to work together.", "Elegir la mejor forma de colaborar.", "اختيار طريقة التعاون المناسبة."],
    ["Rejoindre une équipe produit ou technique", "Join a product or technical team", "Unirme a un equipo de producto o tecnología", "الانضمام إلى فريق منتج أو فريق تقني"],
    ["Découvrez mon parcours, mes compétences et les projets qui illustrent ma manière de travailler.", "Explore my background, skills and projects that show how I work.", "Conozca mi trayectoria, competencias y proyectos que muestran cómo trabajo.", "تعرّفوا على مسيرتي ومهاراتي ومشاريعي التي توضّح أسلوبي في العمل."],
    ["Voir mon profil", "View my profile", "Ver mi perfil", "عرض ملفي"],
    ["Faire avancer un projet numérique", "Move a digital project forward", "Impulsar un proyecto digital", "دفع مشروع رقمي إلى الأمام"],
    ["Parlons du contexte, des fonctionnalités utiles et du périmètre le plus pertinent.", "Let's discuss the context, useful features and the right scope.", "Hablemos del contexto, las funciones útiles y el alcance más adecuado.", "لنتحدث عن السياق والوظائف المفيدة ونطاق العمل الأنسب."],
    ["Présenter votre besoin", "Describe your need", "Explique su necesidad", "اشرحوا احتياجكم"],
    ["Voir des cas concrets", "See real case studies", "Ver casos concretos", "استعراض دراسات حالة"],
    ["Explorez des contextes, contributions et choix techniques présentés avec transparence.", "Explore contexts, contributions and technical decisions presented transparently.", "Explore contextos, contribuciones y decisiones técnicas presentadas con transparencia.", "استعرضوا السياقات والمساهمات والقرارات التقنية المعروضة بشفافية."],
    ["Explorer les projets", "Explore projects", "Explorar proyectos", "استعراض المشاريع"],
    ["Solutions digitales sur mesure.", "Tailored digital solutions.", "Soluciones digitales a medida.", "حلول رقمية مخصّصة."],
    ["Full-Stack, Data & IA · Lyon.", "Full-stack, Data & AI · Lyon.", "Full stack, Datos e IA · Lyon.", "تطوير متكامل وبيانات وذكاء اصطناعي · ليون."],
    ["Explorer", "Explore", "Explorar", "استكشف"],
    ["Prendre rendez-vous", "Book a meeting", "Reservar una cita", "حجز موعد"],
    ["© 2026 Nissrine Sghir. Tous droits réservés.", "© 2026 Nissrine Sghir. All rights reserved.", "© 2026 Nissrine Sghir. Todos los derechos reservados.", "© 2026 نسرين الصغير. جميع الحقوق محفوظة."],
    ["CGU", "Terms of use", "Condiciones de uso", "شروط الاستخدام"],
    ["Politique de confidentialité", "Privacy policy", "Política de privacidad", "سياسة الخصوصية"]
  ];

  rows.push(...[
    ["La technologie a de la valeur quand elle simplifie vraiment le quotidien.", "Technology matters when it genuinely makes everyday life easier.", "La tecnología aporta valor cuando facilita de verdad la vida cotidiana.", "تكتسب التكنولوجيا قيمتها حين تُسهّل الحياة اليومية فعلًا."],
    ["Je conçois des solutions fiables, documentées, sécurisées et orientées business.", "I design reliable, documented, secure solutions focused on business needs.", "Diseño soluciones fiables, documentadas, seguras y orientadas al negocio.", "أصمّم حلولًا موثوقة وموثّقة وآمنة تركّز على احتياجات الأعمال."],
    ["Ingénieure, partenaire, facilitatrice.", "Engineer, partner, problem-solver.", "Ingeniera, colaboradora y facilitadora.", "مهندسة وشريكة وميسّرة للحلول."],
    ["Je suis Nissrine Sghir, ingénieure logicielle Full Stack spécialisée en développement d’applications, intégration d’APIs, automatisation de workflows et valorisation de données.", "I am Nissrine Sghir, a full-stack software engineer specialising in application development, API integration, workflow automation and making data useful.", "Soy Nissrine Sghir, ingeniera de software full stack especializada en desarrollo de aplicaciones, integración de API, automatización de flujos de trabajo y aprovechamiento de datos.", "أنا نسرين الصغير، مهندسة برمجيات متكاملة متخصصة في تطوير التطبيقات وتكامل واجهات البرمجة وأتمتة سير العمل والاستفادة من البيانات."],
    ["Mon parcours réunit des expériences chez Orange Innovation France, Orange Maroc et Aurelia Datalab AI, autour du développement Full Stack, des APIs, de la data et de l’IA appliquée.", "My experience includes work at Orange Innovation France, Orange Maroc and Aurelia Datalab AI in full-stack development, APIs, data and applied AI.", "Mi trayectoria incluye experiencias en Orange Innovation France, Orange Maroc y Aurelia Datalab AI en desarrollo full stack, API, datos e IA aplicada.", "تشمل خبرتي العمل لدى Orange Innovation France وOrange Maroc وAurelia Datalab AI في التطوير المتكامل وواجهات البرمجة والبيانات والذكاء الاصطناعي التطبيقي."],
    ["Chez Aurelia Datalab AI, j’ai également travaillé sur des workflows et des solutions de gestion documentaire : une expérience sectorielle qui enrichit ma pratique, sans définir l’ensemble de mon profil.", "At Aurelia Datalab AI, I also worked on workflows and document-management solutions: sector experience that enriches my work without defining my entire profile.", "En Aurelia Datalab AI también trabajé en flujos de trabajo y gestión documental: una experiencia sectorial que enriquece mi práctica sin definir todo mi perfil.", "عملت أيضًا لدى Aurelia Datalab AI على سير العمل وحلول إدارة الوثائق؛ وهي خبرة متخصصة تُثري عملي دون أن تختزل ملفي المهني."],
    ["J’associe les compétences techniques — Java, Python, Angular, Spring Boot, data et IA — à une approche produit : UX/UI, Figma et amélioration des parcours.", "I combine technical skills — Java, Python, Angular, Spring Boot, data and AI — with a product approach: UX/UI, Figma and user-journey improvements.", "Combino competencias técnicas — Java, Python, Angular, Spring Boot, datos e IA — con un enfoque de producto: UX/UI, Figma y mejora de recorridos.", "أجمع بين المهارات التقنية — Java وPython وAngular وSpring Boot والبيانات والذكاء الاصطناعي — ومنهجية المنتج في تجربة المستخدم وFigma وتحسين المسارات."],
    ["Aujourd’hui, j’accompagne les entreprises dans la modernisation de leurs systèmes, l’automatisation de leurs processus et la création de solutions adaptées aux besoins métier.", "Today I help companies modernise systems, automate processes and build solutions tailored to business needs.", "Hoy ayudo a las empresas a modernizar sistemas, automatizar procesos y crear soluciones adaptadas a sus necesidades.", "أساعد الشركات اليوم على تحديث أنظمتها وأتمتة عملياتها وإنشاء حلول ملائمة لاحتياجات أعمالها."],
    ["Français", "French", "Francés", "الفرنسية"],
    ["Anglais · avancé", "English · advanced", "Inglés · avanzado", "الإنجليزية · مستوى متقدم"],
    ["Arabe · langue maternelle", "Arabic · native", "Árabe · lengua materna", "العربية · اللغة الأم"],
    ["Formation", "Education", "Formación", "التعليم"],
    ["Un socle Data, sécurité & ingénierie.", "A foundation in data, security and engineering.", "Una base en datos, seguridad e ingeniería.", "أساس في البيانات والأمن والهندسة."],
    ["Master 2 Data & Sécurité Informatique", "Master's degree in Data and IT Security", "Máster en Datos y Seguridad Informática", "ماجستير في البيانات وأمن المعلومات"],
    ["Université Lyon 1 · Lyon, France", "Lyon 1 University · Lyon, France", "Universidad Lyon 1 · Lyon, Francia", "جامعة ليون 1 · ليون، فرنسا"],
    ["Diplôme d’ingénierie MIAGE", "MIAGE engineering degree", "Título de ingeniería MIAGE", "دبلوم هندسة MIAGE"],
    ["EMSI Rabat · Informatique & Réseaux", "EMSI Rabat · Computing and Networks", "EMSI Rabat · Informática y Redes", "EMSI الرباط · المعلوماتية والشبكات"],
    ["Licence Génie Informatique", "Bachelor's degree in Computer Engineering", "Licenciatura en Ingeniería Informática", "إجازة في هندسة الحاسوب"],
    ["FST Tanger · Sciences & Techniques", "FST Tangier · Science and Technology", "FST Tánger · Ciencias y Técnicas", "كلية العلوم والتقنيات بطنجة"],
    ["Rendez-vous", "Meeting", "Cita", "موعد"],
    ["30 minutes pour cadrer la suite.", "30 minutes to plan the next steps.", "30 minutos para definir los próximos pasos.", "ثلاثون دقيقة لتحديد الخطوات التالية."],
    ["Un échange simple pour comprendre votre projet, vos priorités et voir comment je peux vous aider.", "A straightforward conversation to understand your project and priorities and see how I can help.", "Una conversación sencilla para comprender su proyecto, sus prioridades y cómo puedo ayudarle.", "محادثة بسيطة لفهم مشروعكم وأولوياتكم وكيف يمكنني المساعدة."],
    ["Appel découverte", "Introductory call", "Llamada inicial", "مكالمة تعارف"],
    ["Choisissez un créneau proposé dans Google Agenda pour échanger sur votre besoin.", "Choose an available Google Calendar slot to discuss your needs.", "Elija un horario disponible en Google Calendar para hablar de sus necesidades.", "اختاروا موعدًا متاحًا في تقويم Google لمناقشة احتياجاتكم."],
    ["✓ 30 minutes", "✓ 30 minutes", "✓ 30 minutos", "✓ 30 دقيقة"],
    ["✓ Réservation via Google Agenda", "✓ Booking via Google Calendar", "✓ Reserva mediante Google Calendar", "✓ الحجز عبر تقويم Google"],
    ["✓ Confirmation selon les modalités indiquées par Google", "✓ Confirmation according to Google's instructions", "✓ Confirmación según las instrucciones de Google", "✓ التأكيد وفق تعليمات Google"],
    ["Réserver directement dans mon agenda", "Book directly in my calendar", "Reserve directamente en mi calendario", "احجزوا مباشرة في تقويمي"],
    ["Consultez les créneaux proposés, choisissez celui qui vous convient et renseignez vos coordonnées. Google Agenda vous indiquera les modalités de confirmation.", "Check the available slots, choose one that suits you and enter your details. Google Calendar will show how the booking is confirmed.", "Consulte los horarios, elija el que le convenga e introduzca sus datos. Google Calendar le indicará cómo se confirma la reserva.", "اطّلعوا على المواعيد المتاحة، واختاروا المناسب وأدخلوا بياناتكم. سيعرض تقويم Google طريقة تأكيد الحجز."],
    ["Voir les créneaux disponibles ↗", "View available times ↗", "Ver horarios disponibles ↗", "عرض المواعيد المتاحة ↗"],
    ["La réservation s’ouvre dans un nouvel onglet Google Agenda.", "The booking page opens in a new Google Calendar tab.", "La reserva se abre en una nueva pestaña de Google Calendar.", "تُفتح صفحة الحجز في علامة تبويب جديدة لتقويم Google."],
    ["Solutions digitales sur mesure", "Tailored digital solutions", "Soluciones digitales a medida", "حلول رقمية مخصّصة"],
    ["Des services adaptés à votre activité.", "Services tailored to your business.", "Servicios adaptados a su actividad.", "خدمات ملائمة لنشاطكم."],
    ["Une offre transversale pour créer, améliorer, connecter et maintenir vos outils numériques. Le périmètre et le TJM sont définis après un premier échange.", "Cross-functional services to build, improve, connect and maintain your digital tools. Scope and daily rate are agreed after an initial discussion.", "Servicios transversales para crear, mejorar, conectar y mantener sus herramientas digitales. El alcance y la tarifa diaria se definen tras una primera conversación.", "خدمات متكاملة لإنشاء أدواتكم الرقمية وتحسينها وربطها وصيانتها. يُحدَّد نطاق العمل والأجر اليومي بعد محادثة أولى."],
    ["Création web", "Web development", "Creación web", "تطوير الويب"],
    ["Sites vitrines, e-commerce et applications web.", "Business websites, e-commerce and web applications.", "Sitios corporativos, comercio electrónico y aplicaciones web.", "مواقع تعريفية ومتاجر إلكترونية وتطبيقات ويب."],
    ["Référencement naturel, SEO local et optimisation technique.", "Organic search, local SEO and technical optimisation.", "Posicionamiento orgánico, SEO local y optimización técnica.", "تحسين الظهور في البحث، وتحسين البحث المحلي والجوانب التقنية."],
    ["Applications", "Applications", "Aplicaciones", "التطبيقات"],
    ["Applications web, mobiles et logiciels sur mesure.", "Web and mobile apps and custom software.", "Aplicaciones web, móviles y software a medida.", "تطبيقات ويب وجوال وبرمجيات مخصّصة."],
    ["Automatisation", "Automation", "Automatización", "الأتمتة"],
    ["E-mails, formulaires, notifications et synchronisation de données.", "Emails, forms, notifications and data synchronisation.", "Correos, formularios, notificaciones y sincronización de datos.", "رسائل بريد ونماذج وإشعارات ومزامنة بيانات."],
    ["Intelligence artificielle", "Artificial intelligence", "Inteligencia artificial", "الذكاء الاصطناعي"],
    ["Assistants, recherche documentaire et analyse de données.", "Assistants, document search and data analysis.", "Asistentes, búsqueda documental y análisis de datos.", "مساعدون ذكيون وبحث في الوثائق وتحليل بيانات."],
    ["Data & BI", "Data & BI", "Datos y BI", "البيانات وذكاء الأعمال"],
    ["Dashboards, reporting et statistiques utiles à la décision.", "Dashboards, reporting and decision-ready statistics.", "Paneles, informes y estadísticas para apoyar decisiones.", "لوحات معلومات وتقارير وإحصاءات تدعم القرار."],
    ["Intégration", "Integration", "Integración", "التكامل"],
    ["API, paiement, calendriers et logiciels existants.", "APIs, payments, calendars and existing software.", "API, pagos, calendarios y software existente.", "واجهات برمجة ودفع وتقويمات وبرامج قائمة."],
    ["Sécurité", "Security", "Seguridad", "الأمن"],
    ["Sécurisation des accès, sauvegardes et maintenance préventive.", "Access security, backups and preventive maintenance.", "Protección de accesos, copias de seguridad y mantenimiento preventivo.", "تأمين الوصول والنسخ الاحتياطي والصيانة الوقائية."],
    ["Maquettes, ergonomie et refonte d’interfaces.", "Wireframes, usability and interface redesign.", "Maquetas, usabilidad y rediseño de interfaces.", "نماذج أولية وسهولة استخدام وإعادة تصميم الواجهات."],
    ["Maintenance", "Maintenance", "Mantenimiento", "الصيانة"],
    ["Corrections, mises à jour et assistance.", "Bug fixes, updates and support.", "Correcciones, actualizaciones y asistencia.", "إصلاحات وتحديثات ودعم."],
    ["Vous avez un besoin digital ? Parlons de votre projet.", "Have a digital need? Let's discuss your project.", "¿Tiene una necesidad digital? Hablemos de su proyecto.", "هل لديكم احتياج رقمي؟ لنتحدث عن مشروعكم."],
    ["Présenter mon besoin", "Describe my need", "Explicar mi necesidad", "شرح احتياجي"]
  ]);

  rows.push(...[
    ["Clients & équipes", "Clients and teams", "Clientes y equipos", "العملاء والفرق"],
    ["Questions et intégrations", "Questions and integrations", "Consultas e integraciones", "الاستفسارات والتكاملات"],
    ["Assistant IA", "AI assistant", "Asistente de IA", "مساعد ذكي"],
    ["Observabilité", "Observability", "Observabilidad", "قابلية المراقبة"],
    ["Documentation comme produit", "Documentation as a product", "Documentación como producto", "التوثيق بوصفه منتجًا"],
    ["Rendre les contrats d’API cohérents pour diminuer la friction d’intégration.", "Make API contracts consistent to reduce integration friction.", "Hacer coherentes los contratos de API para facilitar la integración.", "توحيد عقود واجهات البرمجة لتقليل صعوبات التكامل."],
    ["IA ciblée", "Targeted AI", "IA enfocada", "ذكاء اصطناعي موجّه"],
    ["Automatiser les demandes répétitives tout en conservant l’expertise humaine pour les cas complexes.", "Automate recurring requests while keeping human expertise for complex cases.", "Automatizar solicitudes repetitivas manteniendo la experiencia humana para los casos complejos.", "أتمتة الطلبات المتكررة مع الحفاظ على الخبرة البشرية للحالات المعقّدة."],
    ["Mesure avant évolution", "Measure before changing", "Medir antes de evolucionar", "القياس قبل التطوير"],
    ["Utiliser les données d’usage Kibana pour prioriser les améliorations produit.", "Use Kibana usage data to prioritise product improvements.", "Usar los datos de uso de Kibana para priorizar mejoras del producto.", "استخدام بيانات Kibana لتحديد أولويات تحسين المنتج."],
    ["Migration accompagnée", "Supported migration", "Migración acompañada", "انتقال مدعوم"],
    ["Réduire les risques en traitant compatibilité, communication et support ensemble.", "Reduce risks by addressing compatibility, communication and support together.", "Reducir riesgos abordando conjuntamente compatibilidad, comunicación y soporte.", "تقليل المخاطر عبر معالجة التوافق والتواصل والدعم معًا."],
    ["Parcours magasin", "In-store journey", "Recorrido en tienda", "تجربة المتجر"],
    ["Besoin utilisateur", "User need", "Necesidad del usuario", "احتياج المستخدم"],
    ["Application Angular", "Angular application", "Aplicación Angular", "تطبيق Angular"],
    ["Expérience web", "Web experience", "Experiencia web", "تجربة الويب"],
    ["Logique métier", "Business logic", "Lógica de negocio", "منطق الأعمال"],
    ["Mobile · données · QR codes", "Mobile · data · QR codes", "Móvil · datos · códigos QR", "الجوال · البيانات · رموز QR"],
    ["Web et mobile cohérents", "Consistent web and mobile", "Web y móvil coherentes", "اتساق الويب والجوال"],
    ["Aligner les deux interfaces autour d’un même parcours métier.", "Align both interfaces around one business journey.", "Alinear ambas interfaces en torno a un mismo recorrido de negocio.", "مواءمة الواجهتين حول مسار عمل واحد."],
    ["QR code comme passerelle", "QR code as a bridge", "Código QR como puente", "رمز QR كحلقة وصل"],
    ["Simplifier le transfert de la liste d’achat vers l’expérience en magasin.", "Simplify transfer of the shopping list into the in-store experience.", "Simplificar el paso de la lista de compra a la experiencia en tienda.", "تسهيل نقل قائمة الشراء إلى تجربة المتجر."],
    ["Figma avant développement", "Figma before development", "Figma antes del desarrollo", "Figma قبل التطوير"],
    ["Valider les parcours et réduire les incompréhensions fonctionnelles.", "Validate user journeys and reduce functional misunderstandings.", "Validar los recorridos y reducir malentendidos funcionales.", "التحقق من المسارات وتقليل سوء الفهم الوظيفي."],
    ["Séparation des responsabilités", "Separation of responsibilities", "Separación de responsabilidades", "فصل المسؤوليات"],
    ["Garder l’interface, la logique métier et les données clairement structurées.", "Keep the interface, business logic and data clearly structured.", "Mantener claramente estructuradas la interfaz, la lógica de negocio y los datos.", "الحفاظ على بنية واضحة للواجهة ومنطق الأعمال والبيانات."],
    ["Documents métier", "Business documents", "Documentos de negocio", "وثائق الأعمال"],
    ["Sources hétérogènes", "Diverse sources", "Fuentes diversas", "مصادر متنوعة"],
    ["Gestion documentaire", "Document management", "Gestión documental", "إدارة الوثائق"],
    ["APIs & workflows", "APIs and workflows", "API y flujos de trabajo", "واجهات برمجة وسير عمل"],
    ["Recherche · qualification", "Search · classification", "Búsqueda · clasificación", "بحث · تصنيف"],
    ["Structurer avant d’automatiser", "Structure before automating", "Estructurar antes de automatizar", "الهيكلة قبل الأتمتة"],
    ["Clarifier les métadonnées et les workflows avant d’ajouter l’intelligence.", "Clarify metadata and workflows before adding intelligence.", "Aclarar metadatos y flujos de trabajo antes de añadir inteligencia.", "توضيح البيانات الوصفية وسير العمل قبل إضافة الذكاء الاصطناعي."],
    ["APIs comme contrat", "APIs as contracts", "API como contratos", "واجهات البرمجة كعقود"],
    ["Découpler les modules et faciliter la circulation contrôlée de l’information.", "Decouple modules and enable controlled information flow.", "Desacoplar módulos y facilitar un flujo controlado de información.", "فصل الوحدات وتسهيل تدفق المعلومات بصورة مضبوطة."],
    ["IA avec finalité métier", "AI with a business purpose", "IA con finalidad empresarial", "ذكاء اصطناعي لهدف عملي"],
    ["Cibler la recherche et la qualification plutôt qu’une IA générique.", "Focus on search and classification rather than generic AI.", "Centrarse en búsqueda y clasificación en lugar de IA genérica.", "التركيز على البحث والتصنيف بدل ذكاء اصطناعي عام."],
    ["Traçabilité", "Traceability", "Trazabilidad", "التتبّع"],
    ["Préserver la compréhension des traitements dans un contexte documentaire.", "Keep document-processing steps understandable and traceable.", "Mantener comprensibles los procesos documentales.", "الحفاظ على وضوح عمليات معالجة الوثائق وإمكانية تتبّعها."],
    ["Statistiques et cookies", "Statistics and cookies", "Estadísticas y cookies", "الإحصاءات وملفات تعريف الارتباط"],
    ["Statistiques facultatives", "Optional statistics", "Estadísticas opcionales", "إحصاءات اختيارية"],
    ["Laisser désactivé", "Keep disabled", "Mantener desactivado", "إبقاؤها معطّلة"],
    ["Activer", "Enable", "Activar", "تفعيل"],
    ["Le site fonctionne sans cookies de mesure. Avec votre accord, Google Analytics indique les pages consultées, les clics sur le contact, le CV ou la prise de rendez-vous, et les formulaires envoyés. Ces chiffres aident à améliorer le site ; le contenu de vos messages n’est pas transmis à Analytics.", "The site works without measurement cookies. With your consent, Google Analytics records pages viewed, clicks on contact, the CV and booking, and submitted forms. These figures help improve the site; the content of your messages is not sent to Analytics.", "El sitio funciona sin cookies de medición. Con su permiso, Google Analytics registra las páginas vistas, clics en contacto, CV o reservas y formularios enviados. Estos datos ayudan a mejorar el sitio; el contenido de sus mensajes no se envía a Analytics.", "يعمل الموقع دون ملفات تعريف ارتباط للقياس. بموافقتكم، يسجّل Google Analytics الصفحات المعروضة والنقرات على التواصل والسيرة الذاتية والحجز والنماذج المرسلة. تساعد هذه الأرقام في تحسين الموقع؛ ولا يُرسل محتوى رسائلكم إلى Analytics."]
  ]);

  rows.push(...[
    ["Informations légales", "Legal information", "Información legal", "معلومات قانونية"],
    ["Conditions générales d’utilisation", "Terms of use", "Condiciones de uso", "شروط الاستخدام"],
    ["Les règles applicables à la consultation et à l’utilisation de ce portfolio.", "The rules that apply when viewing and using this portfolio.", "Normas aplicables a la consulta y utilización de este portafolio.", "القواعد المطبّقة على تصفح هذا الموقع واستخدامه."],
    ["Objet du site", "Purpose of the site", "Objeto del sitio", "غرض الموقع"],
    ["Ce site présente le parcours, les compétences et une sélection de réalisations professionnelles de Nissrine Sghir. Son contenu est fourni à titre informatif.", "This site presents Nissrine Sghir's background, skills and selected professional work. Its content is provided for information only.", "Este sitio presenta la trayectoria, las competencias y una selección de trabajos profesionales de Nissrine Sghir. Su contenido es informativo.", "يعرض هذا الموقع مسيرة نسرين الصغير ومهاراتها ومجموعة من أعمالها المهنية. يُقدَّم محتواه لأغراض معلوماتية فقط."],
    ["Accès et disponibilité", "Access and availability", "Acceso y disponibilidad", "الوصول والتوافر"],
    ["L’accès au site est gratuit. Le site peut être modifié, suspendu ou rendu temporairement indisponible pour maintenance, mise à jour ou raison technique.", "Access to the site is free. The site may be changed, suspended or temporarily unavailable for maintenance, updates or technical reasons.", "El acceso al sitio es gratuito. El sitio puede modificarse, suspenderse o no estar disponible temporalmente por mantenimiento, actualizaciones o motivos técnicos.", "الوصول إلى الموقع مجاني. قد يُعدَّل الموقع أو يُعلَّق أو يصبح غير متاح مؤقتًا بسبب الصيانة أو التحديثات أو أسباب تقنية."],
    ["Propriété intellectuelle", "Intellectual property", "Propiedad intelectual", "الملكية الفكرية"],
    ["Les textes, la structure, l’identité visuelle et les éléments originaux de ce portfolio sont protégés. Toute reproduction ou réutilisation substantielle nécessite une autorisation préalable, sauf exceptions prévues par la loi.", "The text, structure, visual identity and original elements of this portfolio are protected. Substantial reproduction or reuse requires prior permission, except where the law provides otherwise.", "Los textos, la estructura, la identidad visual y los elementos originales del portafolio están protegidos. Su reproducción o reutilización sustancial requiere autorización previa, salvo las excepciones legales.", "النصوص والبنية والهوية البصرية والعناصر الأصلية لهذا الموقع محمية. تتطلب إعادة الإنتاج أو إعادة الاستخدام الجوهري إذنًا مسبقًا، ما لم ينص القانون على استثناء."],
    ["Contenu des études de cas", "Case-study content", "Contenido de los casos", "محتوى دراسات الحالة"],
    ["Les études de cas décrivent des expériences professionnelles de manière synthétique. Elles ne publient pas d’informations confidentielles, de code propriétaire ni de données internes appartenant aux organisations concernées.", "Case studies summarise professional experience. They do not disclose confidential information, proprietary code or internal data belonging to the organisations concerned.", "Los casos resumen experiencias profesionales. No divulgan información confidencial, código propietario ni datos internos de las organizaciones correspondientes.", "تلخّص دراسات الحالة خبرات مهنية، ولا تنشر معلومات سرية أو شيفرة مملوكة أو بيانات داخلية تخص الجهات المعنية."],
    ["Liens et services externes", "External links and services", "Enlaces y servicios externos", "الروابط والخدمات الخارجية"],
    ["Certains liens conduisent vers des services tiers, notamment Google Agenda, GitHub ou FormSubmit. Leur utilisation relève des conditions et politiques de ces services.", "Some links lead to third-party services, including Google Calendar, GitHub and FormSubmit. Their use is governed by those services' terms and policies.", "Algunos enlaces conducen a servicios externos como Google Calendar, GitHub o FormSubmit. Su uso se rige por las condiciones y políticas de dichos servicios.", "تؤدي بعض الروابط إلى خدمات خارجية، منها تقويم Google وGitHub وFormSubmit. يخضع استخدامها لشروط تلك الخدمات وسياساتها."],
    ["Responsabilité", "Liability", "Responsabilidad", "المسؤولية"],
    ["Les informations sont présentées avec soin, mais ne constituent pas une garantie contractuelle. L’utilisatrice ou l’utilisateur reste responsable de l’usage qu’il fait des informations et liens disponibles.", "Information is prepared with care but does not constitute a contractual guarantee. Users remain responsible for how they use the information and links provided.", "La información se presenta con cuidado, pero no constituye una garantía contractual. Cada persona es responsable del uso que haga de la información y los enlaces disponibles.", "تُعرض المعلومات بعناية، لكنها لا تشكّل ضمانًا تعاقديًا. يبقى المستخدم مسؤولًا عن طريقة استخدامه للمعلومات والروابط المتاحة."],
    ["Droit applicable", "Applicable law", "Ley aplicable", "القانون المعمول به"],
    ["Les présentes conditions sont soumises au droit français. Toute question peut être adressée à", "These terms are governed by French law. Questions may be sent to", "Estas condiciones se rigen por la legislación francesa. Las preguntas pueden enviarse a", "تخضع هذه الشروط للقانون الفرنسي. يمكن إرسال الأسئلة إلى"],
    ["Dernière mise à jour : septembre 2026.", "Last updated: September 2026.", "Última actualización: septiembre de 2026.", "آخر تحديث: سبتمبر 2026."],
    ["Les données traitées, leur finalité et vos moyens de contrôle.", "The data processed, why it is processed and how you can control it.", "Los datos tratados, su finalidad y sus opciones de control.", "البيانات المعالجة وأغراضها ووسائل التحكم فيها."],
    ["Responsable du site", "Site operator", "Responsable del sitio", "مسؤول الموقع"],
    ["Nissrine Sghir est responsable des données collectées directement depuis ce portfolio. Toute demande peut être envoyée à", "Nissrine Sghir is responsible for data collected directly through this portfolio. Requests may be sent to", "Nissrine Sghir es responsable de los datos recogidos directamente mediante este portafolio. Las solicitudes pueden enviarse a", "نسرين الصغير مسؤولة عن البيانات التي تُجمع مباشرة عبر هذا الموقع. يمكن إرسال الطلبات إلى"],
    ["Mesure d’audience", "Audience measurement", "Medición de audiencia", "قياس الزيارات"],
    ["Aucune mesure d’audience n’est activée sans action de votre part. Depuis « Statistiques et cookies » en bas de page, vous pouvez autoriser Google Analytics à mesurer les pages consultées et certains clics utiles (prise de rendez-vous, contact et téléchargement du CV). Vous pouvez retirer cet accord au même endroit à tout moment. Le site reste accessible sans cette mesure.", "No audience measurement is enabled without your action. Under ‘Statistics and cookies’ at the bottom of the page, you may allow Google Analytics to measure pages viewed and selected clicks (booking, contact and CV download). You can withdraw this choice there at any time. The site remains accessible without measurement.", "No se activa la medición de audiencia sin su acción. En «Estadísticas y cookies», al pie de página, puede permitir que Google Analytics mida las páginas vistas y algunos clics (reserva, contacto y descarga del CV). Puede retirar su elección allí en cualquier momento. El sitio sigue accesible sin esta medición.", "لا يُفعّل قياس الزيارات دون إجراء من جانبكم. من خلال «الإحصاءات وملفات تعريف الارتباط» أسفل الصفحة، يمكنكم السماح لـGoogle Analytics بقياس الصفحات المعروضة وبعض النقرات (الحجز والتواصل وتنزيل السيرة الذاتية). يمكنكم سحب الموافقة هناك في أي وقت، ويبقى الموقع متاحًا دون القياس."],
    ["Formulaire de contact", "Contact form", "Formulario de contacto", "نموذج التواصل"],
    ["Le nom, l’adresse e-mail et le message saisis sont transmis via FormSubmit uniquement pour répondre à la demande. Ne transmettez pas de données sensibles. Les informations sont conservées le temps nécessaire au suivi de l’échange.", "Your name, email address and message are sent via FormSubmit solely to respond to your request. Please do not send sensitive data. Information is kept for as long as needed to follow up.", "El nombre, correo electrónico y mensaje se envían mediante FormSubmit únicamente para responder a su solicitud. No envíe datos sensibles. La información se conserva durante el tiempo necesario para el seguimiento.", "يُرسل الاسم وعنوان البريد والرسالة عبر FormSubmit فقط للرد على الطلب. يُرجى عدم إرسال بيانات حساسة. تُحفظ المعلومات للمدة اللازمة لمتابعة التواصل."],
    ["Prise de rendez-vous", "Appointment booking", "Reserva de citas", "حجز المواعيد"],
    ["La réservation est assurée par Google Agenda. Les données saisies sur la page de réservation sont traitées par Google selon ses propres conditions et sa politique de confidentialité.", "Booking is provided through Google Calendar. Data entered on its booking page is processed by Google under its own terms and privacy policy.", "La reserva se realiza mediante Google Calendar. Google trata los datos introducidos en su página de reserva según sus propias condiciones y política de privacidad.", "يتم الحجز عبر تقويم Google. وتعالج Google البيانات المدخلة في صفحة الحجز وفق شروطها وسياسة خصوصيتها."],
    ["Vos droits", "Your rights", "Sus derechos", "حقوقكم"],
    ["Vous pouvez demander l’accès, la rectification ou la suppression des données communiquées directement via le formulaire. Vous pouvez aussi retirer votre accord pour la mesure d’audience avec « Statistiques et cookies » en bas de page.", "You can request access to, correction or deletion of data sent directly through the form. You can also withdraw consent to audience measurement using ‘Statistics and cookies’ at the bottom of the page.", "Puede solicitar acceso, rectificación o supresión de los datos enviados mediante el formulario. También puede retirar su consentimiento a la medición de audiencia en «Estadísticas y cookies», al pie de página.", "يمكنكم طلب الوصول إلى البيانات المرسلة عبر النموذج أو تصحيحها أو حذفها. ويمكنكم كذلك سحب موافقتكم على قياس الزيارات عبر «الإحصاءات وملفات تعريف الارتباط» أسفل الصفحة."],
    ["Services externes", "External services", "Servicios externos", "الخدمات الخارجية"],
    ["Les liens vers Google Agenda, GitHub et d’autres sites ouvrent des services indépendants. Leur fonctionnement et leurs traitements de données relèvent de leurs éditeurs respectifs.", "Links to Google Calendar, GitHub and other sites open independent services. Their operation and data processing are the responsibility of their respective providers.", "Los enlaces a Google Calendar, GitHub y otros sitios abren servicios independientes. Su funcionamiento y tratamiento de datos corresponden a sus respectivos proveedores.", "تفتح الروابط إلى تقويم Google وGitHub ومواقع أخرى خدمات مستقلة. تقع مسؤولية تشغيلها ومعالجة بياناتها على مزوّديها."],
    ["Dernière mise à jour : décembre 2026.", "Last updated: December 2026.", "Última actualización: diciembre de 2026.", "آخر تحديث: ديسمبر 2026."],
    ["Page introuvable — Nissrine Sghir", "Page not found — Nissrine Sghir", "Página no encontrada — Nissrine Sghir", "الصفحة غير موجودة — نسرين الصغير"],
    ["Erreur 404", "Error 404", "Error 404", "خطأ 404"],
    ["Cette page n’existe pas.", "This page does not exist.", "Esta página no existe.", "هذه الصفحة غير موجودة."],
    ["Revenons à l’essentiel.", "Let's return to the essentials.", "Volvamos a lo esencial.", "لنعد إلى الصفحة الرئيسية."]
  ]);

  rows.push(...[
    ["← Toutes les études de cas", "← All case studies", "← Todos los casos", "← جميع دراسات الحالة"],
    ["Faire évoluer des processus documentaires avec des APIs et l’IA appliquée.", "Improve document processes with APIs and applied AI.", "Mejorar procesos documentales con API e IA aplicada.", "تطوير العمليات الوثائقية بواجهات البرمجة والذكاء الاصطناعي التطبيقي."],
    ["Rôle", "Role", "Función", "الدور"],
    ["Consultante ECM/GED & Software Engineer", "ECM/document-management consultant and software engineer", "Consultora ECM/gestión documental e ingeniera de software", "مستشارة إدارة محتوى ووثائق ومهندسة برمجيات"],
    ["Mission", "Project", "Proyecto", "المهمة"],
    ["Analyse, architecture et développement", "Analysis, architecture and development", "Análisis, arquitectura y desarrollo", "التحليل والمعمارية والتطوير"],
    ["Domaine", "Domain", "Ámbito", "المجال"],
    ["Gestion documentaire", "Document management", "Gestión documental", "إدارة الوثائق"],
    ["Contexte", "Context", "Contexto", "السياق"],
    ["La mission porte sur la centralisation des documents, des données métier et des suivis opérationnels autour d’une approche ECM/GED, notamment avec Alfresco.", "The project centres on bringing together documents, business data and operational tracking through an ECM/document-management approach, notably with Alfresco.", "El proyecto reúne documentos, datos de negocio y seguimiento operativo mediante un enfoque ECM/gestión documental, especialmente con Alfresco.", "يركّز المشروع على جمع الوثائق وبيانات الأعمال والمتابعة التشغيلية ضمن نهج لإدارة المحتوى والوثائق، خصوصًا باستخدام Alfresco."],
    ["Mon intervention", "My contribution", "Mi intervención", "مساهمتي"],
    ["Analyse des besoins ECM/GED et structuration des workflows.", "ECM/document-management needs analysis and workflow structuring.", "Análisis de necesidades ECM/gestión documental y estructuración de flujos de trabajo.", "تحليل احتياجات إدارة المحتوى والوثائق وهيكلة سير العمل."],
    ["Développement de modules full-stack et d’APIs.", "Development of full-stack modules and APIs.", "Desarrollo de módulos full stack y API.", "تطوير وحدات متكاملة وواجهات برمجة."],
    ["Automatisation d’étapes de gestion documentaire.", "Automation of document-management steps.", "Automatización de etapas de gestión documental.", "أتمتة مراحل في إدارة الوثائق."],
    ["Amélioration de la circulation de l’information entre les équipes.", "Improving information flow between teams.", "Mejora del flujo de información entre equipos.", "تحسين تدفق المعلومات بين الفرق."],
    ["Intégration d’IA appliquée pour la recherche et la qualification.", "Integration of applied AI for search and classification.", "Integración de IA aplicada para búsqueda y clasificación.", "دمج ذكاء اصطناعي تطبيقي للبحث والتصنيف."],
    ["Vision système", "System view", "Visión del sistema", "رؤية النظام"],
    ["L’objectif est de traiter la donnée documentaire comme un actif métier : structurée, recherchable, traçable et utilisable dans les processus opérationnels.", "The goal is to treat document data as a business asset: structured, searchable, traceable and useful in operational processes.", "El objetivo es tratar los datos documentales como un activo empresarial: estructurado, localizable, trazable y útil para las operaciones.", "الهدف هو التعامل مع بيانات الوثائق بوصفها أصلًا للأعمال: منظّمة وقابلة للبحث والتتبّع والاستخدام في العمليات."],
    ["Valeur apportée", "Value delivered", "Valor aportado", "القيمة المضافة"],
    ["Des workflows mieux structurés, une information plus accessible et une base technique permettant d’intégrer progressivement des fonctions intelligentes.", "Better-structured workflows, more accessible information and a technical foundation for gradually adding intelligent features.", "Flujos de trabajo mejor estructurados, información más accesible y una base técnica para incorporar gradualmente funciones inteligentes.", "سير عمل أكثر تنظيمًا، ومعلومات أسهل وصولًا، وأساس تقني يسمح بإضافة مزايا ذكية تدريجيًا."],
    ["Un projet ECM/GED ou d’automatisation documentaire ?", "An ECM/document-management or document-automation project?", "¿Un proyecto ECM/gestión documental o de automatización?", "هل لديكم مشروع لإدارة الوثائق أو أتمتتها؟"],
    ["Parlons-en", "Let's talk", "Hablemos", "لنتحدث"],
    ["Fiabiliser une plateforme IoT/M2M et accélérer le support grâce à l’IA.", "Make an IoT/M2M platform more reliable and improve support with AI.", "Mejorar la fiabilidad de una plataforma IoT/M2M y agilizar el soporte con IA.", "تعزيز موثوقية منصة إنترنت الأشياء وتحسين الدعم بالذكاء الاصطناعي."],
    ["Période", "Period", "Período", "الفترة"],
    ["Février — juillet 2025", "February — July 2025", "Febrero — julio de 2025", "فبراير — يوليو 2025"],
    ["Enjeu", "Challenge", "Desafío", "التحدي"],
    ["Adoption et support des APIs", "API adoption and support", "Adopción y soporte de API", "اعتماد واجهات البرمجة ودعمها"],
    ["Apport", "Contribution", "Aportación", "المساهمة"],
    ["Documentation, assistance IA et observabilité", "Documentation, AI assistance and observability", "Documentación, asistencia con IA y observabilidad", "التوثيق والمساعدة الذكية وقابلية المراقبة"],
    ["La plateforme IoT/M2M nécessitait une intégration client plus fiable, une documentation cohérente et une meilleure visibilité sur l’usage des APIs.", "The IoT/M2M platform needed more reliable customer integrations, consistent documentation and better visibility into API usage.", "La plataforma IoT/M2M necesitaba integraciones de clientes más fiables, documentación coherente y mayor visibilidad del uso de las API.", "احتاجت منصة إنترنت الأشياء إلى تكامل أكثر موثوقية للعملاء، وتوثيق متسق، ورؤية أوضح لاستخدام واجهات البرمجة."],
    ["Amélioration de la conception et de la cohérence des APIs REST/SOAP.", "Improving the design and consistency of REST/SOAP APIs.", "Mejora del diseño y la coherencia de las API REST/SOAP.", "تحسين تصميم واجهات REST/SOAP واتساقها."],
    ["Accompagnement des migrations et résolution des problèmes d’intégration.", "Supporting migrations and resolving integration issues.", "Apoyo en migraciones y resolución de problemas de integración.", "دعم عمليات الانتقال وحل مشكلات التكامل."],
    ["Développement d’un chatbot d’assistance avec Python, Node.js, LLM et MCP.", "Building a support chatbot with Python, Node.js, LLM and MCP.", "Desarrollo de un chatbot de soporte con Python, Node.js, LLM y MCP.", "تطوير مساعد محادثة للدعم باستخدام Python وNode.js ونماذج لغوية وMCP."],
    ["Création de dashboards Kibana pour suivre l’usage et détecter les tendances.", "Creating Kibana dashboards to track usage and identify trends.", "Creación de paneles Kibana para seguir el uso y detectar tendencias.", "إنشاء لوحات Kibana لمتابعة الاستخدام ورصد الاتجاهات."],
    ["Approche d’ingénierie", "Engineering approach", "Enfoque de ingeniería", "المنهجية الهندسية"],
    ["J’ai relié documentation, observabilité et automatisation du support afin de traiter le problème comme un parcours produit complet.", "I connected documentation, observability and support automation to address the issue as an end-to-end product journey.", "Conecté documentación, observabilidad y automatización del soporte para tratar el problema como un recorrido integral del producto.", "ربطت بين التوثيق وقابلية المراقبة وأتمتة الدعم لمعالجة المشكلة ضمن رحلة منتج متكاملة."],
    ["Résultat", "Outcome", "Resultado", "النتيجة"],
    ["Le chatbot et les dashboards ont facilité l’accès à l’information et renforcé la capacité des équipes à comprendre l’usage des APIs.", "The chatbot and dashboards helped make information easier to access and gave teams more visibility into API usage.", "El chatbot y los paneles facilitaron el acceso a la información y dieron a los equipos más visibilidad sobre el uso de las API.", "ساهم المساعد ولوحات المعلومات في تسهيل الوصول إلى المعلومات ومنح الفرق رؤية أوضح لاستخدام واجهات البرمجة."],
    ["Un enjeu d’API, d’observabilité ou d’IA appliquée ?", "Facing an API, observability or applied-AI challenge?", "¿Un desafío de API, observabilidad o IA aplicada?", "هل تواجهون تحديًا في واجهات البرمجة أو المراقبة أو الذكاء الاصطناعي التطبيقي؟"],
    ["Digitaliser le parcours d’achat en magasin sur le web et le mobile.", "Digitalise the in-store shopping journey across web and mobile.", "Digitalizar el recorrido de compra en tienda mediante web y móvil.", "رقمنة تجربة الشراء داخل المتجر عبر الويب والجوال."],
    ["Mars — juillet 2023", "March — July 2023", "Marzo — julio de 2023", "مارس — يوليو 2023"],
    ["Canaux", "Channels", "Canales", "القنوات"],
    ["Web et mobile", "Web and mobile", "Web y móvil", "الويب والجوال"],
    ["Parcours en magasin", "In-store journey", "Recorrido en tienda", "رحلة الشراء داخل المتجر"],
    ["Problème métier", "Business problem", "Problema de negocio", "مشكلة العمل"],
    ["Le projet visait à fluidifier l’expérience d’achat en magasin en reliant une application web à une expérience mobile simple pour les utilisateurs.", "The project aimed to streamline in-store shopping by connecting a web application with a simple mobile experience.", "El proyecto buscaba agilizar la compra en tienda conectando una aplicación web con una experiencia móvil sencilla.", "هدف المشروع إلى تسهيل الشراء داخل المتجر بربط تطبيق ويب بتجربة جوال بسيطة للمستخدمين."],
    ["Ma contribution", "My contribution", "Mi contribución", "مساهمتي"],
    ["Contribution à l’application web développée avec Spring Boot et Angular.", "Contributing to the web application built with Spring Boot and Angular.", "Contribución a la aplicación web desarrollada con Spring Boot y Angular.", "المساهمة في تطبيق الويب المطوّر باستخدام Spring Boot وAngular."],
    ["Participation à l’application mobile Flutter.", "Contributing to the Flutter mobile application.", "Participación en la aplicación móvil Flutter.", "المشاركة في تطوير تطبيق الجوال بـFlutter."],
    ["Intégration de listes d’achat accessibles via QR codes.", "Integrating shopping lists accessible through QR codes.", "Integración de listas de compra accesibles mediante códigos QR.", "دمج قوائم شراء يمكن الوصول إليها برموز QR."],
    ["Mise en place d’un suivi plus fluide des articles.", "Implementing smoother item tracking.", "Implementación de un seguimiento más fluido de los artículos.", "تحسين متابعة المنتجات."],
    ["Conception des maquettes UX/UI sous Figma.", "Designing UX/UI mockups in Figma.", "Diseño de maquetas UX/UI en Figma.", "تصميم نماذج تجربة المستخدم في Figma."],
    ["Collaboration produit", "Product collaboration", "Colaboración de producto", "التعاون حول المنتج"],
    ["Les maquettes Figma ont servi de support de validation fonctionnelle pour aligner les besoins métier et les développements avant l’implémentation.", "Figma mockups supported functional validation, aligning business needs and development before implementation.", "Las maquetas Figma facilitaron la validación funcional y alinearon las necesidades de negocio con el desarrollo antes de implementar.", "دعمت نماذج Figma التحقق الوظيفي ومواءمة احتياجات الأعمال مع التطوير قبل التنفيذ."],
    ["Une expérience cohérente entre web et mobile, un parcours enrichi par les QR codes et une meilleure compréhension partagée entre les interlocuteurs métier et techniques.", "A consistent web and mobile experience, a journey enhanced by QR codes and a shared understanding between business and technical teams.", "Una experiencia coherente entre web y móvil, un recorrido enriquecido con códigos QR y mejor entendimiento compartido entre equipos de negocio y técnicos.", "تجربة متسقة بين الويب والجوال، ومسار مدعوم برموز QR، وفهم مشترك أفضل بين فرق الأعمال والتقنية."],
    ["Vous développez un parcours web et mobile métier ?", "Building a business web and mobile journey?", "¿Está creando un recorrido empresarial web y móvil?", "هل تطوّرون تجربة أعمال على الويب والجوال؟"],
    ["Architecture fonctionnelle", "Functional architecture", "Arquitectura funcional", "المعمارية الوظيفية"],
    ["Décisions et compromis", "Decisions and trade-offs", "Decisiones y compromisos", "القرارات والمفاضلات"]
  ]);

  rows.push(...[
    ["Pratique d’ingénierie", "Engineering practice", "Práctica de ingeniería", "الممارسة الهندسية"],
    ["Concevoir pour durer. Livrer pour être utile.", "Design to last. Deliver to make a difference.", "Diseñar para durar. Entregar para ser útil.", "تصميم يدوم. وتنفيذ ذو فائدة."],
    ["Mon approche relie architecture, qualité, sécurité, observabilité et compréhension métier tout au long du cycle de vie du produit.", "My approach connects architecture, quality, security, observability and business understanding throughout the product lifecycle.", "Mi enfoque conecta arquitectura, calidad, seguridad, observabilidad y comprensión del negocio durante todo el ciclo de vida del producto.", "يربط نهجي بين المعمارية والجودة والأمن وقابلية المراقبة وفهم الأعمال طوال دورة حياة المنتج."],
    ["Vision produit & ingénierie", "Product and engineering vision", "Visión de producto e ingeniería", "رؤية المنتج والهندسة"],
    ["Une démarche de bout en bout", "An end-to-end approach", "Un enfoque de principio a fin", "منهجية من البداية إلى النهاية"],
    ["Cadrer", "Define", "Definir", "تحديد"],
    ["Besoin & impact", "Need and impact", "Necesidad e impacto", "الاحتياج والأثر"],
    ["Concevoir", "Design", "Diseñar", "تصميم"],
    ["Architecture & sécurité", "Architecture and security", "Arquitectura y seguridad", "المعمارية والأمن"],
    ["Livrer", "Deliver", "Entregar", "تسليم"],
    ["Qualité & automatisation", "Quality and automation", "Calidad y automatización", "الجودة والأتمتة"],
    ["Améliorer", "Improve", "Mejorar", "تحسين"],
    ["Mesure & observabilité", "Measurement and observability", "Medición y observabilidad", "القياس وقابلية المراقبة"],
    ["Domaines de maîtrise", "Areas of expertise", "Áreas de especialización", "مجالات الخبرة"],
    ["Une expertise structurée, pas une liste de mots-clés.", "Structured expertise, not a list of keywords.", "Experiencia estructurada, no una lista de palabras clave.", "خبرة منظّمة، لا مجرد قائمة كلمات مفتاحية."],
    ["Chaque domaine correspond à des responsabilités exercées dans des contextes professionnels.", "Each area reflects responsibilities carried out in professional settings.", "Cada área refleja responsabilidades asumidas en contextos profesionales.", "يعكس كل مجال مسؤوليات مارستها في سياقات مهنية."],
    ["Architecture & APIs", "Architecture and APIs", "Arquitectura y API", "المعمارية وواجهات البرمجة"],
    ["Conception de services maintenables, contrats REST/SOAP cohérents, documentation OpenAPI et intégrations robustes.", "Design of maintainable services, consistent REST/SOAP contracts, OpenAPI documentation and robust integrations.", "Diseño de servicios mantenibles, contratos REST/SOAP coherentes, documentación OpenAPI e integraciones robustas.", "تصميم خدمات قابلة للصيانة، وعقود REST/SOAP متسقة، وتوثيق OpenAPI، وتكاملات متينة."],
    ["Découpage métier et responsabilités claires", "Business boundaries and clear responsibilities", "División funcional y responsabilidades claras", "تقسيم وظيفي ومسؤوليات واضحة"],
    ["Gestion des erreurs et versionnement", "Error handling and versioning", "Gestión de errores y versiones", "معالجة الأخطاء وإدارة الإصدارات"],
    ["Microservices et intégration de systèmes", "Microservices and systems integration", "Microservicios e integración de sistemas", "الخدمات المصغّرة وتكامل الأنظمة"],
    ["Qualité & Delivery", "Quality and delivery", "Calidad y entrega", "الجودة والتسليم"],
    ["Une fonctionnalité n’est terminée que lorsqu’elle est testable, documentée et exploitable.", "A feature is complete only when it can be tested, documented and operated.", "Una función solo está terminada cuando puede probarse, documentarse y utilizarse.", "لا تكتمل الميزة إلا حين تصبح قابلة للاختبار وموثّقة وقابلة للتشغيل."],
    ["Tests API et validation fonctionnelle", "API tests and functional validation", "Pruebas de API y validación funcional", "اختبار واجهات البرمجة والتحقق الوظيفي"],
    ["Revue de code et Git", "Code review and Git", "Revisión de código y Git", "مراجعة الشيفرة وGit"],
    ["Docker et GitLab CI/CD", "Docker and GitLab CI/CD", "Docker y GitLab CI/CD", "Docker وGitLab CI/CD"],
    ["Sécurité applicative", "Application security", "Seguridad de aplicaciones", "أمن التطبيقات"],
    ["Prise en compte des risques dès la conception des interfaces et des échanges.", "Considering risks from the design of interfaces and data exchanges onward.", "Consideración de riesgos desde el diseño de interfaces e intercambios.", "مراعاة المخاطر منذ تصميم الواجهات وتبادل البيانات."],
    ["OWASP et validation des entrées", "OWASP and input validation", "OWASP y validación de entradas", "OWASP والتحقق من المدخلات"],
    ["Burp Suite, OWASP ZAP, Wireshark", "Burp Suite, OWASP ZAP, Wireshark", "Burp Suite, OWASP ZAP, Wireshark", "Burp Suite وOWASP ZAP وWireshark"],
    ["Traçabilité et gestion sécurisée des erreurs", "Traceability and secure error handling", "Trazabilidad y gestión segura de errores", "التتبّع والمعالجة الآمنة للأخطاء"],
    ["Data & Observabilité", "Data and observability", "Datos y observabilidad", "البيانات وقابلية المراقبة"],
    ["Transformer les signaux techniques et métier en décisions compréhensibles.", "Turn technical and business signals into understandable decisions.", "Convertir señales técnicas y de negocio en decisiones comprensibles.", "تحويل المؤشرات التقنية والتجارية إلى قرارات مفهومة."],
    ["Elasticsearch et Kibana", "Elasticsearch and Kibana", "Elasticsearch y Kibana", "Elasticsearch وKibana"],
    ["Dashboards et indicateurs d’usage", "Dashboards and usage indicators", "Paneles e indicadores de uso", "لوحات معلومات ومؤشرات استخدام"],
    ["Power BI, SQL et modélisation", "Power BI, SQL and modelling", "Power BI, SQL y modelado", "Power BI وSQL والنمذجة"],
    ["IA appliquée", "Applied AI", "IA aplicada", "الذكاء الاصطناعي التطبيقي"],
    ["Intégrer l’IA lorsqu’elle réduit réellement une friction ou augmente la valeur du produit.", "Integrate AI when it genuinely reduces friction or increases product value.", "Integrar IA cuando realmente reduce fricciones o aumenta el valor del producto.", "إدماج الذكاء الاصطناعي حين يخفف عائقًا فعليًا أو يزيد قيمة المنتج."],
    ["Assistants LLM et NLP", "LLM and NLP assistants", "Asistentes LLM y NLP", "مساعدون بنماذج لغوية ومعالجة لغة طبيعية"],
    ["Recherche et qualification documentaire", "Document search and classification", "Búsqueda y clasificación documental", "البحث في الوثائق وتصنيفها"],
    ["Automatisation avec contrôle humain", "Human-supervised automation", "Automatización con supervisión humana", "أتمتة بإشراف بشري"],
    ["Leadership technique", "Technical leadership", "Liderazgo técnico", "القيادة التقنية"],
    ["Créer de l’alignement entre contraintes métier, choix techniques et expérience utilisateur.", "Align business constraints, technical choices and user experience.", "Alinear las limitaciones de negocio, las decisiones técnicas y la experiencia de usuario.", "مواءمة قيود الأعمال والخيارات التقنية وتجربة المستخدم."],
    ["Cadrage et spécifications fonctionnelles", "Scoping and functional specifications", "Definición de alcance y especificaciones funcionales", "تحديد النطاق والمواصفات الوظيفية"],
    ["Accompagnement des migrations", "Migration support", "Acompañamiento de migraciones", "دعم عمليات الانتقال"],
    ["Documentation et transmission", "Documentation and knowledge sharing", "Documentación y transferencia de conocimientos", "التوثيق ونقل المعرفة"],
    ["Cadre de décision", "Decision framework", "Marco de decisión", "إطار اتخاذ القرار"],
    ["Les questions que je pose avant de construire.", "Questions I ask before building.", "Preguntas que hago antes de construir.", "الأسئلة التي أطرحها قبل البناء."],
    ["Valeur", "Value", "Valor", "القيمة"],
    ["Quel problème concret résolvons-nous et comment mesurer le résultat ?", "What concrete problem are we solving, and how will we measure the result?", "¿Qué problema concreto resolvemos y cómo mediremos el resultado?", "ما المشكلة المحددة التي نحلّها وكيف نقيس النتيجة؟"],
    ["Échelle", "Scale", "Escala", "التوسّع"],
    ["Quels volumes, usages et changements futurs l’architecture doit-elle absorber ?", "What volumes, usage patterns and future changes must the architecture handle?", "¿Qué volúmenes, usos y cambios futuros debe soportar la arquitectura?", "ما الأحجام وأنماط الاستخدام والتغييرات المستقبلية التي يجب أن تستوعبها المعمارية؟"],
    ["Risque", "Risk", "Riesgo", "المخاطر"],
    ["Quelles données, dépendances et surfaces d’attaque faut-il protéger ?", "Which data, dependencies and attack surfaces need protection?", "¿Qué datos, dependencias y superficies de ataque debemos proteger?", "ما البيانات والتبعيات ونقاط الهجوم التي ينبغي حمايتها؟"],
    ["Exploitation", "Operations", "Operación", "التشغيل"],
    ["Comment diagnostiquer, maintenir et faire évoluer la solution en production ?", "How will we diagnose, maintain and improve the solution in production?", "¿Cómo diagnosticar, mantener y mejorar la solución en producción?", "كيف نشخّص الحل ونصونه ونطوّره في بيئة الإنتاج؟"],
    ["Voir comment ces principes s’appliquent dans des projets réels.", "See these principles applied in real projects.", "Vea cómo se aplican estos principios en proyectos reales.", "شاهدوا كيف تُطبَّق هذه المبادئ في مشاريع حقيقية."],
    ["Explorer les études de cas", "Explore case studies", "Explorar casos de estudio", "استعراض دراسات الحالة"],
    ["Preuves", "Evidence", "Pruebas", "أمثلة عملية"]
  ]);

  rows.push(...[
    ["Parlons de votre projet ou d’une opportunité.", "Let's discuss your project or an opportunity.", "Hablemos de su proyecto o de una oportunidad.", "لنتحدث عن مشروعكم أو عن فرصة عمل."],
    ["Mission, besoin digital ou CDI : décrivez votre contexte et votre objectif pour démarrer l’échange.", "Project, digital need or permanent role: describe your context and goal to start the conversation.", "Proyecto, necesidad digital o puesto permanente: describa su contexto y objetivo para iniciar la conversación.", "مشروع أو احتياج رقمي أو وظيفة دائمة: اشرحوا السياق والهدف لبدء الحوار."],
    ["Restons en contact", "Let's stay in touch", "Sigamos en contacto", "لنبقَ على تواصل"],
    ["Disponible pour des missions Full Stack, applications web et mobiles, APIs, automatisation, data et IA appliquée.", "Available for full-stack projects, web and mobile applications, APIs, automation, data and applied AI.", "Disponible para proyectos full stack, aplicaciones web y móviles, API, automatización, datos e IA aplicada.", "متاحة لمشاريع التطوير المتكامل وتطبيقات الويب والجوال وواجهات البرمجة والأتمتة والبيانات والذكاء الاصطناعي التطبيقي."],
    ["Téléphone", "Phone", "Teléfono", "الهاتف"],
    ["Démarrer une conversation", "Start a conversation", "Iniciar una conversación", "بدء محادثة"],
    ["Localisation", "Location", "Ubicación", "الموقع"],
    ["Lyon, France", "Lyon, France", "Lyon, Francia", "ليون، فرنسا"],
    ["Nom", "Name", "Nombre", "الاسم"],
    ["Entreprise", "Company", "Empresa", "الشركة"],
    ["Votre besoin", "Your needs", "Su necesidad", "احتياجكم"],
    ["Envoyer ma demande", "Send my message", "Enviar mi mensaje", "إرسال رسالتي"],
    ["Votre message sera transmis via FormSubmit à nissrinetech@gmail.com. Si l’envoi échoue,", "Your message will be sent via FormSubmit to nissrinetech@gmail.com. If sending fails,", "Su mensaje se enviará mediante FormSubmit a nissrinetech@gmail.com. Si el envío falla,", "ستُرسل رسالتكم عبر FormSubmit إلى nissrinetech@gmail.com. إذا تعذّر الإرسال،"],
    ["envoyez un e-mail", "send an email", "envíe un correo", "أرسلوا بريدًا إلكترونيًا"],
    ["Votre demande a bien été transmise. Nissrine reviendra vers vous dès que possible.", "Your message has been sent. Nissrine will reply as soon as possible.", "Su mensaje se ha enviado. Nissrine le responderá lo antes posible.", "أُرسلت رسالتكم. سترد نسرين في أقرب وقت ممكن."],
    ["Message envoyé", "Message sent", "Mensaje enviado", "تم إرسال الرسالة"],
    ["Merci pour votre demande. Nissrine vous répondra dès que possible.", "Thank you for your message. Nissrine will reply as soon as possible.", "Gracias por su mensaje. Nissrine le responderá lo antes posible.", "شكرًا على رسالتكم. سترد نسرين في أقرب وقت ممكن."],
    ["Retour à l’accueil", "Back to home", "Volver al inicio", "العودة إلى الرئيسية"],
    ["Envoi en cours…", "Sending…", "Enviando…", "جارٍ الإرسال…"],
    ["Votre message est en cours d’envoi…", "Your message is being sent…", "Se está enviando su mensaje…", "جارٍ إرسال رسالتكم…"],
    ["Votre demande est en cours de traitement. Merci de patienter quelques instants.", "Your request is being processed. Please wait a moment.", "Su solicitud se está procesando. Espere un momento.", "تجري معالجة طلبكم. يُرجى الانتظار قليلًا."],
    ["L’envoi ne peut pas être confirmé. Vous pouvez écrire directement à nissrinetech@gmail.com.", "Sending could not be confirmed. You can email nissrinetech@gmail.com directly.", "No se pudo confirmar el envío. Puede escribir directamente a nissrinetech@gmail.com.", "تعذّر تأكيد الإرسال. يمكنكم الكتابة مباشرة إلى nissrinetech@gmail.com."],
    ["Études de cas", "Case studies", "Casos de estudio", "دراسات الحالة"],
    ["Des décisions techniques reliées à des résultats concrets.", "Technical decisions linked to tangible outcomes.", "Decisiones técnicas vinculadas a resultados concretos.", "قرارات تقنية مرتبطة بنتائج ملموسة."],
    ["Chaque mission présente le contexte, mon rôle, les choix d’ingénierie et l’impact obtenu.", "Each case study describes the context, my role, engineering decisions and the observed contribution.", "Cada caso presenta el contexto, mi función, las decisiones de ingeniería y la aportación observada.", "توضح كل دراسة السياق ودوري والقرارات الهندسية والمساهمة الملحوظة."],
    ["Plateforme IoT/M2M, assistant IA et observabilité des APIs", "IoT/M2M platform, AI assistant and API observability", "Plataforma IoT/M2M, asistente de IA y observabilidad de API", "منصة إنترنت الأشياء، ومساعد ذكي، ومراقبة واجهات البرمجة"],
    ["Fiabilisation des intégrations REST/SOAP, accompagnement des migrations, assistant LLM et dashboards Kibana.", "More reliable REST/SOAP integrations, migration support, an LLM assistant and Kibana dashboards.", "Integraciones REST/SOAP más fiables, apoyo en migraciones, asistente LLM y paneles Kibana.", "تعزيز موثوقية تكامل REST/SOAP، ودعم عمليات النقل، ومساعد لغوي، ولوحات Kibana."],
    ["Documentation, assistance IA et indicateurs d’usage au service du support technique.", "Documentation, AI support and usage indicators for technical support teams.", "Documentación, asistencia con IA e indicadores de uso para el soporte técnico.", "توثيق ومساعدة بالذكاء الاصطناعي ومؤشرات استخدام لدعم الفرق التقنية."],
    ["Lire l’étude de cas", "Read the case study", "Leer el caso", "قراءة دراسة الحالة"],
    ["Digitalisation du parcours d’achat en magasin", "Digitalising the in-store shopping journey", "Digitalización del recorrido de compra en tienda", "رقمنة تجربة الشراء داخل المتجر"],
    ["Expérience web Spring Boot/Angular et mobile Flutter, listes d’achat via QR codes, suivi des articles et conception UX/UI sous Figma.", "A Spring Boot/Angular web experience and Flutter mobile app, QR-code shopping lists, item tracking and UX/UI design in Figma.", "Experiencia web con Spring Boot/Angular y móvil con Flutter, listas mediante códigos QR, seguimiento de artículos y diseño UX/UI en Figma.", "تجربة ويب باستخدام Spring Boot وAngular وتطبيق Flutter للجوال، وقوائم شراء برموز QR، وتتبع المنتجات، وتصميم تجربة المستخدم في Figma."],
    ["Workflows documentaires, APIs et IA appliquée", "Document workflows, APIs and applied AI", "Flujos documentales, API e IA aplicada", "سير عمل الوثائق وواجهات البرمجة والذكاء الاصطناعي التطبيقي"],
    ["Analyse des besoins, modules Full Stack et APIs autour de processus documentaires ; assistance IA pour la recherche et la qualification.", "Needs analysis, full-stack modules and APIs for document processes; AI support for search and classification.", "Análisis de necesidades, módulos full stack y API para procesos documentales; asistencia con IA para búsqueda y clasificación.", "تحليل احتياجات ووحدات تطوير متكامل وواجهات برمجة للعمليات الوثائقية، مع دعم ذكاء اصطناعي للبحث والتصنيف."],
    ["Outils web et mobile opérationnels", "Operational web and mobile tools", "Herramientas web y móviles operativas", "أدوات ويب وجوال تشغيلية"],
    ["Centralisation de données scolaires, automatisation CRUD et application hybride de gestion d’inventaire avec stockage SQLite et backend PHP.", "Centralised school data, automated CRUD operations and a hybrid inventory app using SQLite and a PHP backend.", "Centralización de datos escolares, automatización CRUD y aplicación híbrida de inventario con SQLite y backend PHP.", "تجميع بيانات مدرسية وأتمتة عمليات الإنشاء والقراءة والتحديث والحذف، وتطبيق هجين لإدارة المخزون باستخدام SQLite وPHP."],
    ["Discuter d’un projet similaire", "Discuss a similar project", "Hablar de un proyecto similar", "مناقشة مشروع مشابه"],
    ["Vous cherchez une ingénieure capable de relier métier, architecture et delivery ?", "Looking for an engineer who connects business needs, architecture and delivery?", "¿Busca una ingeniera que conecte negocio, arquitectura y ejecución?", "هل تبحثون عن مهندسة تربط بين احتياجات الأعمال والمعمارية والتنفيذ؟"],
    ["Échangeons 30 minutes", "Let's talk for 30 minutes", "Hablemos durante 30 minutos", "لنتحدث لمدة 30 دقيقة"],
    ["Télécharger le CV", "Download CV", "Descargar CV", "تنزيل السيرة الذاتية"],
    ["Confidentialité", "Privacy", "Privacidad", "الخصوصية"]
  ]);

  rows.push(...[
    ["Prestations", "Services", "Servicios", "الخدمات"],
    ["Profil", "Profile", "Perfil", "الملف الشخصي"],
    ["Mobile", "Mobile", "Móvil", "الجوال"],
    ["APIs", "APIs", "API", "واجهات برمجة"],
    ["Full Stack, web, mobile & IA.", "Full-stack, web, mobile and AI.", "Full stack, web, móvil e IA.", "تطوير متكامل وويب وجوال وذكاء اصطناعي."],
    ["Full-Stack & Data · Lyon.", "Full-stack and data · Lyon.", "Full stack y datos · Lyon.", "تطوير متكامل وبيانات · ليون."],
    ["Software Engineer Full-Stack, Data & AI · Lyon.", "Full-stack, data and AI software engineer · Lyon.", "Ingeniera de software full stack, datos e IA · Lyon.", "مهندسة برمجيات متكاملة وبيانات وذكاء اصطناعي · ليون."],
    ["Réserver 30 minutes", "Book 30 minutes", "Reservar 30 minutos", "حجز 30 دقيقة"],
    ["Mission, projet, opportunité CDI, contexte…", "Project, permanent role, context…", "Proyecto, puesto permanente, contexto…", "مشروع أو وظيفة دائمة أو سياق العمل…"],
    ["Nissrine Tech — accueil", "Nissrine Tech — home", "Nissrine Tech — inicio", "نسرين تك — الرئيسية"],
    ["Ouvrir le menu", "Open menu", "Abrir menú", "فتح القائمة"],
    ["Langue du site", "Site language", "Idioma del sitio", "لغة الموقع"],
    ["Aller au contenu", "Skip to content", "Ir al contenido", "الانتقال إلى المحتوى"],
    ["Aurelia Datalab AI · Depuis juillet 2025", "Aurelia Datalab AI · Since July 2025", "Aurelia Datalab AI · Desde julio de 2025", "Aurelia Datalab AI · منذ يوليو 2025"],
    ["Aurelia Datalab AI · Depuis 2025", "Aurelia Datalab AI · Since 2025", "Aurelia Datalab AI · Desde 2025", "Aurelia Datalab AI · منذ 2025"],
    ["Applications métier · 2021—2022", "Business applications · 2021—2022", "Aplicaciones empresariales · 2021—2022", "تطبيقات أعمال · 2021—2022"]
  ]);

  const columns = { fr: 0, en: 1, es: 2, ar: 3 };
  const lookup = new Map(rows.map((row) => [row[0], row]));
  const picker = document.createElement("div");
  picker.className = "language-picker";
  picker.innerHTML = '<label for="site-language">Langue</label><select id="site-language" aria-label="Langue du site"><option value="fr">FR</option><option value="en">ENG</option><option value="es">ESP</option><option value="ar">عربي</option></select>';
  nav.appendChild(picker);

  const fileName = location.pathname.split("/").pop() || "index.html";
  const pageLanguage = fileName.match(/\.(en|es|ar)\.html$/)?.[1] || "fr";
  const page = fileName.replace(/\.(en|es|ar)\.html$/, ".html");
  const metaText = {
    "index.html": [
      ["Nissrine Tech | Full-stack developer, web and AI", "Nissrine Tech | Desarrollo full stack, web e IA", "نسرين تك | تطوير متكامل وحلول ويب وذكاء اصطناعي"],
      ["Full-stack web, mobile and AI development. Available for projects across France and open to permanent roles.", "Desarrollo web, móvil e IA. Disponible para proyectos en toda Francia y abierta a puestos permanentes.", "تطوير الويب والجوال والذكاء الاصطناعي. متاحة لمشاريع في أنحاء فرنسا وفرص العمل الدائم."]
    ],
    "about.html": [
      ["About Nissrine Sghir | Full-stack software engineer", "Sobre Nissrine Sghir | Ingeniera full stack", "نبذة عن نسرين الصغير | مهندسة برمجيات متكاملة"],
      ["Discover Nissrine Sghir's background in full-stack development, Java, Spring Boot, Angular, React, data and AI.", "Conozca la trayectoria de Nissrine Sghir en desarrollo full stack, Java, Spring Boot, Angular, React, datos e IA.", "تعرّفوا على خبرة نسرين الصغير في التطوير المتكامل وJava وSpring Boot وAngular وReact والبيانات والذكاء الاصطناعي."]
    ],
    "services.html": [
      ["Web, AI and automation services | Nissrine Tech", "Servicios web, IA y automatización | Nissrine Tech", "خدمات الويب والذكاء الاصطناعي والأتمتة | نسرين تك"],
      ["Websites, applications, SEO, automation, AI, data, integrations and maintenance across France.", "Sitios web, aplicaciones, SEO, automatización, IA, datos, integraciones y mantenimiento en toda Francia.", "مواقع وتطبيقات وتحسين بحث وأتمتة وذكاء اصطناعي وبيانات وتكامل وصيانة في أنحاء فرنسا."]
    ],
    "portfolio.html": [
      ["Case studies | Nissrine Sghir", "Casos de estudio | Nissrine Sghir", "دراسات حالة | نسرين الصغير"],
      ["Full-stack, web, mobile, API, data and applied-AI case studies by Nissrine Sghir.", "Casos de desarrollo full stack, web, móvil, API, datos e IA aplicada de Nissrine Sghir.", "دراسات حالة في التطوير المتكامل والويب والجوال والبيانات والذكاء الاصطناعي التطبيقي." ]
    ],
    "expertise.html": [
      ["Software engineering, APIs and quality | Nissrine Tech", "Ingeniería de software, API y calidad | Nissrine Tech", "هندسة البرمجيات وواجهات البرمجة والجودة | نسرين تك"],
      ["Software architecture, APIs, security, quality, CI/CD and observability expertise.", "Experiencia en arquitectura de software, API, seguridad, calidad, CI/CD y observabilidad.", "خبرة في معمارية البرمجيات وواجهات البرمجة والأمن والجودة والتكامل المستمر والمراقبة."]
    ],
    "contact.html": [
      ["Contact | Nissrine Tech", "Contacto | Nissrine Tech", "التواصل | نسرين تك"],
      ["Contact Nissrine Tech about a web or AI project or a permanent role across France.", "Contacte con Nissrine Tech para un proyecto web o de IA o un puesto permanente en Francia.", "تواصلوا مع نسرين تك بشأن مشروع ويب أو ذكاء اصطناعي أو وظيفة دائمة في فرنسا."]
    ],
    "booking.html": [
      ["Book a meeting | Nissrine Tech", "Reservar una cita | Nissrine Tech", "حجز موعد | نسرين تك"],
      ["Book a 30-minute conversation about your digital project or a permanent role.", "Reserve una conversación de 30 minutos sobre su proyecto digital o una oportunidad laboral permanente.", "احجزوا محادثة مدتها 30 دقيقة حول مشروعكم الرقمي أو فرصة عمل دائمة."]
    ],
    "case-aurelia.html": [
      ["Aurelia Datalab AI | Case study", "Aurelia Datalab AI | Caso de estudio", "Aurelia Datalab AI | دراسة حالة"],
      ["Document management, workflows and applied AI: Aurelia Datalab AI case study.", "Gestión documental, flujos de trabajo e IA aplicada: caso Aurelia Datalab AI.", "إدارة الوثائق وسير العمل والذكاء الاصطناعي التطبيقي: دراسة حالة Aurelia Datalab AI."]
    ],
    "case-orange-france.html": [
      ["Orange Innovation France | Case study", "Orange Innovation France | Caso de estudio", "Orange Innovation France | دراسة حالة"],
      ["IoT/M2M APIs, AI support and Kibana observability at Orange Innovation France.", "API IoT/M2M, asistencia con IA y observabilidad Kibana en Orange Innovation France.", "واجهات إنترنت الأشياء والمساعدة الذكية ومراقبة Kibana لدى Orange Innovation France."]
    ],
    "case-orange-maroc.html": [
      ["Orange Maroc | Case study", "Orange Maroc | Caso de estudio", "Orange Maroc | دراسة حالة"],
      ["Web and mobile in-store shopping journey: Orange Maroc case study.", "Recorrido de compra en tienda mediante web y móvil: caso Orange Maroc.", "تجربة شراء داخل المتجر عبر الويب والجوال: دراسة حالة Orange Maroc."]
    ],
    "cgu.html": [
      ["Terms of use | Nissrine Sghir", "Condiciones de uso | Nissrine Sghir", "شروط الاستخدام | نسرين الصغير"],
      ["Terms governing the use of Nissrine Sghir's portfolio.", "Condiciones de uso del portafolio de Nissrine Sghir.", "الشروط التي تنظّم استخدام موقع نسرين الصغير."]
    ],
    "privacy.html": [
      ["Privacy policy | Nissrine Sghir", "Política de privacidad | Nissrine Sghir", "سياسة الخصوصية | نسرين الصغير"],
      ["How data is processed on Nissrine Sghir's portfolio.", "Cómo se tratan los datos en el portafolio de Nissrine Sghir.", "كيفية معالجة البيانات على موقع نسرين الصغير."]
    ],
    "404.html": [["Page not found | Nissrine Sghir", "Página no encontrada | Nissrine Sghir", "الصفحة غير موجودة | نسرين الصغير"], ["", "", ""]]
  };
  const originalTitle = document.title;
  const originalDescription = document.querySelector('meta[name="description"]')?.content;
  const originalTexts = new Map();
  const originalAttributes = new Map();
  let activeLanguage = "fr";
  const capture = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest("script, style, .language-picker") || originalTexts.has(node)) continue;
      originalTexts.set(node, node.textContent);
    }
    document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
      for (const name of ["placeholder", "aria-label", "title"]) {
        if (!element.hasAttribute(name)) continue;
        const key = `${name}:${element === picker ? "picker" : ""}`;
        let originals = originalAttributes.get(element);
        if (!originals) { originals = {}; originalAttributes.set(element, originals); }
        if (!(key in originals)) originals[key] = element.getAttribute(name);
      }
    });
  };
  const translateNew = () => {
    capture();
    const column = columns[activeLanguage];
    for (const [node, source] of originalTexts) {
      if (!node.isConnected) continue;
      const key = source.trim();
      const translated = lookup.get(key)?.[column];
      const value = translated ? source.replace(key, translated) : source;
      if (node.textContent !== value) node.textContent = value;
    }
    for (const [element, originals] of originalAttributes) {
      if (!element.isConnected || element === picker) continue;
      for (const name of ["placeholder", "aria-label", "title"]) {
        const source = originals[`${name}:`];
        if (!source) continue;
        const value = lookup.get(source)?.[column] || source;
        if (element.getAttribute(name) !== value) element.setAttribute(name, value);
      }
    }
  };
  const updateLinks = () => {
    document.querySelectorAll('a[href]').forEach((anchor) => {
      const href = anchor.getAttribute("href");
      if (!/^[\w-]+(?:\.(?:en|es|ar))?\.html(?:[?#]|$)/.test(href || "")) return;
      const url = new URL(href, location.href);
      url.searchParams.delete("lang");
      const base = href.split(/[?#]/)[0].replace(/\.(en|es|ar)\.html$/, ".html");
      const localized = activeLanguage === "fr" ? base : base.replace(/\.html$/, `.${activeLanguage}.html`);
      const next = `${localized}${url.search}${url.hash}`;
      if (href !== next) anchor.setAttribute("href", next);
    });
  };
  const render = (language) => {
    activeLanguage = Object.hasOwn(columns, language) ? language : "fr";
    document.documentElement.lang = activeLanguage;
    document.documentElement.dir = activeLanguage === "ar" ? "rtl" : "ltr";
    picker.querySelector("label").textContent = { fr: "Langue", en: "Language", es: "Idioma", ar: "اللغة" }[activeLanguage];
    picker.querySelector("select").setAttribute("aria-label", lookup.get("Langue du site")[columns[activeLanguage]]);
    picker.querySelector("select").value = activeLanguage;
    translateNew();
    updateLinks();
    document.title = activeLanguage === "fr" ? originalTitle : metaText[page]?.[0]?.[columns[activeLanguage] - 1] || originalTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = activeLanguage === "fr" ? originalDescription : metaText[page]?.[1]?.[columns[activeLanguage] - 1] || originalDescription;
    try { localStorage.setItem("nissrine_site_language", activeLanguage); }
    catch { /* La navigation conserve aussi la langue dans les liens. */ }
  };

  const observer = new MutationObserver(() => { translateNew(); updateLinks(); });
  observer.observe(document.body, { childList: true, subtree: true });
  picker.querySelector("select").addEventListener("change", (event) => {
    const language = event.target.value;
    const target = language === "fr" ? page : page.replace(/\.html$/, `.${language}.html`);
    location.assign(`${target}${location.hash}`);
  });
  const requested = new URL(location.href).searchParams.get("lang");
  if (Object.hasOwn(columns, requested) && requested !== pageLanguage) {
    const target = requested === "fr" ? page : page.replace(/\.html$/, `.${requested}.html`);
    location.replace(`${target}${location.hash}`);
    return;
  }
  render(pageLanguage);
})();
