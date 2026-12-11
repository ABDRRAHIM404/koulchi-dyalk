/* ════════════════════════════════════════════════════════════
   Kolchi Dyalk — Transport (module.js)
   Données, tarjamat (FR / EN / عربية / دارجة) et logique de la page.
   ⚠️ Tarifs, horaires (≈), numéros et coordonnées = indicatifs.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ───────────── Langues ───────────── */
  var LANGS = [
    { id: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
    { id: 'en', label: 'English', short: 'EN', dir: 'ltr' },
    { id: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
    { id: 'darija', label: 'الدارجة', short: 'د', dir: 'rtl' }
  ];

  var lang = 'fr';
  try {
    var saved = localStorage.getItem('kd-lang');
    if (LANGS.some(function (l) { return l.id === saved; })) lang = saved;
  } catch (e) { /* stockage indisponible */ }

  function cur() { return LANGS.filter(function (l) { return l.id === lang; })[0]; }
  function isAr() { return lang === 'ar' || lang === 'darija'; }

  /* ───────────── Tarjamat ───────────── */
  var T = {
    fr: {
      marquee1: "Kolchi Dyalk — tout à sa place : lignes, tarifs, stations, points de départ et horaires approximatifs du transport à Belfaa",
      marquee2: "Horaires approximatifs (à titre indicatif) — pas d'horaires officiels exacts",
      marquee3: "Sans inscription : toutes les informations sont ouvertes à tous",
      login: "Se connecter", logout: "Se déconnecter", more: "Plus", language: "Langue",
      navAccueil: "Accueil", navSouk: "Souk Local", navHirfa: "Hirfa", navOpp: "Opportunités", navTransport: "Transport", navSawtna: "Sawtna",
      navSectionSoon: "Cette section est en cours de réalisation par un autre membre de l'équipe.",
      moreTitle: "Kolchi Dyalk — Plus", version: "v1.0 — Module Transport",
      menuPages: "PAGES", menuAbout: "À propos", menuContact: "Contact", menuPublish: "Publier",
      menuAccount: "COMPTE ET RÉGLAGES", menuProfile: "Mon profil", menuSettings: "Paramètres",
      menuHelpSec: "AIDE", menuHelpItem: "Aide", menuPrivacy: "Confidentialité",
      helpContactMsg: "Aide : envoyez un message à transport@kolchidyalk.ma ou contactez la commune.",
      aboutMsg: "Kolchi Dyalk : plateforme citoyenne de la commune de Belfaa et environs. Version 1.0.",
      settingsMsg: "Les paramètres seront disponibles dans les prochaines versions.",
      breadcrumbTransport: "Transport", heroBadge: "Module Transport — Commune de Belfaa",
      heroTitle1: "Tout le ", heroTitleHighlight: "transport", heroTitle2: ",", heroTitle3: "au même endroit.",
      heroDesc: "Taxis et bus : lignes aller-retour (axe Belfaa ⇄ Inezgane complet), tarifs, points de départ et horaires approximatifs, emplacements précis des stations et contacts des transporteurs.",
      heroCtaLines: "Voir toutes les lignes et tarifs", heroCtaMap: "Carte & stations",
      statMeans: "moyens de transport", statLines: "lignes (A/R)", statStations: "stations précises", statProviders: "transporteurs",
      heroNotice: "Horaires approximatifs et indicatifs (pas d'horaires officiels exacts) — voir le tableau ci-dessous.",
      sectionMeansIndex: "01", sectionMeansEyebrow: "Moyens de transport", sectionMeansTitle: "Moyens de transport disponibles",
      meansLines: "lignes disponibles", meansFrom: "À partir de", meansSeeLines: "Voir les lignes",
      typeGrandTaxi: "Grand Taxi", typeBus: "Bus / Car",
      ticketTitle: "Lignes, destinations & tarifs", ticketSub: "Belfaa ⇄ Inezgane (aller-retour) • Agadir • Tiznit • Sidi Bibi", ticketOpen: "Ouvrir la liste",
      sectionSchedIndex: "02", netEyebrow: "Points d'arrêt & tarifs", netTitle: "Où prendre quel transport",
      netPlacesTitle: "Points d'arrêt & transports qui s'y arrêtent", netPlacesCol1: "Point d'arrêt", netPlacesCol2: "Transports qui s'y arrêtent",
      netMatrixTitle: "Tarif de chaque point à chaque point", netMatrixNote: "Prix par place en DH — indicatif. — = pas de ligne directe",
      netTaxi: "Taxi", netBus: "Bus", netNoLink: "—", netFoot: "* Tarifs indicatifs selon la distance. Vérifiez auprès du transporteur.",
      sectionMapIndex: "03", sectionMapEyebrow: "Carte & Stations", sectionMapTitle: "Emplacements des stations sur la carte",
      copyCoords: "Copier les coordonnées", copied: "Copié !", openMaps: "Google Maps",
      sectionProvIndex: "04", sectionProvEyebrow: "Transporteurs", sectionProvTitle: "Contacts des transporteurs",
      addProvider: "Vous êtes transporteur ? Ajoutez votre ligne — gratuit",
      providerDemoNote: "* Numéros de contact temporaires (démo) — à remplacer par les numéros officiels avant le lancement.",
      verified: "Vérifié", call: "Appeler", whatsapp: "WhatsApp",
      modalTitle: "Lignes, destinations & tarifs", modalSub: "lignes — tableau complet, imprimable",
      modalTableTitle: "Grille tarifaire & départs 2026", modalTableTitleAr: "— الجدول الشامل",
      modalTableSub: "En dirhams (MAD) — lignes, tarifs, points de départ, horaires approx., stations et transporteurs",
      printTable: "Imprimer le tableau", searchPlaceholder: "Où voulez-vous aller ?", searchLabel: "Rechercher une destination",
      clear: "Effacer", clearFilters: "Effacer les filtres", all: "Tous", dirAll: "Tous", dirOut: "Belfaa → Inezgane", dirBack: "Inezgane → Belfaa",
      filterByDir: "Filtrer par direction", filterByType: "Filtrer par type", resultsFound: "trouvé(s)",
      noResults: "Aucun résultat pour", noResultsHint: "Essayez en arabe ou en français — ex. Inezgane ou إنزكان",
      colVehicle: "Véhicule", colLine: "Ligne", colRoute: "Trajet", colStops: "Arrêts", colDistance: "Distance", colDuration: "Durée", colFare: "Tarif", colProvider: "Transporteur", colContact: "Contact + ★",
      stopsOnRoute: "Arrêts sur la ligne", departurePlaceLabel: "Point de départ :", firstDepLabel: "Premier départ :", lastDepLabel: "Dernier départ :", freqLabel: "Fréquence :", approxTimes: "(horaires approximatifs ≈)",
      favAdded: "Ligne ajoutée aux favoris", favRemoved: "Ligne retirée des favoris",
      fareFootnote: "* Bus 33X Express (via Sidi Bibi) : 8 DH • Bus 33 : 6 DH • Tarifs indicatifs susceptibles de changer.",
      modalNotice: "Les horaires de départ et de fin de service sont approximatifs et indicatifs (≈). Confirmez auprès du transporteur ou à la station.",
      footerLinks: "Liens utiles", footerFollow: "Suivez-nous", footerNewsletter: "Restez informé", footerNewsletterSub: "Recevez les actualités de votre région.",
      footerEmailPlaceholder: "Votre email", footerEmailThanks: "Merci ! Votre email a bien été reçu.", footerDemo: "Formulaire de démonstration — inscription non activée.",
      footerRights: "© 2026 Kolchi Dyalk. Tous droits réservés.", footerBackTop: "Retour en haut",
      linkAbout: "À propos", linkServices: "Nos services", linkContact: "Contact", linkLegal: "Mentions légales",
      socialSoon: "sera disponible bientôt.", teamPageSoon: "— cette page appartient à un autre membre de l'équipe.",
      newsletterInvalid: "Veuillez entrer un email valide — ex. nom@exemple.com", newsletterOk: "Email reçu — merci !",
      brandTagline: "Belfaa, notre fierté.\nNotre avenir ensemble.",
      loginSecure: "Sûr & rapide", loginTitle: "Se connecter", loginSub: "Entrez votre numéro — nous vous enverrons un code SMS.",
      phoneLabel: "Numéro de téléphone", phoneError: "Entrez un numéro marocain valide — ex. 06 12 34 56 78", sendCode: "Envoyer le code", sending: "Envoi du code…",
      loginTerms: "En vous inscrivant, vous acceptez les conditions d'utilisation et la politique de confidentialité de Kolchi Dyalk.",
      backToPhone: "Retour", codeTitle: "Entrez le code", codeSub: "Nous avons envoyé un code SMS au", codeDemo: "(démo : entrez n'importe quels 4 chiffres, ex. 1234)", codeError: "Entrez le code complet — 4 chiffres",
      verify: "Vérifier", verifying: "Vérification…", resendIn: "Renvoyer dans", resend: "Je n'ai pas reçu le code — renvoyer",
      lastStep: "Dernière étape", nameTitle: "Comment vous appelez-vous ?", nameSub: "Entrez votre nom (optionnel).", namePlaceholder: "Ex. Ahmed",
      finish: "Terminer l'inscription", welcome: "Bienvenue !", welcomeSub: "Inscription réussie — vous pouvez sauvegarder vos lignes favorites.",
      loginWelcome: "Bienvenue sur Kolchi Dyalk !", logoutOk: "Déconnexion réussie — à bientôt !",
      coordsCopied: "Coordonnées copiées — collez-les dans votre app de cartes", coordsFail: "Impossible de copier — essayez manuellement",
      close: "Fermer"
    },
    en: {
      marquee1: "Kolchi Dyalk — everything in its place: routes, fares, stations, departure points and approximate schedules for transport in Belfaa",
      marquee2: "Approximate schedules (indicative only) — no exact official timetables",
      marquee3: "No sign-up needed: all information is open to everyone",
      login: "Sign in", logout: "Sign out", more: "More", language: "Language",
      navAccueil: "Home", navSouk: "Local Souk", navHirfa: "Hirfa", navOpp: "Opportunities", navTransport: "Transport", navSawtna: "Sawtna",
      navSectionSoon: "This section is being developed by another team member.",
      moreTitle: "Kolchi Dyalk — More", version: "v1.0 — Transport Module",
      menuPages: "PAGES", menuAbout: "About", menuContact: "Contact", menuPublish: "Publish",
      menuAccount: "ACCOUNT & SETTINGS", menuProfile: "My profile", menuSettings: "Settings",
      menuHelpSec: "HELP", menuHelpItem: "Help", menuPrivacy: "Privacy",
      helpContactMsg: "Help: send a message to transport@kolchidyalk.ma or contact the commune.",
      aboutMsg: "Kolchi Dyalk: citizen platform for the commune of Belfaa and surroundings. Version 1.0.",
      settingsMsg: "Settings will be available in upcoming versions.",
      breadcrumbTransport: "Transport", heroBadge: "Transport Module — Commune of Belfaa",
      heroTitle1: "All ", heroTitleHighlight: "transport", heroTitle2: ",", heroTitle3: "in one place.",
      heroDesc: "Taxis and buses: round-trip routes (full Belfaa ⇄ Inezgane axis), fares, departure points and approximate schedules, precise station locations and carrier contacts.",
      heroCtaLines: "View all routes & fares", heroCtaMap: "Map & stations",
      statMeans: "transport means", statLines: "routes (round-trip)", statStations: "precise stations", statProviders: "carriers",
      heroNotice: "Approximate and indicative schedules (no exact official timetables) — see the table below.",
      sectionMeansIndex: "01", sectionMeansEyebrow: "Transport means", sectionMeansTitle: "Available transport means",
      meansLines: "routes available", meansFrom: "From", meansSeeLines: "View routes",
      typeGrandTaxi: "Grand Taxi", typeBus: "Bus / Coach",
      ticketTitle: "Routes, destinations & fares", ticketSub: "Belfaa ⇄ Inezgane (both ways) • Agadir • Tiznit • Sidi Bibi", ticketOpen: "Open list",
      sectionSchedIndex: "02", netEyebrow: "Stops & fares", netTitle: "Where to catch which transport",
      netPlacesTitle: "Stops & the transport that stops there", netPlacesCol1: "Stop", netPlacesCol2: "Transport stopping here",
      netMatrixTitle: "Fare from every stop to every stop", netMatrixNote: "Price per seat in MAD — indicative. — = no direct line",
      netTaxi: "Taxi", netBus: "Bus", netNoLink: "—", netFoot: "* Indicative fares based on distance. Check with the carrier.",
      sectionMapIndex: "03", sectionMapEyebrow: "Map & Stations", sectionMapTitle: "Station locations on the map",
      copyCoords: "Copy coordinates", copied: "Copied!", openMaps: "Google Maps",
      sectionProvIndex: "04", sectionProvEyebrow: "Carriers", sectionProvTitle: "Carrier contacts",
      addProvider: "Are you a carrier? Add your route — free",
      providerDemoNote: "* Temporary contact numbers (demo) — to be replaced with official numbers before launch.",
      verified: "Verified", call: "Call", whatsapp: "WhatsApp",
      modalTitle: "Routes, destinations & fares", modalSub: "routes — complete, printable table",
      modalTableTitle: "Fare & departures grid 2026", modalTableTitleAr: "— complete table",
      modalTableSub: "In Moroccan dirhams (MAD) — routes, fares, departure points, approx. times, stations and carriers",
      printTable: "Print table", searchPlaceholder: "Where do you want to go?", searchLabel: "Search a destination",
      clear: "Clear", clearFilters: "Clear filters", all: "All", dirAll: "All", dirOut: "Belfaa → Inezgane", dirBack: "Inezgane → Belfaa",
      filterByDir: "Filter by direction", filterByType: "Filter by vehicle type", resultsFound: "found",
      noResults: "No results for", noResultsHint: "Try in Arabic or French — e.g. Inezgane or إنزكان",
      colVehicle: "Vehicle", colLine: "Line", colRoute: "Route", colStops: "Stops", colDistance: "Distance", colDuration: "Duration", colFare: "Fare", colProvider: "Carrier", colContact: "Contact + ★",
      stopsOnRoute: "Stops on route", departurePlaceLabel: "Departure point:", firstDepLabel: "First departure:", lastDepLabel: "Last departure:", freqLabel: "Frequency:", approxTimes: "(approximate times ≈)",
      favAdded: "Route added to favorites", favRemoved: "Route removed from favorites",
      fareFootnote: "* Bus 33X Express (via Sidi Bibi): 8 DH • Bus 33: 6 DH • Indicative fares subject to change.",
      modalNotice: "Departure and end-of-service times are approximate (≈). Confirm with the carrier or at the station.",
      footerLinks: "Useful links", footerFollow: "Follow us", footerNewsletter: "Stay informed", footerNewsletterSub: "Receive news from your region.",
      footerEmailPlaceholder: "Your email", footerEmailThanks: "Thank you! Your email has been received.", footerDemo: "Demo form — subscription not active.",
      footerRights: "© 2026 Kolchi Dyalk. All rights reserved.", footerBackTop: "Back to top",
      linkAbout: "About", linkServices: "Our services", linkContact: "Contact", linkLegal: "Legal notice",
      socialSoon: "will be available soon.", teamPageSoon: "— this page belongs to another team member.",
      newsletterInvalid: "Please enter a valid email — e.g. name@example.com", newsletterOk: "Email received — thank you!",
      brandTagline: "Belfaa, our pride.\nOur future together.",
      loginSecure: "Safe & fast", loginTitle: "Sign in", loginSub: "Enter your phone number — we'll send you an SMS code.",
      phoneLabel: "Phone number", phoneError: "Enter a valid Moroccan number — e.g. 06 12 34 56 78", sendCode: "Send code", sending: "Sending code…",
      loginTerms: "By signing up, you agree to Kolchi Dyalk's terms of use and privacy policy.",
      backToPhone: "Back", codeTitle: "Enter the code", codeSub: "We sent an SMS code to", codeDemo: "(demo: enter any 4 digits, e.g. 1234)", codeError: "Enter the full code — 4 digits",
      verify: "Verify", verifying: "Verifying…", resendIn: "Resend in", resend: "Didn't receive the code — resend",
      lastStep: "Last step", nameTitle: "What's your name?", nameSub: "Enter your name (optional).", namePlaceholder: "e.g. Ahmed",
      finish: "Finish sign-up", welcome: "Welcome!", welcomeSub: "Sign-up successful — you can now save your favorite routes.",
      loginWelcome: "Welcome to Kolchi Dyalk!", logoutOk: "Signed out successfully — see you soon!",
      coordsCopied: "Coordinates copied — paste them in your maps app", coordsFail: "Couldn't copy — try manually",
      close: "Close"
    },
    ar: {
      marquee1: "كولشي ديالك — كل شيء في مكانه: الخطوط، الأثمنة، المحطات، أماكن الانطلاق والأوقات التقريبية للنقل في جماعة بلفاع",
      marquee2: "أوقات تقريبية (استرشادية) — لا توجد مواعيد رسمية دقيقة",
      marquee3: "بدون تسجيل: جميع المعلومات متاحة للجميع",
      login: "تسجيل الدخول", logout: "تسجيل الخروج", more: "المزيد", language: "اللغة",
      navAccueil: "الرئيسية", navSouk: "السوق المحلي", navHirfa: "حرفة", navOpp: "فرص", navTransport: "النقل", navSawtna: "صوتنا",
      navSectionSoon: "هذا القسم قيد الإنجاز من طرف عضو آخر في الفريق.",
      moreTitle: "كولشي ديالك — المزيد", version: "الإصدار 1.0 — وحدة النقل",
      menuPages: "الصفحات", menuAbout: "عن المنصة", menuContact: "اتصل بنا", menuPublish: "نشر",
      menuAccount: "الحساب والإعدادات", menuProfile: "ملفي الشخصي", menuSettings: "الإعدادات",
      menuHelpSec: "المساعدة", menuHelpItem: "المساعدة", menuPrivacy: "الخصوصية",
      helpContactMsg: "للمساعدة: أرسل رسالة إلى transport@kolchidyalk.ma أو تواصل مع الجماعة.",
      aboutMsg: "كولشي ديالك: منصة مواطنة لجماعة بلفاع ونواحيها. الإصدار 1.0.",
      settingsMsg: "ستتوفر الإعدادات في الإصدارات القادمة.",
      breadcrumbTransport: "النقل", heroBadge: "وحدة النقل — جماعة بلفاع",
      heroTitle1: "كل وسائل ", heroTitleHighlight: "النقل", heroTitle2: "،", heroTitle3: "في مكان واحد.",
      heroDesc: "سيارات الأجرة والحافلات: الخطوط في الاتجاهين (محور بلفاع ⇄ إنزكان كاملاً)، الأثمنة، أماكن الانطلاق والأوقات التقريبية، المواقع الدقيقة للمحطات ووسائل الاتصال بالناقلين.",
      heroCtaLines: "عرض جميع الخطوط والأثمنة", heroCtaMap: "الخريطة والمحطات",
      statMeans: "وسائل نقل", statLines: "خطوط (ذهاب وإياب)", statStations: "محطات دقيقة", statProviders: "ناقلون",
      heroNotice: "أوقات تقريبية واسترشادية (لا توجد مواعيد رسمية دقيقة) — راجع الجدول أدناه.",
      sectionMeansIndex: "01", sectionMeansEyebrow: "وسائل النقل", sectionMeansTitle: "وسائل النقل المتوفرة",
      meansLines: "خطوط متوفرة", meansFrom: "ابتداءً من", meansSeeLines: "عرض الخطوط",
      typeGrandTaxi: "تاكسي كبير", typeBus: "حافلة / كار",
      ticketTitle: "الخطوط والوجهات والأثمنة", ticketSub: "بلفاع ⇄ إنزكان (ذهاباً وإياباً) • أكادير • تزنيت • سيدي بيبي", ticketOpen: "فتح القائمة",
      sectionSchedIndex: "02", netEyebrow: "نقاط التوقف والأثمنة", netTitle: "أين تأخذ كل وسيلة نقل",
      netPlacesTitle: "نقاط التوقف والوسائل التي تتوقف بها", netPlacesCol1: "نقطة التوقف", netPlacesCol2: "الوسائل التي تتوقف هنا",
      netMatrixTitle: "الثمن من كل نقطة إلى كل نقطة", netMatrixNote: "الثمن للمقعد بالدرهم — استرشادي. — = لا يوجد خط مباشر",
      netTaxi: "طاكسي", netBus: "حافلة", netNoLink: "—", netFoot: "* أثمنة استرشادية حسب المسافة. تأكد من الناقل.",
      sectionMapIndex: "03", sectionMapEyebrow: "الخريطة والمحطات", sectionMapTitle: "مواقع المحطات على الخريطة",
      copyCoords: "نسخ الإحداثيات", copied: "تم النسخ!", openMaps: "خرائط Google",
      sectionProvIndex: "04", sectionProvEyebrow: "الناقلون", sectionProvTitle: "وسائل الاتصال بالناقلين",
      addProvider: "هل أنت ناقل؟ أضف خطك — مجاناً",
      providerDemoNote: "* أرقام الاتصال مؤقتة (للعرض) — سيتم استبدالها بالأرقام الرسمية قبل الإطلاق.",
      verified: "موثّق", call: "اتصال", whatsapp: "واتساب",
      modalTitle: "الخطوط والوجهات والأثمنة", modalSub: "خطوط — جدول شامل قابل للطباعة",
      modalTableTitle: "جدول الأثمنة والانطلاقات 2026", modalTableTitleAr: "— الجدول الشامل",
      modalTableSub: "بالدرهم المغربي — الخطوط، الأثمنة، أماكن الانطلاق، أوقات تقريبية، المحطات والناقلون",
      printTable: "طباعة الجدول", searchPlaceholder: "إلى أين تريد الذهاب؟", searchLabel: "البحث عن وجهة",
      clear: "مسح", clearFilters: "مسح الفلاتر", all: "الكل", dirAll: "الكل", dirOut: "بلفاع ← إنزكان", dirBack: "إنزكان ← بلفاع",
      filterByDir: "تصفية حسب الاتجاه", filterByType: "تصفية حسب وسيلة النقل", resultsFound: "نتيجة",
      noResults: "لا توجد نتائج لـ", noResultsHint: "جرّب الكتابة بالعربية أو الفرنسية — مثال: Inezgane أو إنزكان",
      colVehicle: "الوسيلة", colLine: "الخط", colRoute: "المسار", colStops: "المحطات", colDistance: "المسافة", colDuration: "المدة", colFare: "الثمن", colProvider: "الناقل", colContact: "تواصل + ★",
      stopsOnRoute: "محطات الخط", departurePlaceLabel: "مكان الانطلاق:", firstDepLabel: "أول انطلاق:", lastDepLabel: "آخر انطلاق:", freqLabel: "التردد:", approxTimes: "(أوقات تقريبية ≈)",
      favAdded: "تمت إضافة الخط إلى المفضلة", favRemoved: "تمت إزالة الخط من المفضلة",
      fareFootnote: "* الحافلة 33X السريع (عبر سيدي بيبي): 8 دراهم • الحافلة 33: 6 دراهم • الأثمنة استرشادية وقابلة للتغيير.",
      modalNotice: "أوقات بداية ونهاية الخدمة تقريبية واسترشادية (≈). تأكد من الناقل أو المحطة قبل السفر.",
      footerLinks: "روابط مفيدة", footerFollow: "تابعونا", footerNewsletter: "ابقَ على اطلاع", footerNewsletterSub: "تلقَّ أخبار منطقتك.",
      footerEmailPlaceholder: "بريدك الإلكتروني", footerEmailThanks: "شكراً! تم استلام بريدك الإلكتروني.", footerDemo: "نموذج تجريبي — الاشتراك غير مفعّل.",
      footerRights: "© 2026 كولشي ديالك. جميع الحقوق محفوظة.", footerBackTop: "العودة للأعلى",
      linkAbout: "من نحن", linkServices: "خدماتنا", linkContact: "اتصل بنا", linkLegal: "إشعار قانوني",
      socialSoon: "سيكون متاحاً قريباً.", teamPageSoon: "— هذه الصفحة خاصة بعضو آخر في الفريق.",
      newsletterInvalid: "يرجى إدخال بريد إلكتروني صحيح — مثال: name@example.com", newsletterOk: "تم استلام البريد — شكراً!",
      brandTagline: "بلفاع، فخرنا.\nمستقبلنا معاً.",
      loginSecure: "آمن وسريع", loginTitle: "تسجيل الدخول", loginSub: "أدخل رقم هاتفك — سنرسل لك رمزاً عبر رسالة قصيرة.",
      phoneLabel: "رقم الهاتف", phoneError: "أدخل رقماً مغربياً صحيحاً — مثال: 06 12 34 56 78", sendCode: "إرسال الرمز", sending: "جارٍ إرسال الرمز…",
      loginTerms: "بتسجيلك، أنت توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بكولشي ديالك.",
      backToPhone: "رجوع", codeTitle: "أدخل الرمز", codeSub: "أرسلنا رمزاً عبر رسالة قصيرة إلى", codeDemo: "(للتجربة: أدخل أي 4 أرقام، مثال: 1234)", codeError: "أدخل الرمز كاملاً — 4 أرقام",
      verify: "تحقق", verifying: "جارٍ التحقق…", resendIn: "إعادة الإرسال بعد", resend: "لم يصلني الرمز — إعادة الإرسال",
      lastStep: "الخطوة الأخيرة", nameTitle: "ما اسمك؟", nameSub: "أدخل اسمك (اختياري).", namePlaceholder: "مثال: أحمد",
      finish: "إتمام التسجيل", welcome: "مرحباً بك!", welcomeSub: "تم التسجيل بنجاح — يمكنك الآن حفظ خطوطك المفضلة.",
      loginWelcome: "مرحباً بك في كولشي ديالك!", logoutOk: "تم تسجيل الخروج بنجاح — نراك قريباً!",
      coordsCopied: "تم نسخ الإحداثيات — الصقها في تطبيق الخرائط", coordsFail: "تعذر النسخ — جرّب يدوياً",
      close: "إغلاق"
    },
    darija: {
      marquee1: "كولشي ديالك — كلشي فبلاصتو: الخطوط، الأثمنة، المحطات، بلايص الانطلاق وأوقات تقريبية ديال النقل فبلفاع",
      marquee2: "الأوقات تقريبية (استرشادية) — ماشي مواعيد رسمية بالضبط",
      marquee3: "بلا تسجيل: كلشي المعلومات مفتوحة للجميع",
      login: "دخل لحسابك", logout: "خرج من الحساب", more: "المزيد", language: "اللغة",
      navAccueil: "الرئيسية", navSouk: "السوق المحلي", navHirfa: "حرفة", navOpp: "فرص", navTransport: "النقل", navSawtna: "صوتنا",
      navSectionSoon: "هاد القسم كيتخدم عليه واحد آخر من الفريق.",
      moreTitle: "كولشي ديالك — المزيد", version: "v1.0 — وحدة النقل",
      menuPages: "الصفحات", menuAbout: "علينا", menuContact: "تواصل معانا", menuPublish: "انشر",
      menuAccount: "الحساب والإعدادات", menuProfile: "البروفيل ديالي", menuSettings: "الإعدادات",
      menuHelpSec: "المساعدة", menuHelpItem: "المساعدة", menuPrivacy: "الخصوصية",
      helpContactMsg: "المساعدة: صيفط ميساج لـ transport@kolchidyalk.ma ولا تاصل بالجماعة.",
      aboutMsg: "كولشي ديالك: منصة ديال ساكنة جماعة بلفاع والحومة. الإصدار 1.0.",
      settingsMsg: "الإعدادات غادي تكون من بعد.",
      breadcrumbTransport: "النقل", heroBadge: "وحدة النقل — جماعة بلفاع",
      heroTitle1: "كلشي ديال ", heroTitleHighlight: "النقل", heroTitle2: "،", heroTitle3: "فبلايصتو.",
      heroDesc: "طاكسي وكار: الخطوط ذهاب وإياب (محور بلفاع ⇄ إنزكان كامل)، الأثمنة، بلايص الانطلاق وأوقات تقريبية، البلايص ديال المحطات بالضبط وكونتاكت الناقلين.",
      heroCtaLines: "شوف الخطوط والأثمنة كاملين", heroCtaMap: "الخريطة والمحطات",
      statMeans: "وسائل نقل", statLines: "خطوط (ذهاب وإياب)", statStations: "محطات بالضبط", statProviders: "نواقلين",
      heroNotice: "الأوقات تقريبية واسترشادية (ماشي مواعيد رسمية بالضبط) — شوف الجدول التحت.",
      sectionMeansIndex: "01", sectionMeansEyebrow: "وسائل النقل", sectionMeansTitle: "وسائل النقل المتوفرة",
      meansLines: "خطوط كاينين", meansFrom: "ابتداءً من", meansSeeLines: "شوف الخطوط",
      typeGrandTaxi: "طاكسي كبير", typeBus: "كار / حافلة",
      ticketTitle: "الخطوط والوجهات والأثمنة", ticketSub: "بلفاع ⇄ إنزكان (ذهاب وإياب) • أكادير • تزنيت • سيدي بيبي", ticketOpen: "حل اللائحة",
      sectionSchedIndex: "02", netEyebrow: "بلايص الوقوف والأثمنة", netTitle: "فين تاخد كل وسيلة",
      netPlacesTitle: "بلايص الوقوف والوسائل اللي كيوقفو هنا", netPlacesCol1: "البلاصة", netPlacesCol2: "الوسائل اللي كيوقفو هنا",
      netMatrixTitle: "الثمن من كل بلاصة لكل بلاصة", netMatrixNote: "الثمن للمقعد بالدرهم — استرشادي. — = ماكاين خط مباشر",
      netTaxi: "طاكسي", netBus: "طوبيس", netNoLink: "—", netFoot: "* الأثمنة استرشادية حسب المسافة. تأكد مع الناقل.",
      sectionMapIndex: "03", sectionMapEyebrow: "الخريطة والمحطات", sectionMapTitle: "بلايص المحطات فالخريطة",
      copyCoords: "نسخ الإحداثيات", copied: "تنسخات!", openMaps: "خرائط Google",
      sectionProvIndex: "04", sectionProvEyebrow: "الناقلين", sectionProvTitle: "كونتاكت ديال الناقلين",
      addProvider: "راك ناقل؟ زيد خطك — فابور",
      providerDemoNote: "* أرقام الكونتاكت مؤقتة (للعرض) — غادي تعوّض بالأرقام الرسمية قبل الإطلاق.",
      verified: "موثّق", call: "عيّط", whatsapp: "واتساب",
      modalTitle: "الخطوط والوجهات والأثمنة", modalSub: "خطوط — جدول شامل قابل للطباعة",
      modalTableTitle: "جدول الأثمنة والانطلاقات 2026", modalTableTitleAr: "— الجدول الشامل",
      modalTableSub: "بالدرهم — الخطوط، الأثمنة، بلايص الانطلاق، أوقات تقريبية، المحطات والناقلين",
      printTable: "طبع الجدول", searchPlaceholder: "فين بغيتي تمشي؟", searchLabel: "قلب على وجهة",
      clear: "مسح", clearFilters: "مسح الفلاتر", all: "الكل", dirAll: "الكل", dirOut: "بلفاع ← إنزكان", dirBack: "إنزكان ← بلفاع",
      filterByDir: "فرز حسب الاتجاه", filterByType: "فرز حسب الوسيلة", resultsFound: "لقينا",
      noResults: "ما كاين حتى نتيجة لـ", noResultsHint: "جرب بالعربية ولا بالفرانساوي — مثال: Inezgane ولا إنزكان",
      colVehicle: "الوسيلة", colLine: "الخط", colRoute: "المسار", colStops: "المحطات", colDistance: "المسافة", colDuration: "المدة", colFare: "الثمن", colProvider: "الناقل", colContact: "تواصل + ★",
      stopsOnRoute: "المحطات فالخط", departurePlaceLabel: "بلاصة الانطلاق:", firstDepLabel: "أول انطلاق:", lastDepLabel: "آخر انطلاق:", freqLabel: "التردد:", approxTimes: "(أوقات تقريبية ≈)",
      favAdded: "تزاد الخط للمفضلة", favRemoved: "تحيّد الخط من المفضلة",
      fareFootnote: "* الكار 33X إكسبريس (سيدي بيبي مباشرة بلا الغردانة): 8 DH • الكار 33: 6 DH • الأثمنة استرشادية وقد تتبدل.",
      modalNotice: "أوقات البداية والنهاية ديال الخدمة تقريبية واسترشادية (≈) — ماشي مواعيد رسمية بالضبط. تأكد من الناقل ولا المحطة قبل ما تمشي.",
      footerLinks: "روابط مهمة", footerFollow: "تابعنا", footerNewsletter: "بقا على جديد", footerNewsletterSub: "توصل بأخبار المنطقة ديالك.",
      footerEmailPlaceholder: "الإيميل ديالك", footerEmailThanks: "مرسي! وصلنا الإيميل ديالك.", footerDemo: "فورم تجريبي — الاشتراك ماشي مفعّل.",
      footerRights: "© 2026 كولشي ديالك. جميع الحقوق محفوظة.", footerBackTop: "رجع للفوق",
      linkAbout: "علينا", linkServices: "الخدمات ديالنا", linkContact: "تواصل معانا", linkLegal: "إشعار قانوني",
      socialSoon: "غادي يكون قريب.", teamPageSoon: "— هاد الصفحة ديال واحد آخر من الفريق.",
      newsletterInvalid: "دخل إيميل صحيح عافاك — مثال: name@example.com", newsletterOk: "وصلنا الإيميل — مرسي!",
      brandTagline: "بلفاع، فخرنا.\nمستقبلنا بجوج.",
      loginSecure: "آمن وسريع", loginTitle: "دخل لحسابك", loginSub: "دخل النمرة ديال التيليفون — غادي نصيفطو ليك كود بـ SMS.",
      phoneLabel: "نمرة التيليفون", phoneError: "دخل نمرة مغربية صحيحة — مثال: 06 12 34 56 78", sendCode: "صيفط الكود", sending: "كنصيفطو الكود…",
      loginTerms: "ملي تسجل، راك موافق على شروط الاستعمال وسياسة الخصوصية ديال كولشي ديالك.",
      backToPhone: "رجوع", codeTitle: "دخل الكود", codeSub: "صيفطنا كود بـ SMS لـ", codeDemo: "(للتجربة: دخل أي 4 أرقام، مثال: 1234)", codeError: "دخل الكود كامل — 4 أرقام",
      verify: "أكد", verifying: "كنأكدو…", resendIn: "عاود صيفط من بعد", resend: "ما وصلنيش الكود — عاود صيفط",
      lastStep: "الخطوة اللخرة", nameTitle: "شنو سميتك؟", nameSub: "دخل سميتك (اختياري) باش نخصو التجربة ديالك.", namePlaceholder: "مثال: أحمد",
      finish: "كمّل التسجيل", welcome: "مرحبا بيك!", welcomeSub: "تسجلتي بنجاح — دابا تقدر تحفظ الخطوط المفضلة ديالك.",
      loginWelcome: "مرحبا بيك فكولشي ديالك!", logoutOk: "خرجتي من الحساب — نشوفوك على خير!",
      coordsCopied: "تنسخات الإحداثيات — لصقهم فتطبيق الخرائط", coordsFail: "ما قدرناش ننسخو — جرب بيديك",
      close: "سد"
    }
  };

  function t(key) {
    var d = T[lang] || {};
    if (d[key] !== undefined) return d[key];
    if (T.fr[key] !== undefined) return T.fr[key];
    return key;
  }

  /* ───────────── Données ───────────── */
  var BG_BELFAA = '../assets/images/mission-belfaa.jpg';
  function px(id) {
    return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=480&h=340';
  }
  var DEST_IMG = {
    'Sidi Bibi': px('35513343'), 'Inezgane': px('10282949'), 'Agadir': px('35166170'), 'Tiznit': px('36971656'),
    'Biougra': px('30419070'), 'Ait Melloul': px('30227667'), 'Oulad Teima': px('18379757'), 'Belfaa': BG_BELFAA
  };
  function destImg(name) { return DEST_IMG[name] || px('10282949'); }

  var MEANS = [
    { id: 'grand-taxi', name: 'typeGrandTaxi', img: '../assets/images/mission-belfaa.jpg', lines: 8, from: 8 },
    { id: 'bus', name: 'typeBus', img: '../assets/images/mission-belfaa.jpg', lines: 6, from: 4 }
  ];

  var PROVIDERS = [
    { id: 'coop-taxis', name: 'Coopérative Taxis Belfaa', kind: 'grand-taxi', area: 'Belfaa — Gare Routière', phone: '+212661234567', display: '06 61 23 45 67', wa: '212661234567', rating: 4.8, reviews: 212, verified: true },
    { id: 'autocar-souss', name: 'Autocar Souss Voyages', kind: 'bus', area: 'Agadir — Gare Routière Al Massira', phone: '+212672448910', display: '06 72 44 89 10', wa: '212672448910', rating: 4.6, reviews: 187, verified: true },
    { id: 'tiznit-express', name: 'Transport Tiznit Express', kind: 'grand-taxi', area: 'Belfaa ↔ Tiznit', phone: '+212683904112', display: '06 83 90 41 12', wa: '212683904112', rating: 4.4, reviews: 76, verified: false }
  ];
  function providerById(id) {
    for (var i = 0; i < PROVIDERS.length; i++) if (PROVIDERS[i].id === id) return PROVIDERS[i];
    return null;
  }

  var STATIONS = [
    { id: 's1', name: 'Gare Routière Belfaa — Départ', detail: 'Route Principale, devant la Mosquée Centrale', lat: 30.0582, lng: -9.5618, served: ['grand-taxi', 'bus'] },
    { id: 's2', name: 'Arrêt Central Sidi Bibi', detail: 'Boulevard principal, en face de la pharmacie', lat: 30.2378, lng: -9.5288, served: ['grand-taxi', 'bus'] },
    { id: 's3', name: 'Gare Routière Inezgane', detail: 'Quartier Charaf, côté guichet CTM', lat: 30.3675, lng: -9.5372, served: ['grand-taxi', 'bus'] },
    { id: 's4', name: 'Arrêt Ait Melloul', detail: 'Avenue Hassan II, arrêt grand taxi', lat: 30.3379, lng: -9.5007, served: ['grand-taxi', 'bus'] },
    { id: 's5', name: 'Gare Routière Agadir', detail: 'Cité Al Massira, entrée principale', lat: 30.4278, lng: -9.5981, served: ['grand-taxi', 'bus'] },
    { id: 's6', name: 'Station Grand Taxi Biougra', detail: 'Marché hebdomadaire, porte est', lat: 30.264, lng: -9.357, served: ['grand-taxi'] },
    { id: 's7', name: 'Gare Routière Tiznit', detail: 'Entrée nord de la ville, côté avenue', lat: 29.6974, lng: -9.7322, served: ['grand-taxi'] }
  ];

  /* Lignes / trajets (les mêmes données que la version React) */
  var ROUTES = [
    { id: 'a1', type: 'grand-taxi', to: 'Inezgane', toAr: 'إنزكان', km: 38, dur: '≈ 50 min', fare: 15, stops: ['Belfaa — Gare Routière', 'Sidi Bibi — Arrêt Central', 'El Guerdane', 'Inezgane — Gare Routière'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 20:00', freq: 'كل 10–20 د (ملي كتعمر)' },
    { id: 'a2', type: 'grand-taxi', from: 'Inezgane', fromAr: 'إنزكان', to: 'Belfaa', toAr: 'بلفاع', km: 38, dur: '≈ 50 min', fare: 15, stops: ['Inezgane — Gare Routière', 'El Guerdane', 'Sidi Bibi — Arrêt Central', 'Belfaa — Gare Routière'], prov: 'coop-taxis', dp: 'Inezgane — Gare Routière', dpAr: 'إنزكان — المحطة الطرقية', first: '≈ 06:00', last: '≈ 20:30', freq: 'كل 10–20 د (ملي كتعمر)' },
    { id: 'a3', type: 'bus', code: '33', to: 'Inezgane', toAr: 'إنزكان', km: 38, dur: '≈ 1h', fare: 6, stops: ['Belfaa — Gare Routière', 'Douar Lahna', 'Sidi Bibi — Arrêt Central', 'El Guerdane', 'Inezgane — Gare Routière'], prov: 'autocar-souss', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:30', last: '≈ 19:30', freq: 'كل 30–45 د (تقريبي)' },
    { id: 'a4', type: 'bus', code: '33', from: 'Inezgane', fromAr: 'إنزكان', to: 'Belfaa', toAr: 'بلفاع', km: 38, dur: '≈ 1h', fare: 6, stops: ['Inezgane — Gare Routière', 'El Guerdane', 'Sidi Bibi — Arrêt Central', 'Douar Lahna', 'Belfaa — Gare Routière'], prov: 'autocar-souss', dp: 'Inezgane — Gare Routière', dpAr: 'إنزكان — المحطة الطرقية', first: '≈ 06:30', last: '≈ 19:30', freq: 'كل 30–45 د (تقريبي)' },
    { id: 'b3', type: 'bus', code: '33X', to: 'Inezgane', toAr: 'إنزكان', km: 38, dur: '≈ 40 min', fare: 8, stops: ['Belfaa — Gare Routière', 'Sidi Bibi — Arrêt Central', 'Inezgane — Gare Routière'], prov: 'autocar-souss', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 07:00', last: '≈ 19:00', freq: 'كل 45–60 د (تقريبي)' },
    { id: 'b4', type: 'bus', code: '33X', from: 'Inezgane', fromAr: 'إنزكان', to: 'Belfaa', toAr: 'بلفاع', km: 38, dur: '≈ 40 min', fare: 8, stops: ['Inezgane — Gare Routière', 'Sidi Bibi — Arrêt Central', 'Belfaa — Gare Routière'], prov: 'autocar-souss', dp: 'Inezgane — Gare Routière', dpAr: 'إنزكان — المحطة الطرقية', first: '≈ 07:00', last: '≈ 19:00', freq: 'كل 45–60 د (تقريبي)' },
    { id: 'r1', type: 'grand-taxi', to: 'Sidi Bibi', toAr: 'سيدي بيبي', km: 12, dur: '≈ 25 min', fare: 8, stops: ['Belfaa — Gare Routière', 'Douar Lahna', 'Sidi Bibi — Arrêt Central'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 20:30', freq: 'كل 10–15 د (ملي كتعمر)' },
    { id: 'r3', type: 'grand-taxi', to: 'Agadir', toAr: 'أكادير', km: 45, dur: '≈ 1h10', fare: 20, stops: ['Belfaa — Gare Routière', 'Sidi Bibi', 'Inezgane', 'Ait Melloul', 'Agadir — Gare Routière'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 19:30', freq: 'كل 15–25 د (ملي كتعمر)' },
    { id: 'r4', type: 'grand-taxi', to: 'Biougra', toAr: 'بيوكرى', km: 26, dur: '≈ 40 min', fare: 15, stops: ['Belfaa — Gare Routière', 'Douar Tabia', 'Biougra — Station'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 20:00', freq: 'كل 15–25 د (ملي كتعمر)' },
    { id: 'r5', type: 'grand-taxi', to: 'Ait Melloul', toAr: 'أيت ملول', km: 41, dur: '≈ 1h', fare: 20, stops: ['Belfaa — Gare Routière', 'Sidi Bibi', 'Inezgane', 'Ait Melloul — Arrêt Central'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 19:30', freq: 'كل 15–25 د (ملي كتعمر)' },
    { id: 'r6', type: 'grand-taxi', to: 'Oulad Teima', toAr: 'أولاد تايمة', km: 34, dur: '≈ 55 min', fare: 20, stops: ['Belfaa — Gare Routière', 'Aït Amira', 'Oulad Teima — Arrêt'], prov: 'coop-taxis', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:30', last: '≈ 19:00', freq: 'كل 20–30 د (ملي كتعمر)' },
    { id: 'r7', type: 'grand-taxi', to: 'Tiznit', toAr: 'تزنيت', km: 82, dur: '≈ 1h45', fare: 50, stops: ['Belfaa — Gare Routière', 'Sidi Bibi', 'Biougra', 'Tiznit — Gare Routière'], prov: 'tiznit-express', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:00', last: '≈ 18:00', freq: 'كل 30–60 د (ملي كتعمر)' },
    { id: 'r9', type: 'bus', code: '118', to: 'Sidi Bibi', toAr: 'سيدي بيبي', km: 12, dur: '≈ 35 min', fare: 4, stops: ['Belfaa — Gare Routière', 'Douar Lahna', 'Sidi Bibi — Arrêt Central'], prov: 'autocar-souss', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:30', last: '≈ 19:00', freq: 'كل 30–40 د (تقريبي)' },
    { id: 'r11', type: 'bus', code: '33', to: 'Agadir', toAr: 'أكادير', km: 45, dur: '≈ 1h30', fare: 12, stops: ['Belfaa — Gare Routière', 'Sidi Bibi', 'Inezgane', 'Ait Melloul', 'Agadir — Gare Routière'], prov: 'autocar-souss', dp: 'Belfaa — Gare Routière', dpAr: 'بلفاع — المحطة الطرقية', first: '≈ 06:30', last: '≈ 19:30', freq: 'كل 30–45 د (تقريبي)' }
  ];

  /* Réseau : points d'arrêt + lignes + tarifs entre points */
  var NET_PLACES = [
    { id: 'belfaa', name: 'Belfaa', nameAr: 'بلفاع', km: 0 },
    { id: 'inchaden', name: 'Inchaden', nameAr: 'إنشادن', km: 8 },
    { id: 'tin-mansour', name: 'Tin Mansour', nameAr: 'تين منصور', km: 10 },
    { id: 'ait-amira', name: 'Aït Amira', nameAr: 'أيت عميرة', km: 14 },
    { id: 'sidi-bibi', name: 'Sidi Bibi', nameAr: 'سيدي بيبي', km: 21 },
    { id: 'lqliaa', name: 'Lqliâa', nameAr: 'القليعة', km: 29 },
    { id: 'ait-melloul', name: 'Aït Melloul', nameAr: 'أيت ملول', km: 35 },
    { id: 'inezgane', name: 'Inezgane', nameAr: 'إنزكان', km: 38 },
    { id: 'agadir', name: 'Agadir', nameAr: 'أكادير', km: 45 }
  ];
  var NET_LINES = [
    { id: 'taxi-inez', mode: 'taxi', stops: ['belfaa', 'ait-amira', 'sidi-bibi', 'lqliaa', 'ait-melloul', 'inezgane'], fare: 15 },
    { id: 'taxi-agadir', mode: 'taxi', stops: ['belfaa', 'sidi-bibi', 'inezgane', 'ait-melloul', 'agadir'], fare: 20 },
    { id: 'taxi-inchaden', mode: 'taxi', stops: ['belfaa', 'inchaden'], fare: 5 },
    { id: 'taxi-tin', mode: 'taxi', stops: ['belfaa', 'tin-mansour'], fare: 5 },
    { id: 'bus-42', mode: 'bus', number: '42', stops: ['inezgane', 'ait-melloul', 'lqliaa', 'sidi-bibi', 'ait-amira', 'belfaa'], fare: 8 },
    { id: 'bus-33', mode: 'bus', number: '33', stops: ['belfaa', 'sidi-bibi', 'inezgane'], fare: 6 },
    { id: 'bus-33x', mode: 'bus', number: '33X', stops: ['belfaa', 'sidi-bibi', 'inezgane'], fare: 8 },
    { id: 'bus-98', mode: 'bus', number: '98', stops: ['agadir', 'ait-melloul', 'inezgane'], fare: 12 },
    { id: 'minibus-inchaden', mode: 'bus', stops: ['belfaa', 'inchaden'], fare: 4 },
    { id: 'minibus-tin', mode: 'bus', stops: ['belfaa', 'tin-mansour'], fare: 4 }
  ];
  var PLACE = {};
  NET_PLACES.forEach(function (p) { PLACE[p.id] = p; });
  var MIN_FARE = { taxi: 5, bus: 4 };

  function lineLength(line) {
    var min = Infinity, max = -Infinity;
    line.stops.forEach(function (id) { min = Math.min(min, PLACE[id].km); max = Math.max(max, PLACE[id].km); });
    return max - min || 1;
  }
  function segmentPrice(line, a, b) {
    if (a === b || line.stops.indexOf(a) < 0 || line.stops.indexOf(b) < 0) return null;
    var seg = Math.abs(PLACE[a].km - PLACE[b].km);
    return Math.max(MIN_FARE[line.mode], Math.floor(line.fare * seg / lineLength(line)));
  }
  function bestPrice(mode, a, b) {
    var best = null;
    NET_LINES.forEach(function (line) {
      if (line.mode !== mode) return;
      var p = segmentPrice(line, a, b);
      if (p !== null && (best === null || p < best)) best = p;
    });
    return best;
  }
  function linesAt(placeId) {
    var seen = {}, out = [];
    NET_LINES.forEach(function (line) {
      if (line.stops.indexOf(placeId) < 0) return;
      var key = line.mode + '-' + (line.number || 'none');
      if (!seen[key]) { seen[key] = true; out.push({ mode: line.mode, number: line.number }); }
    });
    return out.sort(function (x, y) {
      if (x.mode !== y.mode) return x.mode === 'taxi' ? -1 : 1;
      var nx = parseInt(x.number || '0', 10), ny = parseInt(y.number || '0', 10);
      if (nx !== ny) return nx - ny;
      return (x.number || '').localeCompare(y.number || '');
    });
  }

  /* ───────────── Outils ───────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function nameOf(p) { return isAr() ? p.nameAr : p.name; }
  function otherOf(p) { return isAr() ? p.name : p.nameAr; }
  function typeLabel(type) { return t(type === 'grand-taxi' ? 'typeGrandTaxi' : 'typeBus'); }

  function loadJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }

  /* ───────────── État ───────────── */
  var state = {
    user: loadJSON('kd-user', null),
    fav: loadJSON('kd-fav-routes', []),
    station: 's1',
    copied: false,
    lines: { filter: 'all', dir: 'all', q: '', open: null },
    login: { step: 'phone', phone: '', name: '', code: ['', '', '', ''], wait: 0, loading: false, err: '', timer: null },
    toastTimer: null
  };

  /* ───────────── Rendu : textes statiques ───────────── */
  function applyI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    var s = $('#lineSearch'); if (s) s.setAttribute('aria-label', t('searchLabel'));
  }

  function renderMarquee() {
    if (!$('#marquee')) return; // bandeau retiré
    var items = [t('marquee1'), t('marquee2'), t('marquee3')];
    var one = items.map(function (x) { return '<span>' + esc(x) + '</span><span class="dia">◆</span>'; }).join('');
    $('#marquee').innerHTML = one + one;
  }

  // Header partagé : marquer « Transport » comme page active quand il est chargé
  function markSharedNavActive() {
    var links = document.querySelectorAll('#site-header .nav-link');
    links.forEach(function (a) {
      if ((a.getAttribute('href') || '').indexOf('transport.html') !== -1) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
    return links.length > 0;
  }
  if (!markSharedNavActive()) {
    var navObserver = new MutationObserver(function () {
      if (markSharedNavActive()) navObserver.disconnect();
    });
    navObserver.observe(document.body, { childList: true, subtree: true });
  }

  function renderNav() {
    if (!$('#mainNav')) return; // header partagé : pas de nav locale
    var items = [
      { id: 'accueil', key: 'navAccueil' }, { id: 'souk', key: 'navSouk' }, { id: 'hirfa', key: 'navHirfa' },
      { id: 'opportunites', key: 'navOpp' }, { id: 'transport', key: 'navTransport' }, { id: 'sawtna', key: 'navSawtna' }
    ];
    $('#mainNav').innerHTML = '<ul>' + items.map(function (it) {
      return '<li><button type="button" data-nav="' + it.id + '"' + (it.id === 'transport' ? ' class="active" aria-current="page"' : '') + '>' + esc(t(it.key)) + '</button></li>';
    }).join('') + '</ul>';
  }

  function renderLangUI() {
    if (!$('#langShort')) return; // header partagé : pas de sélecteur de langue local
    $('#langShort').textContent = cur().short;
    $('#langMenu').innerHTML = LANGS.map(function (l) {
      var on = l.id === lang;
      return '<button type="button" class="opt' + (on ? ' on' : '') + '" data-lang="' + l.id + '" role="menuitemradio" aria-checked="' + on + '"><span>' + esc(l.label) + '</span>' + (on ? '<span class="tick">✓</span>' : '') + '</button>';
    }).join('');
    $('#footLangs').innerHTML = LANGS.map(function (l, i) {
      return (i ? '<span class="sep">|</span>' : '') + '<button type="button" data-lang="' + l.id + '" class="' + (l.id === lang ? 'on' : '') + '">' + esc(l.label) + '</button>';
    }).join('');
  }

  function renderMoreMenu() {
    if (!$('#moreMenu')) return; // header partagé : menu Plus du composant
    var langs = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l.id + '" class="' + (l.id === lang ? 'on' : '') + '"><span class="dot"></span><span>' + esc(l.label) + '</span></button>';
    }).join('');
    var account = state.user
      ? '<button type="button" class="more-item" data-more="profile">' + esc(t('menuProfile')) + '</button>'
      : '<button type="button" class="more-item" data-more="login">' + esc(t('login')) + '</button>';
    $('#moreMenu').innerHTML =
      '<div class="more-head"><img src="../assets/logo/logo.png" alt="" /><div><div class="name">Kolchi <b>Dyalk</b></div><div class="ar" dir="rtl">كولشي ديالك</div></div></div>' +
      '<div class="more-label">' + esc(t('menuPages')) + '</div>' +
      '<button type="button" class="more-item" data-more="about">' + esc(t('menuAbout')) + '</button>' +
      '<button type="button" class="more-item" data-more="contact">' + esc(t('menuContact')) + '</button>' +
      '<button type="button" class="more-item" data-more="publish">' + esc(t('menuPublish')) + '</button>' +
      '<div class="more-label">' + esc(t('menuAccount')) + '</div>' +
      '<div class="more-langs">' + langs + '</div>' +
      account +
      '<button type="button" class="more-item" data-more="settings">' + esc(t('menuSettings')) + '</button>' +
      '<div class="more-label">' + esc(t('menuHelpSec')) + '</div>' +
      '<button type="button" class="more-item" data-more="help">' + esc(t('menuHelpItem')) + '</button>' +
      '<button type="button" class="more-item" data-more="privacy">' + esc(t('menuPrivacy')) + '</button>' +
      '<div class="more-ver">' + esc(t('version')) + '</div>';
  }

  function renderLoginBtn() {
    if (!$('#loginLabel')) return; // header partagé : bouton Se connecter du composant
    var label = $('#loginLabel');
    label.textContent = state.user ? state.user.name : t('login');
  }

  function renderStats() {
    $('#statMeans').textContent = MEANS.length;
    $('#statLines').textContent = ROUTES.length;
    $('#statStations').textContent = STATIONS.length;
    $('#statProviders').textContent = PROVIDERS.length;
  }

  /* ───────────── Rendu : moyens de transport ───────────── */
  function renderMeans() {
    $('#meansGrid').innerHTML = MEANS.map(function (m) {
      return '<button type="button" class="mean-card" data-open-lines="' + m.id + '">' +
        '<span class="mean-img"><img src="' + m.img + '" alt="' + esc(t(m.name)) + '" loading="lazy" /></span>' +
        '<span class="mean-body">' +
          '<span class="mean-name">' + esc(t(m.name)) + '</span>' +
          '<span class="mean-meta">' + m.lines + ' ' + esc(t('meansLines')) + '</span>' +
          '<span class="mean-from">' + esc(t('meansFrom')) + ' ' + m.from + ' DH</span>' +
          '<span class="mean-cta">' + esc(t('meansSeeLines')) + ' →</span>' +
        '</span></button>';
    }).join('');
  }

  /* ───────────── Rendu : points d'arrêt, matrice ───────────── */
  function chipHTML(c) {
    if (c.mode === 'taxi') return '<span class="chip taxi">' + esc(t('netTaxi')) + '</span>';
    if (c.number) return '<span class="chip bus">' + esc(t('netBus')) + ' ' + esc(c.number) + '</span>';
    return '<span class="chip bus-generic">' + esc(t('netBus')) + '</span>';
  }

  function renderPlaces() {
    $('#placesBody').innerHTML = NET_PLACES.map(function (p) {
      return '<tr><td><span class="pn">' + esc(nameOf(p)) + '</span><span class="pa">' + esc(otherOf(p)) + '</span></td>' +
        '<td><div class="chips">' + linesAt(p.id).map(chipHTML).join('') + '</div></td></tr>';
    }).join('');
  }

  function renderMatrix() {
    var head = '<tr><th class="sticky">' + esc(t('netPlacesCol1')) + '</th>' +
      NET_PLACES.map(function (p) { return '<th class="col">' + esc(nameOf(p)) + '</th>'; }).join('') + '</tr>';
    $('.matrix-tbl thead').innerHTML = head;
    $('#matrixBody').innerHTML = NET_PLACES.map(function (a) {
      var cells = NET_PLACES.map(function (b) {
        if (a.id === b.id) return '<td class="diag">—</td>';
        var taxi = bestPrice('taxi', a.id, b.id);
        var bus = bestPrice('bus', a.id, b.id);
        if (taxi === null && bus === null) return '<td class="none">' + esc(t('netNoLink')) + '</td>';
        return '<td><div class="price-cell">' +
          (taxi !== null ? '<span class="t">' + taxi + ' DH</span>' : '') +
          (bus !== null ? '<span class="b">' + bus + ' DH</span>' : '') +
          '</div></td>';
      }).join('');
      return '<tr><th scope="row">' + esc(nameOf(a)) + '</th>' + cells + '</tr>';
    }).join('');
  }

  /* ───────────── Rendu : carte & stations ───────────── */
  function currentStation() {
    for (var i = 0; i < STATIONS.length; i++) if (STATIONS[i].id === state.station) return STATIONS[i];
    return STATIONS[0];
  }

  function renderStations() {
    $('#stationList').innerHTML = STATIONS.map(function (s, i) {
      var on = s.id === state.station;
      return '<li><button type="button" class="' + (on ? 'on' : '') + '" data-station="' + s.id + '" aria-pressed="' + on + '">' +
        '<span class="st-num">' + (i + 1) + '</span>' +
        '<span><span class="st-name">' + esc(s.name) + '</span>' +
        '<span class="st-serve">' + s.served.map(function (m) { return '<span>' + esc(m === 'bus' ? t('netBus') : t('netTaxi')) + '</span>'; }).join('') + '</span></span>' +
        '</button></li>';
    }).join('');
  }

  function renderMap() {
    var s = currentStation();
    var q = s.lat + ',' + s.lng;
    $('#mapFrame').setAttribute('src', 'https://www.google.com/maps?q=' + q + '&z=14&hl=fr&output=embed');
    $('#mapName').textContent = s.name;
    $('#mapCoords').textContent = s.lat.toFixed(4) + ', ' + s.lng.toFixed(4);
    $('#mapsLink').setAttribute('href', 'https://www.google.com/maps?q=' + q);
    $('#copyBtn').textContent = state.copied ? t('copied') : t('copyCoords');
  }

  /* ───────────── Rendu : transporteurs ───────────── */
  function renderProviders() {
    $('#provGrid').innerHTML = PROVIDERS.map(function (p) {
      var img = p.kind === 'bus' ? '../assets/images/mission-belfaa.jpg' : '../assets/images/mission-belfaa.jpg';
      var kind = p.kind === 'bus' ? t('typeBus') : t('typeGrandTaxi');
      return '<article class="prov">' +
        '<div class="prov-top"><img class="prov-img" src="' + img + '" alt="" loading="lazy" />' +
        '<div><div class="prov-name">' + esc(p.name) + (p.verified ? ' <span class="verified" title="' + esc(t('verified')) + '">✓</span>' : '') + '</div>' +
        '<div class="prov-rating"><b>★</b> ' + p.rating + ' (' + p.reviews + ') · ' + esc(kind) + '</div></div></div>' +
        '<p class="prov-area">' + esc(p.area) + '</p>' +
        '<div class="prov-actions">' +
          '<a class="prov-call" href="tel:' + p.phone + '">' + esc(t('call')) + ' · ' + esc(p.display) + '</a>' +
          '<a class="prov-wa" href="https://wa.me/' + p.wa + '" target="_blank" rel="noreferrer" aria-label="' + esc(t('whatsapp')) + '">W</a>' +
        '</div></article>';
    }).join('');
  }

  /* ───────────── Fenêtre : lignes, destinations & tarifs ───────────── */
  function routeFrom(r) { return r.from || 'Belfaa'; }
  function routeFromAr(r) { return r.fromAr || 'بلفاع'; }
  function inDir(r, dir) {
    if (dir === 'out') return routeFrom(r) === 'Belfaa' && r.to === 'Inezgane';
    if (dir === 'back') return routeFrom(r) === 'Inezgane' && r.to === 'Belfaa';
    return true;
  }
  function matchQuery(r, q) {
    if (!q) return true;
    var hay = [routeFrom(r), routeFromAr(r), r.to, r.toAr, r.stops.join(' '), typeLabel(r.type), r.code || '', r.dp, r.dpAr].join(' ').toLowerCase();
    return hay.indexOf(q.toLowerCase()) !== -1;
  }
  function filteredRoutes() {
    var L = state.lines;
    return ROUTES.filter(function (r) {
      if (!inDir(r, L.dir)) return false;
      if (L.filter !== 'all' && r.type !== L.filter) return false;
      return matchQuery(r, L.q.trim());
    });
  }

  function renderLineControls() {
    var L = state.lines;
    var dirs = [
      { id: 'all', label: t('dirAll'), n: ROUTES.length },
      { id: 'out', label: t('dirOut'), n: ROUTES.filter(function (r) { return inDir(r, 'out'); }).length },
      { id: 'back', label: t('dirBack'), n: ROUTES.filter(function (r) { return inDir(r, 'back'); }).length }
    ];
    $('#dirBtns').innerHTML = dirs.map(function (d) {
      return '<button type="button" class="' + (L.dir === d.id ? 'on' : '') + '" data-dir="' + d.id + '" aria-pressed="' + (L.dir === d.id) + '">' +
        esc(d.label) + ' <span class="cnt">(' + d.n + ')</span></button>';
    }).join('');
    var types = [
      { id: 'all', label: t('all'), n: ROUTES.length },
      { id: 'grand-taxi', label: t('typeGrandTaxi'), n: ROUTES.filter(function (r) { return r.type === 'grand-taxi'; }).length },
      { id: 'bus', label: t('typeBus'), n: ROUTES.filter(function (r) { return r.type === 'bus'; }).length }
    ];
    $('#typeBtns').innerHTML = types.map(function (d) {
      return '<button type="button" class="' + (L.filter === d.id ? 'on' : '') + '" data-type="' + d.id + '" aria-pressed="' + (L.filter === d.id) + '">' +
        esc(d.label) + ' <span class="cnt">(' + d.n + ')</span></button>';
    }).join('');
  }

  function detailHTML(r) {
    var stops = r.stops.map(function (s, i) {
      var cls = i === 0 ? 'first' : (i === r.stops.length - 1 ? 'last' : '');
      return '<li><span class="stop-pill ' + cls + '"><i></i>' + esc(s) + '</span></li>';
    }).join('');
    return '<div class="detail-info">' +
      '<span>' + esc(t('departurePlaceLabel')) + ' <b>' + esc(isAr() ? r.dpAr : r.dp) + '</b></span>' +
      '<span>' + esc(t('firstDepLabel')) + ' <b dir="ltr">' + esc(r.first) + '</b></span>' +
      '<span>' + esc(t('lastDepLabel')) + ' <b dir="ltr">' + esc(r.last) + '</b></span>' +
      '<span>' + esc(t('freqLabel')) + ' <b>' + esc(r.freq) + '</b></span>' +
      '<span>' + esc(t('approxTimes')) + '</span></div>' +
      '<p class="detail-label">' + esc(t('stopsOnRoute')) + '</p>' +
      '<ol class="stop-list">' + stops + '</ol>';
  }

  function renderLines() {
    var L = state.lines;
    var list = filteredRoutes();
    $('#resultCount').textContent = list.length === 0 ? '—' : list.length + ' ' + t('resultsFound');
    if (!list.length) {
      $('#linesBody').innerHTML = '<tr><td colspan="9" class="empty-cell"><div class="big">🔍</div>' +
        '<p>' + esc(t('noResults')) + ' « ' + esc(L.q) + ' »</p><small>' + esc(t('noResultsHint')) + '</small>' +
        '<button type="button" class="btn-reset" data-reset="1">' + esc(t('clearFilters')) + '</button></td></tr>';
      return;
    }
    var rows = '';
    list.forEach(function (r) {
      var prov = providerById(r.prov) || PROVIDERS[0];
      var isOpen = L.open === r.id;
      var fav = state.fav.indexOf(r.id) !== -1;
      var typeCls = r.type === 'bus' ? 'bus' : 'taxi';
      var wa = 'https://wa.me/' + prov.wa + '?text=' + encodeURIComponent('Kolchi Dyalk — ' + routeFrom(r) + ' → ' + r.to);
      rows += '<tr class="line-row' + (isOpen ? ' open' : '') + '" data-line="' + r.id + '">' +
        '<td><span class="type-chip ' + typeCls + '">' + esc(typeLabel(r.type)) + '</span></td>' +
        '<td>' + (r.code ? '<span class="code">' + esc(r.code) + '</span>' : '<span style="opacity:.3">—</span>') + '</td>' +
        '<td><div class="route-cell"><img class="route-thumb" src="' + destImg(r.to) + '" alt="" loading="lazy" />' +
          '<div><span class="route-name">' + esc(routeFrom(r)) + ' <span class="arrow-sep">→</span> ' + esc(r.to) + '</span>' +
          '<span class="route-ar">' + esc(routeFromAr(r)) + ' ← ' + esc(r.toAr) + '</span></div></div></td>' +
        '<td class="hide-sm"><button type="button" class="chips" style="border:0;background:none;padding:0;font-weight:900" data-stops="' + r.id + '" aria-expanded="' + isOpen + '">' + r.stops.length + ' ' + (isOpen ? '▴' : '▾') + '</button></td>' +
        '<td class="hide-sm">' + r.km + ' km</td>' +
        '<td class="hide-md">' + esc(r.dur) + '</td>' +
        '<td><span class="fare"><b>' + r.fare + '</b><span>DH</span></span></td>' +
        '<td><div class="prov-mini"><b>' + esc(prov.name) + '</b><span>★ ' + prov.rating + ' (' + prov.reviews + ')</span></div></td>' +
        '<td><div class="contact-btns">' +
          '<a class="cbtn" href="tel:' + prov.phone + '" aria-label="' + esc(t('call')) + '">☎</a>' +
          '<a class="cbtn wa" href="' + wa + '" target="_blank" rel="noreferrer" aria-label="' + esc(t('whatsapp')) + '">W</a>' +
          '<button type="button" class="cbtn fav' + (fav ? ' on' : '') + '" data-fav="' + r.id + '" aria-pressed="' + fav + '" aria-label="★">★</button>' +
        '</div></td></tr>';
      if (isOpen) rows += '<tr class="detail-row"><td colspan="9" class="detail-cell">' + detailHTML(r) + '</td></tr>';
    });
    $('#linesBody').innerHTML = rows;
  }

  function openLines(type) {
    var L = state.lines;
    L.filter = (type === 'grand-taxi' || type === 'bus') ? type : 'all';
    L.dir = 'all';
    L.q = '';
    L.open = null;
    $('#lineSearch').value = '';
    $('#linesModal').hidden = false;
    document.body.style.overflow = 'hidden';
    renderLineControls();
    renderLines();
    setTimeout(function () { var s = $('#lineSearch'); if (s) s.focus(); }, 60);
  }
  function closeLines() {
    $('#linesModal').hidden = true;
    if ($('#loginModal').hidden) document.body.style.overflow = '';
  }

  /* ───────────── Fenêtre : connexion ───────────── */
  function openLogin() {
    state.login = { step: 'phone', phone: '', name: '', code: ['', '', '', ''], wait: 0, loading: false, err: '', timer: null };
    $('#loginModal').hidden = false;
    document.body.style.overflow = 'hidden';
    renderLogin();
  }
  function closeLogin() {
    var lg = state.login;
    if (lg.timer) { clearInterval(lg.timer); lg.timer = null; }
    $('#loginModal').hidden = true;
    if ($('#linesModal').hidden) document.body.style.overflow = '';
  }
  function normPhone(v) { return String(v || '').replace(/[\s-]/g, ''); }

  function renderLogin() {
    var lg = state.login;
    var art = '<div class="login-art"><img src="../assets/images/mission-belfaa.jpg" alt="" /><div><h3>' + esc(t('welcome')) + ' <span dir="rtl">كولشي ديالك</span></h3><p>' + esc(t('loginSub')) + '</p></div></div>';
    var body = '';
    if (lg.step === 'phone') {
      body = '<span class="eyebrow">' + esc(t('loginSecure')) + '</span>' +
        '<h2>' + esc(t('loginTitle')) + '</h2>' +
        '<p class="sub">' + esc(t('loginSub')) + '</p>' +
        '<div class="field"><span class="pre" dir="ltr">+212</span><input id="phoneIn" type="tel" inputmode="tel" dir="ltr" placeholder="06 12 34 56 78" value="' + esc(lg.phone) + '" aria-label="' + esc(t('phoneLabel')) + '" /></div>' +
        (lg.err ? '<p class="err">' + esc(lg.err) + '</p>' : '') +
        '<button type="button" class="btn-primary" data-login="send"' + (lg.loading ? ' disabled' : '') + '>' + esc(lg.loading ? t('sending') : t('sendCode')) + '</button>' +
        '<p class="legal">' + esc(t('loginTerms')) + '</p>';
    } else if (lg.step === 'code') {
      body = '<button type="button" class="link-back" data-login="back">← ' + esc(t('backToPhone')) + '</button>' +
        '<h2>' + esc(t('codeTitle')) + '</h2>' +
        '<p class="sub">' + esc(t('codeSub')) + ' <b dir="ltr">' + esc(lg.phone) + '</b></p>' +
        '<p class="legal" style="margin-top:4px">' + esc(t('codeDemo')) + '</p>' +
        '<div class="code-inputs">' + [0, 1, 2, 3].map(function (i) {
          return '<input type="text" inputmode="numeric" maxlength="1" data-code="' + i + '" value="' + esc(lg.code[i]) + '" aria-label="digit ' + (i + 1) + '" />';
        }).join('') + '</div>' +
        (lg.err ? '<p class="err" style="text-align:center">' + esc(lg.err) + '</p>' : '') +
        '<button type="button" class="btn-primary green" data-login="verify"' + (lg.loading ? ' disabled' : '') + '>' + esc(lg.loading ? t('verifying') : t('verify')) + '</button>' +
        '<p class="resend">' + (lg.wait > 0
          ? esc(t('resendIn')) + ' ' + lg.wait + 's'
          : '<button type="button" data-login="resend">' + esc(t('resend')) + '</button>') + '</p>';
    } else if (lg.step === 'name') {
      body = '<span class="eyebrow">' + esc(t('lastStep')) + '</span>' +
        '<h2>' + esc(t('nameTitle')) + '</h2>' +
        '<p class="sub">' + esc(t('nameSub')) + '</p>' +
        '<div class="field"><input id="nameIn" type="text" maxlength="32" value="' + esc(lg.name) + '" placeholder="' + esc(t('namePlaceholder')) + '" aria-label="' + esc(t('nameTitle')) + '" /></div>' +
        '<button type="button" class="btn-primary" data-login="finish">' + esc(t('finish')) + '</button>';
    } else {
      body = '<div class="done"><div class="ok">✓</div><h2 class="login-form h2" style="margin:14px 0 0;font-family:var(--font-display);font-size:22px;color:var(--cocoa-900)">' + esc(t('welcome')) + '</h2>' +
        '<p class="sub" style="margin-top:6px">' + esc(t('welcomeSub')) + '</p></div>';
    }
    $('#loginBody').innerHTML = art + '<div class="login-form">' + body + '</div>';
    if (lg.step === 'code') {
      var first = $('[data-code="0"]');
      if (first && !lg.code[0]) first.focus();
    }
  }

  function tickWait() {
    var lg = state.login;
    if (lg.timer) return;
    lg.timer = setInterval(function () {
      var l = state.login;
      if (l.wait > 0) l.wait -= 1;
      if (l.wait <= 0 && l.timer) { clearInterval(l.timer); l.timer = null; }
      if (l.step === 'code') renderLogin();
    }, 1000);
  }

  function loginAction(action) {
    var lg = state.login;
    if (action === 'send') {
      var v = normPhone($('#phoneIn') ? $('#phoneIn').value : lg.phone);
      lg.phone = v;
      if (!/^(\+212|0)([67])\d{8}$/.test(v)) { lg.err = t('phoneError'); renderLogin(); return; }
      lg.err = ''; lg.loading = true; renderLogin();
      setTimeout(function () {
        state.login.loading = false; state.login.step = 'code'; state.login.wait = 30; renderLogin(); tickWait();
      }, 900);
    } else if (action === 'back') {
      lg.step = 'phone'; lg.err = ''; renderLogin();
    } else if (action === 'verify') {
      var full = lg.code.join('');
      if (full.length < 4) { lg.err = t('codeError'); renderLogin(); return; }
      lg.err = ''; lg.loading = true; renderLogin();
      setTimeout(function () { state.login.loading = false; state.login.step = 'name'; renderLogin(); }, 700);
    } else if (action === 'resend') {
      lg.wait = 30; lg.code = ['', '', '', '']; renderLogin(); tickWait();
    } else if (action === 'finish') {
      var nm = ($('#nameIn') ? $('#nameIn').value : lg.name).trim();
      var user = { name: nm || '—', phone: lg.phone };
      state.user = user; saveJSON('kd-user', user);
      lg.step = 'done'; renderLogin(); renderLoginBtn(); renderMoreMenu();
      setTimeout(function () { closeLogin(); notify(t('loginWelcome'), 'success'); }, 1400);
    }
  }

  /* ───────────── Toast ───────────── */
  function notify(msg, kind) {
    var el = $('#toast');
    el.textContent = msg;
    el.className = 'toast' + (kind === 'success' ? ' success' : '');
    el.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { el.hidden = true; }, 3200);
  }

  /* ───────────── Menus ───────────── */
  function setMenu(which, open) {
    var map = { lang: ['#langMenu', '#langBtn'], more: ['#moreMenu', '#moreBtn'] };
    if (!map[which]) return;
    if (!$(map[which][0]) || !$(map[which][1])) return;
    $(map[which][0]).hidden = !open;
    $(map[which][1]).setAttribute('aria-expanded', String(open));
  }
  function closeMenus() { setMenu('lang', false); setMenu('more', false); }

  /* ───────────── Langue ───────────── */
  function setLang(id) {
    if (!LANGS.some(function (l) { return l.id === id; })) return;
    lang = id;
    try { localStorage.setItem('kd-lang', id); } catch (e) { /* ignore */ }
    applyLanguage();
    closeMenus();
  }

  function applyLanguage() {
    document.documentElement.lang = lang === 'darija' ? 'ar' : lang;
    document.documentElement.dir = cur().dir;
    applyI18n();
    renderAll();
  }

  function renderAll() {
    renderMarquee();
    renderNav();
    renderLangUI();
    renderMoreMenu();
    renderLoginBtn();
    renderStats();
    renderMeans();
    renderPlaces();
    renderMatrix();
    renderStations();
    renderMap();
    renderProviders();
    renderLineControls();
    renderLines();
    if (!$('#loginModal').hidden) renderLogin();
  }

  /* ───────────── Actions ───────────── */
  function handleNav(id) {
    if (id === 'transport') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var pages = {
      accueil: '../index.html',
      souk: 'souk-local.html',
      hirfa: 'hirfa.html',
      opportunites: 'oppo.html',
      sawtna: 'sawtna.html'
    };
    if (pages[id]) window.location.href = pages[id];
  }

  function toggleFav(id) {
    var i = state.fav.indexOf(id);
    if (i === -1) { state.fav.push(id); notify(t('favAdded'), 'success'); }
    else { state.fav.splice(i, 1); notify(t('favRemoved'), 'success'); }
    saveJSON('kd-fav-routes', state.fav);
    renderLines();
  }

  function copyCoords() {
    var s = currentStation();
    var text = s.lat + ', ' + s.lng;
    function ok() { state.copied = true; renderMap(); notify(t('coordsCopied'), 'success'); setTimeout(function () { state.copied = false; renderMap(); }, 1800); }
    function fail() { notify(t('coordsFail'), 'info'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
    else fail();
  }

  function moreAction(key) {
    closeMenus();
    if (key === 'about') { window.location.href = '../index.html#accueil'; return; }
    if (key === 'contact') { window.location.href = '../index.html#contact'; return; }
    if (key === 'help') return notify(t('helpContactMsg'), 'info');
    if (key === 'settings') return notify(t('settingsMsg'), 'info');
    if (key === 'publish') return notify(t('navSectionSoon'), 'info');
    if (key === 'privacy') return notify(t('aboutMsg'), 'info');
    if (key === 'profile') return notify(state.user ? state.user.name + ' · ' + state.user.phone : '', 'info');
    if (key === 'login') return openLogin();
  }

  /* ───────────── Événements ───────────── */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var tgt = e.target;

      // Menus : ouverture / fermeture
      var langBtn = tgt.closest('#langBtn');
      if (langBtn) { var open = $('#langMenu').hidden; closeMenus(); setMenu('lang', open); return; }
      var moreBtn = tgt.closest('#moreBtn');
      if (moreBtn) { var o2 = $('#moreMenu').hidden; closeMenus(); setMenu('more', o2); return; }
      if (!tgt.closest('#langDd') && !tgt.closest('#moreDd')) closeMenus();

      // Langue
      var lb = tgt.closest('[data-lang]');
      if (lb) { setLang(lb.getAttribute('data-lang')); return; }

      // Menu « Plus »
      var mb = tgt.closest('[data-more]');
      if (mb) { moreAction(mb.getAttribute('data-more')); return; }

      // Navigation
      var nb = tgt.closest('[data-nav]');
      if (nb) { handleNav(nb.getAttribute('data-nav')); return; }

      // Connexion
      if (tgt.closest('#loginBtn')) {
        if (state.user) { state.user = null; saveJSON('kd-user', null); renderLoginBtn(); renderMoreMenu(); notify(t('logoutOk'), 'success'); }
        else openLogin();
        return;
      }

      // Ouvrir la fenêtre des lignes
      var ol = tgt.closest('[data-open-lines]');
      if (ol) { openLines(ol.getAttribute('data-open-lines')); return; }
      if (tgt.closest('#ticketBtn') || tgt.closest('#heroLines')) { openLines('all'); return; }

      // Fermer les fenêtres
      var cl = tgt.closest('[data-close]');
      if (cl) { var w = cl.getAttribute('data-close'); if (w === 'lines') closeLines(); else closeLogin(); return; }

      // Fenêtre des lignes : filtres
      var db = tgt.closest('[data-dir]');
      if (db) { state.lines.dir = db.getAttribute('data-dir'); renderLineControls(); renderLines(); return; }
      var tb = tgt.closest('[data-type]');
      if (tb) { state.lines.filter = tb.getAttribute('data-type'); renderLineControls(); renderLines(); return; }
      if (tgt.closest('[data-reset]')) { state.lines.filter = 'all'; state.lines.dir = 'all'; state.lines.q = ''; $('#lineSearch').value = ''; renderLineControls(); renderLines(); return; }

      // Fenêtre des lignes : détails / favoris
      var fb = tgt.closest('[data-fav]');
      if (fb) { toggleFav(fb.getAttribute('data-fav')); return; }
      var sb = tgt.closest('[data-stops]');
      if (sb) { var id = sb.getAttribute('data-stops'); state.lines.open = state.lines.open === id ? null : id; renderLines(); return; }
      if (tgt.closest('a') && tgt.closest('.line-row')) return;
      var lr = tgt.closest('.line-row');
      if (lr) { var lid = lr.getAttribute('data-line'); state.lines.open = state.lines.open === lid ? null : lid; renderLines(); return; }

      if (tgt.closest('#printBtn')) { window.print(); return; }

      // Stations
      var stb = tgt.closest('[data-station]');
      if (stb) { state.station = stb.getAttribute('data-station'); renderStations(); renderMap(); return; }
      if (tgt.closest('#copyBtn')) { copyCoords(); return; }

      // Pied de page
      var sc = tgt.closest('[data-soon]');
      if (sc) { notify(t(sc.getAttribute('data-soon')) + ' ' + t('teamPageSoon'), 'info'); return; }
      var so = tgt.closest('[data-social]');
      if (so) { notify(so.getAttribute('data-social') + ' ' + t('socialSoon'), 'info'); return; }
      if (tgt.closest('#toTop')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

      // Connexion (étapes)
      var lg = tgt.closest('[data-login]');
      if (lg) { loginAction(lg.getAttribute('data-login')); return; }
    });

    // Recherche
    $('#lineSearch').addEventListener('input', function (e) {
      state.lines.q = e.target.value;
      renderLines();
    });

    // Saisie du téléphone, des chiffres du code, du nom
    $('#loginBody').addEventListener('input', function (e) {
      var tg = e.target;
      if (tg.id === 'phoneIn') { state.login.phone = tg.value; return; }
      if (tg.id === 'nameIn') { state.login.name = tg.value; return; }
      if (tg.getAttribute && tg.getAttribute('data-code') !== null) {
        var i = parseInt(tg.getAttribute('data-code'), 10);
        var d = tg.value.replace(/\D/g, '').slice(-1);
        state.login.code[i] = d;
        state.login.err = '';
        if (d) {
          var next = $('[data-code="' + (i + 1) + '"]');
          if (next) next.focus();
        }
      }
    });
    $('#loginBody').addEventListener('keydown', function (e) {
      var tg = e.target;
      if (e.key === 'Enter') {
        if (tg.id === 'phoneIn') loginAction('send');
        else if (tg.id === 'nameIn') loginAction('finish');
        else if (tg.getAttribute && tg.getAttribute('data-code') !== null) loginAction('verify');
      }
      if (e.key === 'Backspace' && tg.getAttribute && tg.getAttribute('data-code') !== null && !tg.value) {
        var i = parseInt(tg.getAttribute('data-code'), 10);
        if (i > 0) { var prev = $('[data-code="' + (i - 1) + '"]'); if (prev) prev.focus(); }
      }
    });

    // Formulaire newsletter
    if ($('#newsForm')) $('#newsForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#newsEmail').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { notify(t('newsletterInvalid'), 'info'); return; }
      notify(t('newsletterOk'), 'success');
      $('#newsEmail').value = '';
    });

    // Échap : ferme fenêtres et menus
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('#loginModal').hidden) closeLogin();
      else if (!$('#linesModal').hidden) closeLines();
      closeMenus();
    });

    // Bouton « retour en haut » visible selon le défilement (inutile : toujours visible)
  }

  /* ───────────── Démarrage ───────────── */
  function init() {
    document.documentElement.lang = lang === 'darija' ? 'ar' : lang;
    document.documentElement.dir = cur().dir;
    applyI18n();
    renderAll();
    bindEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
