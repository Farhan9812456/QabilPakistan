/* ============================================================================
   ALL ENGLISH TEXT ON THE WEBSITE
   Change the words between the quotes. Keep the names on the left as they are.
   The Urdu version of every line is in ur.ts, in the same order.
   ========================================================================== */

const en = {
  // ---- Page titles and descriptions (browser tab, Google, link previews) ---
  meta: {
    home: {
      title: 'Qabil | Home services in Islamabad and Rawalpindi',
      description:
        'Find verified plumbers, electricians, carpenters, painters, AC service and cleaners near you in Islamabad and Rawalpindi. Chat, agree a price and get it done.',
    },
    privacy: {
      title: 'Privacy policy | Qabil',
      description: 'How Qabil handles your information.',
    },
    terms: {
      title: 'Terms and conditions | Qabil',
      description: 'The rules for using Qabil.',
    },
    deleteAccount: {
      title: 'Delete your account | Qabil',
      description: 'How to ask Qabil to delete your account and its data.',
    },
    shareImageAlt: 'Qabil. Good services. Great possibilities.',
  },

  // ---- Used in many places -------------------------------------------------
  tagline: 'Good services. Great possibilities.',
  getApp: 'Get the app',
  sampleNote: 'Screens show sample data',
  verified: 'Verified',

  nav: {
    label: 'Main menu',
    skip: 'Skip to content',
    menu: 'Menu',
    home: 'home page',
    language: 'Language',
    services: 'Services',
    how: 'How it works',
    safety: 'Safety',
    providers: 'For providers',
    faq: 'FAQ',
  },

  // ---- Store buttons -------------------------------------------------------
  store: {
    playSoon: 'Coming soon on Google Play',
    playLive: 'Get it on Google Play',
    iosSoon: 'Coming soon on the App Store',
    iosLive: 'Download on the App Store',
    newTab: '(opens in a new tab)',
  },

  // The website picks the right line from the links in config.ts.
  availability: {
    none: 'Qabil is coming soon to Google Play and the App Store. The buttons on this page will take you there as soon as it is ready.',
    both: 'Qabil is ready for you on Google Play and the App Store.',
    play: 'Qabil is ready for you on Google Play. It is coming soon to the App Store.',
    ios: 'Qabil is ready for you on the App Store. It is coming soon to Google Play.',
  },

  // ---- "Launching soon" message --------------------------------------------
  launch: {
    title: 'Launching soon',
    text: 'Thank you for your interest. Qabil is not in this store yet, but it is on its way.',
    close: 'OK',
    closeLabel: 'Close',
    notifyText: 'Leave your email and we will tell you when it is ready.',
    emailLabel: 'Your email address',
    submit: 'Notify me at launch',
    sending: 'Sending…',
    success: 'Thank you. We will email you when Qabil launches.',
    invalid: 'Please enter a full email address, like name@example.com.',
    error: 'Sorry, that was not sent. Please check your connection and try again.',
  },

  // ---- Home page -----------------------------------------------------------
  hero: {
    title: ['Everyday help.', 'Made simple.'],
    text: 'Qabil connects you with verified plumbers, electricians, cleaners and other home-service providers near you in Islamabad and Rawalpindi.',
    imageAlt:
      'The Qabil home screen: a map of verified providers near you, and services to choose from.',
  },

  finder: {
    title: 'What do you need help with?',
    text: 'Write the problem in your own words. We will show you the right service.',
    label: 'Your problem',
    placeholder: 'Try: leaking tap',
    submit: 'Find a service',
    examplesLabel: 'Or tap an example',
    examples: [
      'Leaking tap',
      'Fan not working',
      'Bijli',
      'AC not cooling',
      'Sofa cleaning',
      'Broken cupboard',
      'Paint a wall',
    ],
    idle: 'Type a problem or tap an example. The right service will show up here.',
    many: 'These services can help with that.',
    none: 'We could not match that to one service. Here is everything you can find on Qabil.',
  },

  services: {
    title: 'Six services for your home',
    text: 'Tap a service to see its typical jobs.',
    jobsLabel: 'Typical jobs',
    list: {
      plumber: {
        name: 'Plumber',
        short: 'Leaks, taps and pipes',
        jobs: ['Leaks', 'Taps and pipes', 'Drains', 'Water motors', 'Geysers'],
        match: 'A plumber can help with that.',
      },
      electrician: {
        name: 'Electrician',
        short: 'Wiring, fans and lights',
        jobs: ['Wiring', 'Fans', 'Lights and switches', 'UPS and inverters'],
        match: 'An electrician can help with that.',
      },
      carpenter: {
        name: 'Carpenter',
        short: 'Furniture and woodwork',
        jobs: ['Furniture repair', 'Doors', 'Cabinets', 'Wardrobes'],
        match: 'A carpenter can help with that.',
      },
      painter: {
        name: 'Painter',
        short: 'Walls and touch-ups',
        jobs: ['Interior walls', 'Exterior walls', 'Touch-ups', 'Waterproofing'],
        match: 'A painter can help with that.',
      },
      ac: {
        name: 'AC service',
        short: 'Cleaning and repair',
        jobs: ['Cleaning', 'Gas refill', 'Installation', 'Repair'],
        match: 'An AC service provider can help with that.',
      },
      cleaner: {
        name: 'Cleaner',
        short: 'Home deep cleaning',
        jobs: ['Deep cleaning', 'Sofas', 'Carpets', 'Kitchens', 'Water tanks'],
        match: 'A cleaner can help with that.',
      },
    },
  },

  how: {
    title: 'How it works',
    switchLabel: 'Choose how you want to use Qabil',
    customer: {
      label: 'I need a service',
      steps: [
        {
          title: 'Choose a service',
          text: 'See available, verified providers on a list or a map, with the nearest first.',
        },
        {
          title: 'Chat with a verified provider nearby',
          text: 'Explain the problem with text, photos or voice messages.',
        },
        {
          title: 'Agree a price and get it done',
          text: 'Follow your booking until the job is finished. Then pay the provider directly.',
        },
      ],
      imageAlt:
        'A chat in Qabil. The customer sends a photo of a leaking tap and a voice message, and the provider replies with a price.',
    },
    provider: {
      label: 'I provide services',
      steps: [
        {
          title: 'Create your profile',
          text: 'Add your services, your starting price and the area you cover.',
        },
        {
          title: 'Verify your identity',
          text: "Submit photos of your CNIC and a live selfie. Qabil's team reviews them before you can take jobs.",
        },
        {
          title: 'Get requests from customers near you',
          text: 'Chat with customers, accept jobs and track your earnings.',
        },
      ],
      imageAlt: 'The provider side of Qabil, showing job requests from customers nearby.',
    },
  },

  safety: {
    title: 'Know who is coming to your home',
    text: 'Qabil verifies every provider, protects their address and lets you settle the price first.',
    verify: {
      title: 'Every provider is verified',
      text: 'Before a provider can take any job, three things happen.',
      steps: [
        'They submit photos of their CNIC (national ID card).',
        'They take a live selfie.',
        "Qabil's team reviews the photos and the selfie.",
      ],
      privacy: 'Customers never see these photos.',
    },
    map: {
      title: 'The map shows a rough location',
      text: 'You can see roughly where a provider is, but never the exact address.',
      imageAlt: 'The map in Qabil, with pins that show roughly where available providers are.',
    },
    price: {
      title: 'You agree the price first',
      text: 'Settle the price in chat before work starts. When the job is done, you pay the provider directly.',
    },
  },

  purpose: {
    title: 'Qabil means “capable”',
    text: [
      'It is an Urdu word, and it describes the skilled local people Qabil is for: plumbers, electricians, carpenters, painters, AC technicians and cleaners.',
      'We want everyday help to be easy to find. And we want local skills to become real opportunity for the people who have them.',
    ],
  },

  providers: {
    title: ['Your skills.', 'New possibilities.'],
    text: 'Are you good at your work? Qabil helps customers near you find you.',
    points: [
      'Set your own services and starting price',
      'Choose the area you want to cover',
      'Get requests from customers nearby',
      'Accept jobs and track your earnings',
    ],
    button: 'Join as a provider',
  },

  areas: {
    title: 'Where we work',
    text: 'Qabil serves Islamabad and Rawalpindi, in areas like these.',
    cities: ['Islamabad', 'Rawalpindi'],
    list: ['F-7', 'F-10', 'G-11', 'G-13', 'I-8', 'E-11', 'Bahria Town', 'DHA', 'Satellite Town', 'Saddar'],
    more: 'and more',
  },

  faq: {
    title: 'Questions you may have',
    list: [
      {
        q: 'What is Qabil?',
        a: 'Qabil is an app that connects people who need home services with verified providers nearby. It also helps skilled local workers find customers.',
      },
      {
        q: 'Where is it available?',
        a: 'Qabil serves Islamabad and Rawalpindi.',
      },
      {
        q: 'How are providers verified?',
        a: "Every provider submits photos of their CNIC (national ID card) and a live selfie. Qabil's team reviews them before the provider can take jobs. Customers never see these photos.",
      },
      {
        q: 'Who decides the price?',
        a: 'You and the provider decide it together. Each provider shows a starting price, and you agree the final price in chat before work starts.',
      },
      {
        q: 'How do I pay?',
        a: 'You pay the provider directly when the job is done. Qabil does not take payments.',
      },
      {
        q: 'Can I look around without an account?',
        a: 'Yes. You can browse the app as a guest before you sign up.',
      },
      {
        q: 'Is it in Urdu?',
        a: 'Yes. The app works in both English and Urdu.',
      },
      {
        q: 'How do I join as a provider?',
        a: "Get the app and create your profile. Verify your identity, and set your services, starting price and coverage area. Once Qabil's team has reviewed your photos, you can take jobs.",
      },
      {
        q: 'When can I download it?',
        // Leave this empty. The website fills in the "availability" line above.
        a: '',
      },
    ],
  },

  download: {
    title: 'Get the Qabil app',
    share: 'Share on WhatsApp',
    shareText:
      'Qabil helps you find verified plumbers, electricians, cleaners and more near you in Islamabad and Rawalpindi.',
    imageAlt: 'A list of nearby plumbers in Qabil, with the nearest first.',
  },

  footer: {
    pages: 'Pages',
    contact: 'Contact',
    social: 'Follow us',
    whatsapp: 'WhatsApp',
    privacy: 'Privacy policy',
    terms: 'Terms and conditions',
    deleteAccount: 'Delete your account',
    rights: 'All rights reserved.',
  },

  // ---- Delete your account page --------------------------------------------
  deleteAccount: {
    title: 'Delete your account',
    intro: 'You can ask us to delete your Qabil account and its data. Here is how.',
    steps: [
      'Contact us using the details below.',
      'Tell us the phone number or email address you use for Qabil, so we can find your account.',
      'Say that you want your account and its data to be deleted.',
    ],
    contactTitle: 'Contact us',
    emailButton: 'Send an email',
    emailSubject: 'Please delete my Qabil account',
    emailBody:
      'Please delete my Qabil account and its data.\n\nThe phone number or email address on my account is: ',
    whatsappButton: 'Message us on WhatsApp',
    noContact: 'Our contact details will be added here soon.',
    safety: 'Please do not send us your password, or any code you receive by SMS.',
    // Shown as a marked placeholder until you write this text and set
    // isPlaceholder to false.
    details: {
      isPlaceholder: true,
      title: 'What happens next',
      text: '[Add how long deletion takes, what is deleted, and anything that must be kept and why.]',
    },
  },

  // ---- Privacy policy and terms --------------------------------------------
  // Replace the sections with your own text. Add or remove sections as you
  // like; each string in "text" is one paragraph. Then set isPlaceholder to
  // false. Until then the page shows a notice and stays out of Google.
  placeholderLabel: 'Placeholder',
  placeholderNotice: 'This page is not final. The full text will be added before launch.',

  privacy: {
    isPlaceholder: true,
    title: 'Privacy policy',
    updated: 'Last updated: [add date]',
    sections: [
      { title: 'Introduction', text: ['[Add who you are and what this policy covers.]'] },
      { title: 'Information we collect', text: ['[Add the information the app collects.]'] },
      { title: 'How we use it', text: ['[Add how the information is used.]'] },
      { title: 'Who can see it', text: ['[Add who the information is shared with.]'] },
      { title: 'How long we keep it', text: ['[Add how long information is kept.]'] },
      { title: 'Your choices', text: ['[Add how people can see, correct or delete their information.]'] },
      { title: 'Contact', text: ['[Add how people can ask questions about privacy.]'] },
    ],
  },

  terms: {
    isPlaceholder: true,
    title: 'Terms and conditions',
    updated: 'Last updated: [add date]',
    sections: [
      { title: 'Introduction', text: ['[Add what these terms cover.]'] },
      { title: 'Using Qabil', text: ['[Add who can use Qabil and the rules for using it.]'] },
      { title: 'Customers', text: ['[Add the terms for customers.]'] },
      { title: 'Service providers', text: ['[Add the terms for service providers.]'] },
      { title: 'Prices and payment', text: ['[Add the terms about prices and payment.]'] },
      { title: 'Ending an account', text: ['[Add when and how an account can end.]'] },
      { title: 'Contact', text: ['[Add how people can ask questions about these terms.]'] },
    ],
  },

  // ---- Page not found ------------------------------------------------------
  notFound: {
    title: 'We could not find that page',
    text: 'The link may be old or have a small mistake in it. The home page is a good place to start again.',
    button: 'Go to the home page',
  },
};

export default en;
