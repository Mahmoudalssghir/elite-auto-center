export const defaultLocale = 'en'
export const supportedLocales = ['en', 'sv', 'ar', 'de']
export const rtlLocales = ['ar']

export const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'sv', label: 'Svenska' },
  { value: 'ar', label: 'العربية' },
  { value: 'de', label: 'Deutsch' }
]

export const serviceKeys = [
  'diagnostics',
  'oilService',
  'brakeService',
  'fullService',
  'detailing'
]

const serviceAliases = {
  diagnostics: 'diagnostics',
  Diagnostics: 'diagnostics',
  oilService: 'oilService',
  'Oil Service': 'oilService',
  brakeService: 'brakeService',
  'Brake Service': 'brakeService',
  fullService: 'fullService',
  'Full Service': 'fullService',
  detailing: 'detailing',
  Detailing: 'detailing'
}

const statusAliases = {
  pendingPhoneConfirmation: 'pendingPhoneConfirmation',
  'Pending phone confirmation': 'pendingPhoneConfirmation'
}

const translations = {
  en: {
    meta: {
      homeTitle: 'Elite Auto Center — Premium Workshop',
      homeDescription: 'Elite Auto Center — Precision, performance and trust for your vehicle.',
      bookingTitle: 'Book Service | Elite Auto Center',
      bookingDescription: 'Book your service visit with Elite Auto Center in Helsingborg.',
      customersTitle: 'Saved Customers | Elite Auto Center',
      customersDescription:
        'Internal customer list with saved service requests for Elite Auto Center.',
      customerProfileSuffix: 'Customer Profile',
      customerProfileDescription: 'Saved customer profile for this customer at Elite Auto Center.'
    },
    navbar: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      language: 'Language'
    },
    common: {
      bookNow: 'Book Now',
      bookService: 'Book Service',
      viewServices: 'View Services',
      call: 'Call',
      phoneLabel: 'Phone',
      address: 'Address',
      business: 'Business',
      backHome: 'Back Home',
      confirmByPhone: 'Confirm by Phone',
      openCustomerPage: 'Open Customer Page',
      allCustomers: 'All Customers',
      newBooking: 'New Booking',
      email: 'Email',
      phone: 'Phone',
      notes: 'Notes',
      requestedOn: 'Requested On',
      bookingId: 'Booking ID',
      customerId: 'Customer ID',
      customerSince: 'Customer Since',
      latestRequest: 'Latest Request',
      noServiceSelected: 'No service selected',
      noNotesAdded: 'No notes were added for this request.',
      savedPrefix: 'Saved',
      updatedPrefix: 'Updated',
      requestSingular: 'request',
      requestPlural: 'requests',
      customer: 'Customer',
      status: {
        pendingPhoneConfirmation: 'Pending phone confirmation'
      }
    },
    heroPremium: {
      subtitle: 'Precision. Performance. Perfection.'
    },
    stats: {
      items: [
        { label: 'Certified Technicians', value: '100%+' },
        { label: 'Fast Turnaround', value: '48h Avg' },
        { label: 'Transparent Pricing', value: 'No Hidden Fees' }
      ]
    },
    whyChoose: {
      title: 'Why Choose Elite Auto Center',
      description: 'A workshop built on precision, integrity and performance.',
      points: [
        {
          title: 'Certified Technicians',
          desc: 'Manufacturers-trained staff using best practices.'
        },
        { title: 'Premium Equipment', desc: 'State-of-the-art tools and diagnostic rigs.' },
        { title: 'Transparent Pricing', desc: 'Clear estimates with no hidden fees.' },
        { title: 'Fast Turnaround', desc: 'Efficient process to get you back on the road.' }
      ]
    },
    services: {
      title: 'Our Services',
      description: 'Tailored workshop services focused on quality and longevity.',
      items: {
        diagnostics: {
          title: 'Diagnostics',
          desc: 'Advanced vehicle diagnostics and fault finding.'
        },
        oilService: {
          title: 'Oil Service',
          desc: 'Premium oils and precise, documented service.'
        },
        brakeService: {
          title: 'Brake Service',
          desc: 'Inspection, repairs and high-quality replacement parts.'
        },
        fullService: {
          title: 'Full Service',
          desc: 'Comprehensive checks and maintenance for performance.'
        },
        detailing: {
          title: 'Detailing',
          desc: 'Concierge-level detailing and protection packages.'
        }
      }
    },
    bookingCta: {
      title: 'Ready to schedule your service?',
      description: 'Book online or call us for a tailored appointment slot.',
      callCta: 'Call:'
    },
    contactSection: {
      title: 'Contact Elite Auto Center',
      description: 'Reach out to book your next service or visit our workshop in Helsingborg.'
    },
    footer: {
      openingHours: 'Opening Hours',
      weekdays: 'Mon-Fri: 08:00–17:00',
      saturday: 'Sat: 09:00–13:00',
      quickLinks: 'Quick Links',
      follow: 'Follow',
      rights: 'All rights reserved'
    },
    booking: {
      eyebrow: 'Booking Page',
      title: 'Reserve your next visit.',
      description:
        'Choose your service, share your details, and we will call you to confirm the best appointment time for your vehicle.',
      highlights: [
        'Priority appointments for diagnostics and maintenance',
        'Premium workshop environment with direct support',
        'Fast confirmation by phone after your request'
      ],
      form: {
        eyebrow: 'Book Now',
        title: 'Request an appointment',
        badge: 'Premium',
        fullName: 'Full Name',
        fullNamePlaceholder: 'Your name',
        phoneNumber: 'Phone Number',
        phonePlaceholder: '07X XXX XX XX',
        emailAddress: 'Email Address',
        emailPlaceholder: 'name@example.com',
        service: 'Service',
        preferredDate: 'Preferred Date',
        preferredDatePlaceholder: 'YYYY-MM-DD',
        preferredDateHint: 'Choose a preferred day only. We confirm the exact time by phone.',
        notes: 'Notes',
        notesPlaceholder: 'Tell us about the car, issue, or service request.',
        saveCustomerRequest: 'Save Customer Request',
        savingCustomer: 'Saving Customer...',
        successMessage: 'Customer request saved. You can open the customer profile right away.',
        genericError: 'Unable to save the customer request right now.',
        infoMessage: 'We confirm appointments directly by phone after your request.',
        errors: {
          fullNameRequired: 'Full name is required.',
          phoneRequired: 'Phone number is required.',
          emailRequired: 'Email is required.',
          invalidEmail: 'Please enter a valid email address.',
          serviceRequired: 'Service is required.',
          invalidPreferredDate: 'Preferred date must use the YYYY-MM-DD format.'
        }
      }
    },
    customerList: {
      eyebrow: 'Saved Customers',
      title: 'Customer requests saved inside your dashboard.',
      description:
        'Every booking request is stored locally and grouped by customer email, so each customer keeps a dedicated page with their latest requests.',
      totalCustomers: 'Total Customers',
      totalRequests: 'Total Requests',
      emptyTitle: 'No customers saved yet',
      emptyDescription: 'Submit the booking form once and the customer will appear here automatically.'
    },
    customerDetail: {
      eyebrow: 'Customer Profile',
      title: 'Customer Profile',
      description:
        'This page stores the customer contact details and every saved booking request connected to the same email address.',
      contactDetails: 'Contact Details',
      savedRequests: 'Saved Requests',
      savedRequestsDescription: 'saved for this customer.'
    }
  },
  sv: {
    meta: {
      homeTitle: 'Elite Auto Center — Premiumverkstad',
      homeDescription: 'Elite Auto Center — precision, prestanda och trygghet för din bil.',
      bookingTitle: 'Boka Service | Elite Auto Center',
      bookingDescription: 'Boka ditt servicebesök hos Elite Auto Center i Helsingborg.',
      customersTitle: 'Sparade Kunder | Elite Auto Center',
      customersDescription: 'Intern kundlista med sparade serviceförfrågningar för Elite Auto Center.',
      customerProfileSuffix: 'Kundprofil',
      customerProfileDescription: 'Sparad kundprofil hos Elite Auto Center.'
    },
    navbar: {
      home: 'Hem',
      services: 'Tjänster',
      about: 'Om oss',
      contact: 'Kontakt',
      language: 'Språk'
    },
    common: {
      bookNow: 'Boka nu',
      bookService: 'Boka service',
      viewServices: 'Visa tjänster',
      call: 'Ring',
      phoneLabel: 'Telefon',
      address: 'Adress',
      business: 'Företag',
      backHome: 'Tillbaka hem',
      confirmByPhone: 'Bekräfta via telefon',
      openCustomerPage: 'Öppna kundsidan',
      allCustomers: 'Alla kunder',
      newBooking: 'Ny bokning',
      email: 'E-post',
      phone: 'Telefon',
      notes: 'Anteckningar',
      requestedOn: 'Begärd',
      bookingId: 'Boknings-ID',
      customerId: 'Kund-ID',
      customerSince: 'Kund sedan',
      latestRequest: 'Senaste förfrågan',
      noServiceSelected: 'Ingen tjänst vald',
      noNotesAdded: 'Inga anteckningar lades till för denna förfrågan.',
      savedPrefix: 'Sparad',
      updatedPrefix: 'Uppdaterad',
      requestSingular: 'förfrågan',
      requestPlural: 'förfrågningar',
      customer: 'Kund',
      status: {
        pendingPhoneConfirmation: 'Väntar på telefonbekräftelse'
      }
    },
    heroPremium: {
      subtitle: 'Precision. Prestanda. Perfektion.'
    },
    stats: {
      items: [
        { label: 'Certifierade tekniker', value: '100%+' },
        { label: 'Snabb leverans', value: '48h snitt' },
        { label: 'Transparent prissättning', value: 'Inga dolda avgifter' }
      ]
    },
    whyChoose: {
      title: 'Varför välja Elite Auto Center',
      description: 'En verkstad byggd på precision, integritet och prestanda.',
      points: [
        {
          title: 'Certifierade tekniker',
          desc: 'Tillverkarutbildad personal som arbetar enligt bästa praxis.'
        },
        { title: 'Premiumutrustning', desc: 'Modern utrustning och avancerad diagnostik.' },
        { title: 'Transparent prissättning', desc: 'Tydliga offerter utan dolda avgifter.' },
        { title: 'Snabb hantering', desc: 'Effektivt arbete så att du snabbt är ute på vägen igen.' }
      ]
    },
    services: {
      title: 'Våra tjänster',
      description: 'Skräddarsydda verkstadstjänster med fokus på kvalitet och livslängd.',
      items: {
        diagnostics: {
          title: 'Diagnostik',
          desc: 'Avancerad fordonsdiagnostik och felsökning.'
        },
        oilService: {
          title: 'Oljeservice',
          desc: 'Premiumoljor och noggrant dokumenterad service.'
        },
        brakeService: {
          title: 'Bromsservice',
          desc: 'Kontroll, reparationer och reservdelar av hög kvalitet.'
        },
        fullService: {
          title: 'Fullservice',
          desc: 'Omfattande kontroller och underhåll för hög prestanda.'
        },
        detailing: {
          title: 'Bilvård',
          desc: 'Exklusiv bilvård och skyddspaket på hög nivå.'
        }
      }
    },
    bookingCta: {
      title: 'Redo att boka din service?',
      description: 'Boka online eller ring oss för en anpassad servicetid.',
      callCta: 'Ring:'
    },
    contactSection: {
      title: 'Kontakta Elite Auto Center',
      description: 'Kontakta oss för att boka din nästa service eller besök vår verkstad i Helsingborg.'
    },
    footer: {
      openingHours: 'Öppettider',
      weekdays: 'Mån-Fre: 08:00–17:00',
      saturday: 'Lör: 09:00–13:00',
      quickLinks: 'Snabblänkar',
      follow: 'Följ oss',
      rights: 'Alla rättigheter förbehållna'
    },
    booking: {
      eyebrow: 'Bokningssida',
      title: 'Boka ditt nästa besök.',
      description:
        'Välj din tjänst, fyll i dina uppgifter, så ringer vi dig för att bekräfta bästa tid för ditt fordon.',
      highlights: [
        'Prioriterade tider för diagnostik och underhåll',
        'Premiumverkstad med direkt support',
        'Snabb bekräftelse via telefon efter din förfrågan'
      ],
      form: {
        eyebrow: 'Boka nu',
        title: 'Skicka en bokningsförfrågan',
        badge: 'Premium',
        fullName: 'Fullständigt namn',
        fullNamePlaceholder: 'Ditt namn',
        phoneNumber: 'Telefonnummer',
        phonePlaceholder: '07X XXX XX XX',
        emailAddress: 'E-postadress',
        emailPlaceholder: 'namn@exempel.se',
        service: 'Tjänst',
        preferredDate: 'Önskat datum',
        preferredDatePlaceholder: 'YYYY-MM-DD',
        preferredDateHint: 'Välj endast önskad dag. Exakt tid bekräftas via telefon.',
        notes: 'Anteckningar',
        notesPlaceholder: 'Berätta om bilen, problemet eller servicebehovet.',
        saveCustomerRequest: 'Spara kundförfrågan',
        savingCustomer: 'Sparar kund...',
        successMessage: 'Kundförfrågan sparad. Du kan öppna kundprofilen direkt.',
        genericError: 'Det gick inte att spara kundförfrågan just nu.',
        infoMessage: 'Vi bekräftar tider direkt via telefon efter din förfrågan.',
        errors: {
          fullNameRequired: 'Fullständigt namn krävs.',
          phoneRequired: 'Telefonnummer krävs.',
          emailRequired: 'E-postadress krävs.',
          invalidEmail: 'Ange en giltig e-postadress.',
          serviceRequired: 'Tjänst krävs.',
          invalidPreferredDate: 'Önskat datum måste anges i formatet YYYY-MM-DD.'
        }
      }
    },
    customerList: {
      eyebrow: 'Sparade kunder',
      title: 'Kundförfrågningar sparade i din översikt.',
      description:
        'Varje bokningsförfrågan sparas lokalt och grupperas efter kundens e-post, så varje kund får en egen sida med sina senaste förfrågningar.',
      totalCustomers: 'Totalt antal kunder',
      totalRequests: 'Totalt antal förfrågningar',
      emptyTitle: 'Inga kunder sparade ännu',
      emptyDescription: 'Skicka bokningsformuläret en gång så visas kunden här automatiskt.'
    },
    customerDetail: {
      eyebrow: 'Kundprofil',
      title: 'Kundprofil',
      description:
        'Den här sidan visar kundens kontaktuppgifter och alla sparade bokningsförfrågningar kopplade till samma e-postadress.',
      contactDetails: 'Kontaktuppgifter',
      savedRequests: 'Sparade förfrågningar',
      savedRequestsDescription: 'sparade för denna kund.'
    }
  },
  ar: {
    meta: {
      homeTitle: 'Elite Auto Center — ورشة مميزة',
      homeDescription: 'Elite Auto Center — دقة وأداء وثقة لسيارتك.',
      bookingTitle: 'حجز خدمة | Elite Auto Center',
      bookingDescription: 'احجز موعد خدمتك لدى Elite Auto Center في هلسينغبورغ.',
      customersTitle: 'العملاء المحفوظون | Elite Auto Center',
      customersDescription: 'قائمة داخلية للعملاء مع طلبات الحجز المحفوظة لدى Elite Auto Center.',
      customerProfileSuffix: 'ملف العميل',
      customerProfileDescription: 'ملف العميل المحفوظ لدى Elite Auto Center.'
    },
    navbar: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'من نحن',
      contact: 'اتصل بنا',
      language: 'اللغة'
    },
    common: {
      bookNow: 'احجز الآن',
      bookService: 'احجز خدمة',
      viewServices: 'عرض الخدمات',
      call: 'اتصل',
      phoneLabel: 'الهاتف',
      address: 'العنوان',
      business: 'المنشأة',
      backHome: 'العودة للرئيسية',
      confirmByPhone: 'تأكيد هاتفي',
      openCustomerPage: 'فتح ملف العميل',
      allCustomers: 'كل العملاء',
      newBooking: 'حجز جديد',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      notes: 'ملاحظات',
      requestedOn: 'تاريخ الطلب',
      bookingId: 'معرّف الطلب',
      customerId: 'معرّف العميل',
      customerSince: 'عميل لدينا منذ',
      latestRequest: 'أحدث طلب',
      noServiceSelected: 'لم يتم اختيار خدمة',
      noNotesAdded: 'لم تتم إضافة ملاحظات لهذا الطلب.',
      savedPrefix: 'تم الحفظ',
      updatedPrefix: 'آخر تحديث',
      requestSingular: 'طلب',
      requestPlural: 'طلبات',
      customer: 'العميل',
      status: {
        pendingPhoneConfirmation: 'بانتظار التأكيد الهاتفي'
      }
    },
    heroPremium: {
      subtitle: 'دقة. أداء. كمال.'
    },
    stats: {
      items: [
        { label: 'فنيون معتمدون', value: '+100%' },
        { label: 'إنجاز سريع', value: 'متوسط 48 ساعة' },
        { label: 'تسعير واضح', value: 'بدون رسوم مخفية' }
      ]
    },
    whyChoose: {
      title: 'لماذا تختار Elite Auto Center',
      description: 'ورشة مبنية على الدقة والشفافية والأداء.',
      points: [
        {
          title: 'فنيون معتمدون',
          desc: 'طاقم مدرّب وفق معايير الشركات المصنعة وأفضل الممارسات.'
        },
        { title: 'معدات متقدمة', desc: 'أدوات حديثة وأنظمة تشخيص متطورة.' },
        { title: 'تسعير واضح', desc: 'تقديرات واضحة بدون أي رسوم مخفية.' },
        { title: 'إنجاز سريع', desc: 'عملية فعالة لتعود بسيارتك إلى الطريق بسرعة.' }
      ]
    },
    services: {
      title: 'خدماتنا',
      description: 'خدمات ورشة مخصصة تركّز على الجودة وطول العمر.',
      items: {
        diagnostics: {
          title: 'تشخيص الأعطال',
          desc: 'تشخيص متقدم للسيارة وتحديد دقيق للأعطال.'
        },
        oilService: {
          title: 'تغيير الزيت',
          desc: 'زيوت عالية الجودة وخدمة دقيقة موثقة.'
        },
        brakeService: {
          title: 'خدمة الفرامل',
          desc: 'فحص وإصلاح وتبديل قطع بجودة عالية.'
        },
        fullService: {
          title: 'صيانة شاملة',
          desc: 'فحوصات وصيانة متكاملة للحفاظ على الأداء.'
        },
        detailing: {
          title: 'تلميع وعناية',
          desc: 'عناية احترافية بالسيارة وحزم حماية مميزة.'
        }
      }
    },
    bookingCta: {
      title: 'جاهز لحجز خدمتك؟',
      description: 'احجز أونلاين أو اتصل بنا للحصول على موعد مناسب لسيارتك.',
      callCta: 'اتصل:'
    },
    contactSection: {
      title: 'تواصل مع Elite Auto Center',
      description: 'تواصل معنا لحجز خدمتك القادمة أو زيارة ورشتنا في هلسينغبورغ.'
    },
    footer: {
      openingHours: 'ساعات العمل',
      weekdays: 'الاثنين-الجمعة: 08:00–17:00',
      saturday: 'السبت: 09:00–13:00',
      quickLinks: 'روابط سريعة',
      follow: 'تابعنا',
      rights: 'جميع الحقوق محفوظة'
    },
    booking: {
      eyebrow: 'صفحة الحجز',
      title: 'احجز زيارتك القادمة.',
      description:
        'اختر الخدمة المناسبة وأدخل بياناتك وسنتواصل معك هاتفيًا لتأكيد أفضل موعد لسيارتك.',
      highlights: [
        'أولوية للمواعيد الخاصة بالتشخيص والصيانة',
        'بيئة ورشة مميزة مع دعم مباشر',
        'تأكيد سريع عبر الهاتف بعد إرسال الطلب'
      ],
      form: {
        eyebrow: 'احجز الآن',
        title: 'اطلب موعدًا',
        badge: 'مميز',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'اسمك',
        phoneNumber: 'رقم الهاتف',
        phonePlaceholder: '07X XXX XX XX',
        emailAddress: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        service: 'الخدمة',
        preferredDate: 'التاريخ المفضل',
        preferredDatePlaceholder: 'YYYY-MM-DD',
        preferredDateHint: 'اختر اليوم المفضل فقط، وسيتم تأكيد الوقت الدقيق عبر الهاتف.',
        notes: 'ملاحظات',
        notesPlaceholder: 'أخبرنا عن السيارة أو المشكلة أو نوع الخدمة المطلوبة.',
        saveCustomerRequest: 'حفظ طلب الحجز',
        savingCustomer: 'جارٍ حفظ الطلب...',
        successMessage: 'تم حفظ طلب الحجز، ويمكنك فتح ملف العميل مباشرة.',
        genericError: 'تعذر حفظ طلب الحجز حاليًا.',
        infoMessage: 'نقوم بتأكيد المواعيد مباشرة عبر الهاتف بعد إرسال طلبك.',
        errors: {
          fullNameRequired: 'الاسم الكامل مطلوب.',
          phoneRequired: 'رقم الهاتف مطلوب.',
          emailRequired: 'البريد الإلكتروني مطلوب.',
          invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
          serviceRequired: 'الخدمة مطلوبة.',
          invalidPreferredDate: 'يجب إدخال التاريخ بالصيغة YYYY-MM-DD.'
        }
      }
    },
    customerList: {
      eyebrow: 'العملاء المحفوظون',
      title: 'طلبات الحجز محفوظة داخل لوحة المتابعة.',
      description:
        'يتم حفظ كل طلب حجز محليًا وتجميعه حسب البريد الإلكتروني، بحيث يحصل كل عميل على ملف خاص يحتوي على أحدث طلباته.',
      totalCustomers: 'إجمالي العملاء',
      totalRequests: 'إجمالي الطلبات',
      emptyTitle: 'لا يوجد عملاء محفوظون بعد',
      emptyDescription: 'أرسل نموذج الحجز مرة واحدة وسيظهر العميل هنا تلقائيًا.'
    },
    customerDetail: {
      eyebrow: 'ملف العميل',
      title: 'ملف العميل',
      description:
        'تعرض هذه الصفحة بيانات التواصل الخاصة بالعميل وجميع طلبات الحجز المحفوظة المرتبطة بالبريد الإلكتروني نفسه.',
      contactDetails: 'بيانات التواصل',
      savedRequests: 'الطلبات المحفوظة',
      savedRequestsDescription: 'محفوظة لهذا العميل.'
    }
  },
  de: {
    meta: {
      homeTitle: 'Elite Auto Center — Premium-Werkstatt',
      homeDescription: 'Elite Auto Center — Präzision, Leistung und Vertrauen für Ihr Fahrzeug.',
      bookingTitle: 'Service Buchen | Elite Auto Center',
      bookingDescription: 'Buchen Sie Ihren Servicebesuch bei Elite Auto Center in Helsingborg.',
      customersTitle: 'Gespeicherte Kunden | Elite Auto Center',
      customersDescription: 'Interne Kundenliste mit gespeicherten Serviceanfragen für Elite Auto Center.',
      customerProfileSuffix: 'Kundenprofil',
      customerProfileDescription: 'Gespeichertes Kundenprofil bei Elite Auto Center.'
    },
    navbar: {
      home: 'Startseite',
      services: 'Leistungen',
      about: 'Über uns',
      contact: 'Kontakt',
      language: 'Sprache'
    },
    common: {
      bookNow: 'Jetzt buchen',
      bookService: 'Service buchen',
      viewServices: 'Leistungen ansehen',
      call: 'Anrufen',
      phoneLabel: 'Telefon',
      address: 'Adresse',
      business: 'Unternehmen',
      backHome: 'Zurück zur Startseite',
      confirmByPhone: 'Per Telefon bestätigen',
      openCustomerPage: 'Kundenseite öffnen',
      allCustomers: 'Alle Kunden',
      newBooking: 'Neue Buchung',
      email: 'E-Mail',
      phone: 'Telefon',
      notes: 'Notizen',
      requestedOn: 'Angefragt am',
      bookingId: 'Buchungs-ID',
      customerId: 'Kunden-ID',
      customerSince: 'Kunde seit',
      latestRequest: 'Neueste Anfrage',
      noServiceSelected: 'Keine Leistung ausgewählt',
      noNotesAdded: 'Für diese Anfrage wurden keine Notizen hinzugefügt.',
      savedPrefix: 'Gespeichert',
      updatedPrefix: 'Aktualisiert',
      requestSingular: 'Anfrage',
      requestPlural: 'Anfragen',
      customer: 'Kunde',
      status: {
        pendingPhoneConfirmation: 'Telefonische Bestätigung ausstehend'
      }
    },
    heroPremium: {
      subtitle: 'Präzision. Leistung. Perfektion.'
    },
    stats: {
      items: [
        { label: 'Zertifizierte Techniker', value: '100%+' },
        { label: 'Schnelle Abwicklung', value: '48h im Schnitt' },
        { label: 'Transparente Preise', value: 'Keine versteckten Kosten' }
      ]
    },
    whyChoose: {
      title: 'Warum Elite Auto Center',
      description: 'Eine Werkstatt, aufgebaut auf Präzision, Integrität und Leistung.',
      points: [
        {
          title: 'Zertifizierte Techniker',
          desc: 'Herstellergeschultes Personal mit bewährten Arbeitsmethoden.'
        },
        { title: 'Premium-Ausrüstung', desc: 'Modernste Werkzeuge und Diagnosesysteme.' },
        { title: 'Transparente Preise', desc: 'Klare Kostenvoranschläge ohne versteckte Gebühren.' },
        { title: 'Schnelle Abwicklung', desc: 'Effiziente Prozesse, damit Sie schnell wieder unterwegs sind.' }
      ]
    },
    services: {
      title: 'Unsere Leistungen',
      description: 'Individuelle Werkstattleistungen mit Fokus auf Qualität und Langlebigkeit.',
      items: {
        diagnostics: {
          title: 'Diagnose',
          desc: 'Fortschrittliche Fahrzeugdiagnose und Fehlersuche.'
        },
        oilService: {
          title: 'Ölservice',
          desc: 'Premium-Öle und präziser, dokumentierter Service.'
        },
        brakeService: {
          title: 'Bremsenservice',
          desc: 'Prüfung, Reparaturen und hochwertige Ersatzteile.'
        },
        fullService: {
          title: 'Komplettservice',
          desc: 'Umfassende Prüfungen und Wartung für starke Leistung.'
        },
        detailing: {
          title: 'Fahrzeugaufbereitung',
          desc: 'Detailpflege und Schutzpakete auf Concierge-Niveau.'
        }
      }
    },
    bookingCta: {
      title: 'Bereit, Ihren Service zu planen?',
      description: 'Buchen Sie online oder rufen Sie uns an, um einen passenden Termin zu erhalten.',
      callCta: 'Anruf:'
    },
    contactSection: {
      title: 'Kontaktieren Sie Elite Auto Center',
      description:
        'Kontaktieren Sie uns für Ihren nächsten Service oder besuchen Sie unsere Werkstatt in Helsingborg.'
    },
    footer: {
      openingHours: 'Öffnungszeiten',
      weekdays: 'Mo-Fr: 08:00–17:00',
      saturday: 'Sa: 09:00–13:00',
      quickLinks: 'Schnellzugriffe',
      follow: 'Folgen',
      rights: 'Alle Rechte vorbehalten'
    },
    booking: {
      eyebrow: 'Buchungsseite',
      title: 'Reservieren Sie Ihren nächsten Besuch.',
      description:
        'Wählen Sie Ihre Leistung, teilen Sie uns Ihre Daten mit und wir rufen Sie an, um den besten Termin für Ihr Fahrzeug zu bestätigen.',
      highlights: [
        'Priorisierte Termine für Diagnose und Wartung',
        'Premium-Werkstatt mit direkter Unterstützung',
        'Schnelle telefonische Bestätigung nach Ihrer Anfrage'
      ],
      form: {
        eyebrow: 'Jetzt buchen',
        title: 'Termin anfragen',
        badge: 'Premium',
        fullName: 'Vollständiger Name',
        fullNamePlaceholder: 'Ihr Name',
        phoneNumber: 'Telefonnummer',
        phonePlaceholder: '07X XXX XX XX',
        emailAddress: 'E-Mail-Adresse',
        emailPlaceholder: 'name@example.com',
        service: 'Leistung',
        preferredDate: 'Wunschtermin',
        preferredDatePlaceholder: 'YYYY-MM-DD',
        preferredDateHint: 'Wählen Sie nur den bevorzugten Tag. Die genaue Uhrzeit bestätigen wir telefonisch.',
        notes: 'Notizen',
        notesPlaceholder: 'Erzählen Sie uns etwas über das Fahrzeug, das Problem oder den Servicewunsch.',
        saveCustomerRequest: 'Kundenanfrage speichern',
        savingCustomer: 'Kunde wird gespeichert...',
        successMessage: 'Kundenanfrage gespeichert. Sie können das Kundenprofil sofort öffnen.',
        genericError: 'Die Kundenanfrage konnte momentan nicht gespeichert werden.',
        infoMessage: 'Wir bestätigen Termine direkt telefonisch nach Ihrer Anfrage.',
        errors: {
          fullNameRequired: 'Vollständiger Name ist erforderlich.',
          phoneRequired: 'Telefonnummer ist erforderlich.',
          emailRequired: 'E-Mail-Adresse ist erforderlich.',
          invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
          serviceRequired: 'Leistung ist erforderlich.',
          invalidPreferredDate: 'Das Wunschdatum muss im Format YYYY-MM-DD angegeben werden.'
        }
      }
    },
    customerList: {
      eyebrow: 'Gespeicherte Kunden',
      title: 'Kundenanfragen in Ihrem Dashboard gespeichert.',
      description:
        'Jede Buchungsanfrage wird lokal gespeichert und nach Kunden-E-Mail gruppiert, sodass jeder Kunde eine eigene Seite mit den neuesten Anfragen erhält.',
      totalCustomers: 'Gesamtzahl Kunden',
      totalRequests: 'Gesamtzahl Anfragen',
      emptyTitle: 'Noch keine Kunden gespeichert',
      emptyDescription: 'Senden Sie das Buchungsformular einmal ab, dann erscheint der Kunde hier automatisch.'
    },
    customerDetail: {
      eyebrow: 'Kundenprofil',
      title: 'Kundenprofil',
      description:
        'Diese Seite speichert die Kontaktdaten des Kunden sowie alle gespeicherten Buchungsanfragen, die mit derselben E-Mail-Adresse verknüpft sind.',
      contactDetails: 'Kontaktdaten',
      savedRequests: 'Gespeicherte Anfragen',
      savedRequestsDescription: 'für diesen Kunden gespeichert.'
    }
  }
}

export function normalizeLocale(locale) {
  return supportedLocales.includes(locale) ? locale : defaultLocale
}

export function getTranslations(locale) {
  return translations[normalizeLocale(locale)]
}

export function isRtlLocale(locale) {
  return rtlLocales.includes(normalizeLocale(locale))
}

export function getDirection(locale) {
  return isRtlLocale(locale) ? 'rtl' : 'ltr'
}

export function getServiceKey(value) {
  return serviceAliases[value] || value
}

export function localizeService(value, locale) {
  const serviceKey = getServiceKey(value)
  const translation = getTranslations(locale).services.items[serviceKey]

  return translation?.title || value || ''
}

export function getStatusKey(value) {
  return statusAliases[value] || value
}

export function localizeStatus(value, locale) {
  const statusKey = getStatusKey(value)
  const translation = getTranslations(locale).common.status[statusKey]

  return translation || value || ''
}

export function getRequestLabel(count, locale) {
  const copy = getTranslations(locale).common

  return count === 1 ? copy.requestSingular : copy.requestPlural
}
