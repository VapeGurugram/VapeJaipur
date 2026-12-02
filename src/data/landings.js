// Keyword landing pages (each becomes /<slug>, is listed in the sitemap, footer and home page).
// They target the search phrases people actually type: "vape shop gurgaon", "online vape delivery gurgaon",
// "iqos terea gurgaon", "vape delivery faridabad / noida", "vape shop delhi ncr".
//
// Keep the copy honest: the shop is in Gurugram. Pages for other cities only say that we can confirm delivery on
// WhatsApp, they do not promise it. Edit the wording here if delivery to those cities changes.
//
// Fields:
//   category - product category shown on the page (null = a mix of everything)
//   panel    - paragraphs for the main text block (HTML-free; the page bolds nothing here)
//   related  - slugs of other landing pages to cross-link
//   maxPrice - only show products at or under this price (Rs.), cheapest first
//   priceTable - true shows a price range per category, computed from data/products.js

export const landings = [
  {
    slug: 'vape-shop-gurgaon',
    metaTitle: 'Vape Shop Gurgaon | Best Vape Store Near Me in Gurugram',
    description:
      'Vape shop in Gurgaon: original Elf Bar, AAOK, IGET & VOOPOO vapes with 30-40 min delivery. Vape store near me, 24/7 on WhatsApp, COD & UPI.',
    pill: 'Gurgaon (Gurugram), Haryana',
    h1: 'Vape Shop',
    h1Span: 'Gurgaon',
    lead: 'Vape Shop Gurugram is a trusted vape store in Gurgaon for original disposable vapes, vape kits, pods and TEREA sticks. Order on WhatsApp, get express delivery, pay by cash on delivery or UPI.',
    category: null,
    productsHeading: 'Best Selling Vapes in Gurgaon',
    panelTitle: 'Best Vape Shop in Gurgaon – Disposable Vapes, Pods & Vape Kits',
    panel: [
      'If you search for a vape shop in Gurgaon or a vape store near me, you want three things: original products, a fair price and quick delivery. That is what we focus on. Our range covers Elf Bar disposables (TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro), AAOK devices up to 90,000 puffs, the IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell Caliburn pods, coils and TEREA sticks.',
      'Gurgaon and Gurugram are the same city. The official name is Gurugram, but most people still search for a vape shop in Gurgaon, so we serve both. We deliver to Cyber City, Cyber Hub, Golf Course Road, Sohna Road, MG Road, DLF Phases 1 to 5, Udyog Vihar, South City, New Gurugram and every sector.',
      'There is no long checkout. Pick a product, tap "Buy on WhatsApp" and send your address. We confirm stock and the delivery time, and your order is packed discreetly. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop near me in Gurgaon?',
        a: 'Yes. Vape Shop Gurugram delivers vapes to every area of Gurgaon (Gurugram). Message us on WhatsApp with your location and we will confirm the delivery time, usually 30-40 minutes in most areas.',
      },
      {
        q: 'Which is the best vape shop in Gurgaon?',
        a: 'Look for a shop that sells original products, shows clear prices and answers on WhatsApp. We stock only genuine Elf Bar, AAOK, IGET, VOOPOO and Uwell products, and most devices carry an original QR code you can verify.',
      },
      {
        q: 'Do you sell disposable vapes in Gurgaon?',
        a: 'Yes. We sell disposable vapes from 6,000 up to 90,000 puffs in fruity, ice and dessert flavours, along with vape kits, pods and coils.',
      },
      {
        q: 'Can I pay cash on delivery?',
        a: 'Yes. Cash on delivery and UPI are both available for orders in Gurgaon.',
      },
      {
        q: 'Where to buy vape in Gurgaon?',
        a: 'Order from Vape Shop Gurugram. Pick a product on the website, tap "Buy on WhatsApp" and send your address. We deliver vapes, pods and vape kits across Gurgaon.',
      },
      {
        q: 'Is this a smoke shop in Gurgaon?',
        a: 'We are a vape shop. People often search for a smoke shop when they want vapes. We sell disposable vapes, vape kits, pods and TEREA sticks for IQOS ILUMA, and deliver across Gurgaon.',
      },
    ],
    keywords: [
      'vape shop gurgaon',
      'vape shop gurgaon near me',
      'vape in gurgaon',
      'best vape shop gurgaon',
      'disposable vape store gurgaon',
      'vape store near me',
      'vape gurgaon',
      'vapes gurgaon',
      'vape store gurgaon',
      'where to buy vape in gurgaon',
      'smoke shop gurgaon',
    ],
    whatsapp: 'Hi, I want to order a vape in Gurgaon.',
    related: ['online-vape-delivery-gurgaon', 'order-vape-whatsapp-gurgaon', 'disposable-vape-gurgaon', 'vape-price-gurgaon', 'cheap-vape-gurgaon', 'vape-shop-open-now-gurgaon', 'iqos-terea-gurgaon', 'vape-shop-delhi-ncr'],
  },
  {
    slug: 'online-vape-delivery-gurgaon',
    metaTitle: 'Online Vape Delivery Gurgaon | Vape Shop Gurgaon Online',
    description:
      'Online vape delivery in Gurgaon (Gurugram) in 30-40 min. Order Elf Bar, AAOK, IGET & VOOPOO on WhatsApp. Original products, COD & UPI.',
    pill: 'Online delivery, Gurgaon (Gurugram)',
    h1: 'Online Vape Delivery',
    h1Span: 'Gurgaon',
    lead: 'Order vapes online in Gurgaon without leaving home. Browse the range, message us on WhatsApp and get original disposable vapes, pods and vape kits delivered fast across Gurugram.',
    category: null,
    productsHeading: 'Order Online in Gurgaon',
    panelTitle: 'Vape Shop Gurgaon Online – How Vape Delivery Works',
    panel: [
      'Our online vape shop in Gurgaon works in three steps. First, choose a product on the website. Second, tap "Buy on WhatsApp" and send your delivery address. Third, we confirm availability, price and delivery time and send your order, usually within 30-40 minutes in most parts of Gurugram.',
      'Vape delivery in Gurgaon covers Cyber City, Cyber Hub, Golf Course Road, Golf Course Extension Road, Sohna Road, MG Road, DLF Phases 1 to 5, Udyog Vihar, Sector 29, South City, New Gurugram and Dwarka Expressway. If your area is not listed, send your location and we will check.',
      'Searching for the best vape shop in Gurgaon online? The shortlist is simple: original products only, prices shown upfront, discreet packing, cash on delivery or UPI, and real people answering on WhatsApp. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you offer online vape delivery in Gurgaon?',
        a: 'Yes. Place your order on WhatsApp and we deliver to your home, office or PG anywhere in Gurgaon (Gurugram). Delivery time is usually 30-40 minutes in most areas.',
      },
      {
        q: 'How do I order a vape online in Gurgaon?',
        a: `Choose a product on the website, tap "Buy on WhatsApp" or message us directly, and share your address. We confirm stock, price and the delivery time before dispatch.`,
      },
      {
        q: 'Do you do vape home delivery in Gurgaon?',
        a: 'Yes. We deliver to your home, office or PG anywhere in Gurgaon (Gurugram). Share your address on WhatsApp and we confirm the delivery time.',
      },
      {
        q: 'Is the packaging discreet?',
        a: 'Yes. Orders are packed plainly and delivered to the address you share. Please keep your phone reachable so our rider can find you.',
      },
      {
        q: 'What payment options are there?',
        a: 'Cash on delivery and UPI are available for online orders in Gurgaon.',
      },
    ],
    keywords: [
      'online vape delivery gurgaon',
      'vape delivery gurgaon',
      'vape shop gurgaon online',
      'best vape shop gurgaon online',
      'vape online delivery',
      'vape home delivery gurgaon',
      'vape shop near me home delivery',
      'online order vape shop near me',
      'buy vape in gurgaon',
      'vape online gurgaon',
      'vape quick delivery',
    ],
    whatsapp: 'Hi, I want to order a vape online for delivery in Gurgaon.',
    related: ['vape-shop-gurgaon', 'vape-shop-open-now-gurgaon', 'iqos-terea-gurgaon', 'vape-delivery-noida'],
  },
  {
    slug: 'iqos-terea-gurgaon',
    metaTitle: 'IQOS TEREA Gurgaon | Buy TEREA Sticks for IQOS ILUMA',
    description:
      'Buy TEREA sticks for IQOS ILUMA in Gurgaon (Gurugram). Order on WhatsApp for fast delivery. Check current variants and stock, COD & UPI.',
    pill: 'TEREA for IQOS ILUMA',
    h1: 'IQOS TEREA',
    h1Span: 'Gurgaon',
    lead: 'Looking for IQOS TEREA in Gurgaon? We stock TEREA heated tobacco sticks for IQOS ILUMA devices and deliver across Gurugram. Message us for the variants available today.',
    category: 'TEREA',
    productsHeading: 'TEREA Sticks in Gurgaon',
    panelTitle: 'TEREA Sticks for IQOS ILUMA in Gurgaon',
    panel: [
      'TEREA are heated tobacco sticks made for IQOS ILUMA devices. They are heated, not burned. They come in four pack colours (green, blue, purple and red), and the variants in stock change from time to time, so please confirm on WhatsApp before you order.',
      'To buy IQOS TEREA in Gurgaon, send us a message with the pack colour you want and your address. We confirm availability and the delivery time and send your order with express delivery across Gurugram, including Cyber City, Golf Course Road, Sohna Road and MG Road.',
      'TEREA sticks work only with IQOS ILUMA devices. For adult users (18+) only. Contains tobacco and nicotine.',
    ],
    faqs: [
      {
        q: 'Where can I buy IQOS TEREA in Gurgaon?',
        a: 'You can order TEREA sticks for IQOS ILUMA from Vape Shop Gurugram on WhatsApp and get delivery across Gurgaon (Gurugram).',
      },
      {
        q: 'Which IQOS devices work with TEREA sticks?',
        a: 'TEREA sticks are made for IQOS ILUMA devices. They are not compatible with older IQOS devices that use HEETS.',
      },
      {
        q: 'Which TEREA variants do you have?',
        a: 'TEREA comes in four pack colours: green, blue, purple and red. Stock changes, so message us on WhatsApp for what is available today.',
      },
    ],
    keywords: ['iqos terea gurgaon', 'terea sticks gurgaon', 'iqos iluma terea gurugram', 'buy terea gurgaon'],
    whatsapp: 'Hi, I want to order TEREA sticks in Gurgaon.',
    related: ['vape-shop-gurgaon', 'online-vape-delivery-gurgaon', 'vape-shop-delhi-ncr'],
  },
  {
    slug: 'vape-delivery-faridabad',
    metaTitle: 'Vape Delivery Faridabad | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Faridabad: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Faridabad, Haryana',
    h1: 'Vape Delivery',
    h1Span: 'Faridabad',
    lead: 'Need a vape delivered in Faridabad? Order original disposable vapes, pods and vape kits from Vape Shop Gurugram on WhatsApp. Send your location and we will confirm delivery to Faridabad and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Faridabad',
    panelTitle: 'Vape Delivery in Faridabad – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Gurugram is based in Gurugram and also takes orders from Faridabad. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Faridabad? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Faridabad?',
        a: 'We take orders from Faridabad on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Faridabad take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'What payment options are available?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['vape delivery faridabad', 'vape shop faridabad', 'vape store faridabad', 'buy vape online faridabad'],
    whatsapp: 'Hi, I want to order a vape in Faridabad. Can you deliver to my location?',
    related: ['vape-delivery-noida', 'vape-shop-delhi-ncr', 'online-vape-delivery-gurgaon'],
  },
  {
    slug: 'vape-delivery-noida',
    metaTitle: 'Vape Delivery Noida | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Noida: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Noida, Uttar Pradesh',
    h1: 'Vape Delivery',
    h1Span: 'Noida',
    lead: 'Want a vape delivered in Noida? Order original disposable vapes, pods and vape kits from Vape Shop Gurugram on WhatsApp. Send your location and we will confirm delivery to Noida and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Noida',
    panelTitle: 'Vape Delivery in Noida – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Gurugram is based in Gurugram and also takes orders from Noida. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available.',
      'Searching for vape delivery in Noida? Send your product and address on WhatsApp and we will tell you straight away whether we can deliver and how long it will take. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes to Noida?',
        a: 'We take orders from Noida on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'How long does vape delivery to Noida take?',
        a: 'The time depends on your address and traffic. We give you an estimate on WhatsApp before dispatching your order.',
      },
      {
        q: 'Are the vapes original?',
        a: 'Yes. We only sell 100% authentic products from Elf Bar, AAOK, IGET, VOOPOO and Uwell. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['vape delivery noida', 'vape shop noida', 'vape store noida', 'buy vape online noida'],
    whatsapp: 'Hi, I want to order a vape in Noida. Can you deliver to my location?',
    related: ['vape-delivery-faridabad', 'vape-shop-delhi-ncr', 'online-vape-delivery-gurgaon'],
  },
  {
    slug: 'vape-shop-delhi-ncr',
    metaTitle: 'Vape Shop Delhi NCR | Online Vape Delivery from Gurgaon',
    description:
      'Vape shop for Delhi NCR from Gurugram: original Elf Bar, AAOK, IGET & VOOPOO. Fast delivery in Gurgaon, WhatsApp orders from Delhi NCR. COD & UPI.',
    pill: 'Delhi NCR',
    h1: 'Vape Shop',
    h1Span: 'Delhi NCR',
    lead: 'Vape Shop Gurugram serves Delhi NCR from Gurgaon. We deliver fast across Gurugram, and you can message us on WhatsApp from Delhi, Noida, Faridabad and Ghaziabad to check delivery to your area.',
    category: null,
    productsHeading: 'Popular Vapes in Delhi NCR',
    panelTitle: 'Online Vape Shop for Delhi NCR',
    panel: [
      'If you are looking for a vape shop in Delhi NCR, we are based in Gurugram and deliver quickly across the whole city, usually in 30-40 minutes. For other parts of Delhi NCR, such as Delhi, Noida, Faridabad and Ghaziabad, send us your location on WhatsApp and we will confirm if we can deliver and how long it will take.',
      'Our range covers Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO Drag and Argus kits, Uwell pods and coils, and TEREA sticks for IQOS ILUMA. Everything is original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you have a vape shop in Delhi NCR?',
        a: 'Our shop is in Gurugram (Gurgaon), which is part of Delhi NCR. We deliver across Gurugram and take orders from other NCR cities on WhatsApp, where we confirm delivery for your address.',
      },
      {
        q: 'Can I order from Delhi, Noida or Faridabad?',
        a: 'Message us your location on WhatsApp. We confirm whether we can deliver to your address and the time it will take before you pay.',
      },
      {
        q: 'Where in Gurugram do you deliver fastest?',
        a: 'Most areas of Gurugram get delivery in 30-40 minutes, including Cyber City, Cyber Hub, Golf Course Road, Sohna Road, MG Road and the DLF phases.',
      },
    ],
    keywords: ['vape shop delhi ncr', 'vape delivery delhi ncr', 'online vape shop delhi ncr', 'vape store ncr'],
    whatsapp: 'Hi, I want to order a vape in Delhi NCR. Can you deliver to my location?',
    related: ['vape-shop-gurgaon', 'vape-delivery-delhi', 'vape-delivery-noida', 'vape-delivery-faridabad'],
  },

  {
    slug: 'elf-bar-gurgaon',
    metaTitle: 'Elf Bar Gurgaon | Buy Original Elf Bar Vapes Online',
    description:
      'Buy original Elf Bar vapes in Gurgaon: TE6000, EP8000, FS18000, Raya D3 Pro, Ice King Pro. Prices shown, fast delivery, COD & UPI.',
    pill: 'Elf Bar in Gurgaon',
    h1: 'Elf Bar',
    h1Span: 'Gurgaon',
    lead: 'Order original Elf Bar disposable vapes in Gurgaon. Pick from TE6000, EP8000, FS18000, Raya D3 Pro and Ice King Pro in fruity, ice and dessert flavours, delivered fast across Gurugram.',
    category: 'ELF BAR VAPE',
    productsHeading: 'Elf Bar Vapes in Gurgaon',
    panelTitle: 'Elf Bar Vape Price & Flavours in Gurgaon',
    panel: [
      'Elf Bar is one of the most popular disposable vape brands, and we stock a wide range in Gurgaon: TE6000, EP8000, FS18000, Raya D1, Raya D3 Pro and Ice King Pro, with puff counts from 6,000 up to 40,000. Flavours include Strawberry Grape, Peach Berry, Watermelon Ice, Double Mango, Kiwi Passion Fruit Guava, Durian King and Vanilla Custard.',
      'Elf Bar prices in Gurgaon are listed on every product card. Ask on WhatsApp for what is in stock today, and we deliver to Cyber City, Golf Course Road, Sohna Road, MG Road and across Gurugram. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an Elf Bar in Gurgaon?',
        a: 'You can order original Elf Bar vapes from Vape Shop Gurugram on WhatsApp and get delivery across Gurgaon (Gurugram).',
      },
      {
        q: 'What is the Elf Bar price in Gurgaon?',
        a: 'Prices depend on the model and puff count and are shown on each product card. Message us on WhatsApp to confirm the current price and stock.',
      },
      {
        q: 'Is the Elf Bar you sell original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['elf bar gurgaon', 'elf bar price gurgaon', 'buy elf bar gurgaon', 'elf bar vape gurugram', 'elf bar ep8000', 'elf bar double mango', 'double mango vape', 'vanilla vape', 'peach berry vape', 'raya d3 flavours'],
    whatsapp: 'Hi, I want to order an Elf Bar in Gurgaon.',
    related: ['disposable-vape-gurgaon', 'vape-price-gurgaon', 'aaok-vape-gurgaon'],
  },
  {
    slug: 'aaok-vape-gurgaon',
    metaTitle: 'AAOK Vape Gurgaon | AAOK 90000, 80000 & 60000 Puffs',
    description:
      'Buy original AAOK vapes in Gurgaon (Gurugram): AAOK 15000, 60000, ABAC 80000 and 90000 puffs. Prices shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'AAOK in Gurgaon',
    h1: 'AAOK Vape',
    h1Span: 'Gurgaon',
    lead: 'Looking for an AAOK vape in Gurgaon? We deliver original AAOK disposables from 15,000 up to 90,000 puffs across Gurugram. Order on WhatsApp.',
    category: 'AAOK VAPE',
    productsHeading: 'AAOK Vapes in Gurgaon',
    panelTitle: 'AAOK Vape in Gurgaon – Ultra High Puff Disposables',
    panel: [
      'AAOK disposables are known for very high puff counts. We offer AAOK 15000, AAOK 60000, AAOK ABAC 80000 and AAOK 90000 in flavours like Cool Mint, Blue Razz Ice, Blueberry Ice, Watermelon Bubble Gum and Cheese Cake. Assorted flavour options are available on some models.',
      'Order on WhatsApp with your address in Gurgaon. We confirm price, flavour availability and delivery time, and deliver across Gurugram. Cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you sell AAOK vapes in Gurgaon?',
        a: 'Yes. We sell original AAOK 15000, 60000, ABAC 80000 and 90000 disposable vapes with delivery across Gurgaon (Gurugram).',
      },
      {
        q: 'Which AAOK has the most puffs?',
        a: 'The AAOK 90000 is the highest puff model we list. The ABAC 80000 and AAOK 60000 are the next options.',
      },
    ],
    keywords: ['aaok vape gurgaon', 'aaok 90000 gurgaon', 'aaok 80000 gurgaon', 'aaok vape gurugram', 'aaok 90000 puffs', 'aaok 60000 puffs', 'aaok 90k', 'vape 90000 puffs'],
    whatsapp: 'Hi, I want to order an AAOK vape in Gurgaon.',
    related: ['elf-bar-gurgaon', 'iget-vape-gurgaon', 'disposable-vape-gurgaon'],
  },
  {
    slug: 'iget-vape-gurgaon',
    metaTitle: 'IGET Vape Gurgaon | IGET MOVE B50000 Delivery',
    description:
      'Buy the original IGET MOVE B50000 vape in Gurgaon (Gurugram): dual flavour, 50,000 puffs. Price shown, fast delivery, COD & UPI. Order on WhatsApp.',
    pill: 'IGET in Gurgaon',
    h1: 'IGET Vape',
    h1Span: 'Gurgaon',
    lead: 'Order the original IGET MOVE B50000 dual-flavour vape in Gurgaon. We deliver across Gurugram, with cash on delivery and UPI available.',
    category: 'IGET VAPE',
    productsHeading: 'IGET Vape in Gurgaon',
    panelTitle: 'IGET Vape in Gurgaon – IGET MOVE B50000',
    panel: [
      'The IGET MOVE B50000 is a dual-flavour disposable vape with up to 50,000 puffs. We stock it in Grape Ice and Blackcurrant and deliver across Gurgaon.',
      'Order on WhatsApp with your address, and we confirm stock, price and delivery time before dispatch. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy an IGET vape in Gurgaon?',
        a: 'Order the IGET MOVE B50000 from Vape Shop Gurugram on WhatsApp and get delivery across Gurgaon (Gurugram).',
      },
      {
        q: 'How many puffs does the IGET MOVE B50000 have?',
        a: 'It is rated for up to 50,000 puffs and has two flavours in one device.',
      },
    ],
    keywords: ['iget vape gurgaon', 'iget move b50000 gurgaon', 'iget vape price gurgaon', 'iget vape gurugram'],
    whatsapp: 'Hi, I want to order an IGET vape in Gurgaon.',
    related: ['elf-bar-gurgaon', 'aaok-vape-gurgaon', 'disposable-vape-gurgaon'],
  },
  {
    slug: 'vape-kit-gurgaon',
    metaTitle: 'Vape Kit Gurgaon | VOOPOO Drag & Argus Pod Kits',
    description:
      'Buy vape kits and pod kits in Gurgaon: VOOPOO Drag, Argus, Uwell Caliburn, coils and pods. Original, fast delivery, COD & UPI.',
    pill: 'Vape kits & pods',
    h1: 'Vape Kit',
    h1Span: 'Gurgaon',
    lead: 'Shop refillable vape kits, pod systems, coils and pods in Gurgaon. VOOPOO Drag and Argus, Uwell Caliburn and more, delivered across Gurugram.',
    category: 'VAPE KITS',
    productsHeading: 'Vape Kits, Pods & Coils in Gurgaon',
    panelTitle: 'Pod Vape & Vape Kits in Gurgaon',
    panel: [
      'If you prefer a refillable device to a disposable, we stock vape kits and pods in Gurgaon: VOOPOO Drag 5, Drag 6 and Drag Sub-Ohm kits, VOOPOO Argus A and Argus G3 pod kits, Uwell Caliburn pods, plus replacement coils and empty cartridges.',
      'Message us on WhatsApp if you need help choosing between a pod kit and a sub-ohm kit. We confirm stock and delivery to your address in Gurgaon. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a vape kit in Gurgaon?',
        a: 'Order VOOPOO and Uwell vape kits, pods and coils from Vape Shop Gurugram on WhatsApp and get delivery across Gurgaon.',
      },
      {
        q: 'Do you sell replacement coils and pods?',
        a: 'Yes. We stock VOOPOO PnP coils, Argus pods and Uwell Caliburn pods. Message us to check the current stock.',
      },
    ],
    keywords: ['vape kit gurgaon', 'vape kits', 'pod vape gurgaon', 'voopoo gurgaon', 'voopoo drag gurgaon', 'uwell caliburn gurgaon', 'argus g3', 'voopoo argus g3', 'argus a pod kit', 'empty pod'],
    whatsapp: 'Hi, I want to order a vape kit in Gurgaon.',
    related: ['disposable-vape-gurgaon', 'vape-price-gurgaon', 'vape-shop-gurgaon'],
  },
  {
    slug: 'disposable-vape-gurgaon',
    metaTitle: 'Disposable Vape Gurgaon | 6000 to 90000 Puffs Delivery',
    description:
      'Buy disposable vapes in Gurgaon: Elf Bar, AAOK and IGET from 6,000 to 90,000 puffs. Fruity, ice & dessert flavours. Original, COD & UPI.',
    pill: 'Disposable vapes',
    h1: 'Disposable Vape',
    h1Span: 'Gurgaon',
    lead: 'Shop original disposable vapes in Gurgaon from 6,000 up to 90,000 puffs. Elf Bar, AAOK and IGET in fruity, ice and dessert flavours, delivered across Gurugram.',
    category: null,
    productsHeading: 'Disposable Vapes in Gurgaon',
    panelTitle: 'Disposable Vapes in Gurgaon – Brands, Puffs & Flavours',
    panel: [
      'Disposable vapes need no refilling or charging setup. You just use them and replace them. In Gurgaon we offer Elf Bar (6,000 to 40,000 puffs), AAOK (15,000 to 90,000 puffs) and the IGET MOVE B50000, in fruity, ice and dessert flavours.',
      'See our full range on the shop page, or browse the flavour guide to pick one. Order on WhatsApp with your address and we confirm price, stock and delivery time. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Where can I buy a disposable vape in Gurgaon?',
        a: 'Order original disposable vapes from Vape Shop Gurugram on WhatsApp and get delivery across Gurgaon (Gurugram).',
      },
      {
        q: 'Which disposable vape has the most puffs?',
        a: 'AAOK 90000 is the highest puff device we list, followed by AAOK ABAC 80000 and the IGET MOVE B50000.',
      },
    ],
    keywords: ['disposable vape gurgaon', 'disposable vapes gurugram', 'buy disposable vape gurgaon', 'vape flavours gurgaon'],
    whatsapp: 'Hi, I want to order a disposable vape in Gurgaon.',
    related: ['elf-bar-gurgaon', 'aaok-vape-gurgaon', 'vape-price-gurgaon'],
  },
  {
    slug: 'vape-price-gurgaon',
    metaTitle: 'Vape Price in Gurgaon | Elf Bar, AAOK, IGET Price List',
    description:
      'Vape price list for Gurgaon: Elf Bar, AAOK, IGET, VOOPOO kits and TEREA with the current price range for each. Fast delivery, COD & UPI.',
    pill: 'Price list',
    h1: 'Vape Price in',
    h1Span: 'Gurgaon',
    lead: 'See what vapes cost in Gurgaon. The price range for each brand below is calculated from our live product list. Open a product for the exact price.',
    category: null,
    priceTable: true,
    productsHeading: 'Vapes with Prices',
    panelTitle: 'Vape Price List in Gurgaon',
    panel: [
      'Vape prices in Gurgaon depend on the brand, the puff count and the flavour. The table above shows the lowest and highest price for each brand we sell, and every product card below shows its exact price.',
      'Prices can change, so confirm the price and stock on WhatsApp when you order. We deliver across Gurgaon (Gurugram), and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the price of a vape in Gurgaon?',
        a: 'It depends on the brand and model. See the price range for each brand on this page, and the exact price on each product card.',
      },
      {
        q: 'Do prices include delivery?',
        a: 'Message us your address on WhatsApp and we confirm the final amount, including any delivery charge, before you order.',
      },
    ],
    keywords: ['vape price gurgaon', 'vape price in gurgaon', 'elf bar price gurgaon', 'elf bar ep8000 price', 'iget vape price', 'argus g3 price', 'vape price list gurugram', 'disposable vape price gurgaon'],
    whatsapp: 'Hi, can you share the vape price list for Gurgaon?',
    related: ['cheap-vape-gurgaon', 'disposable-vape-gurgaon', 'elf-bar-gurgaon', 'vape-shop-gurgaon'],
  },
  {
    slug: 'vape-shop-open-now-gurgaon',
    metaTitle: 'Vape Shop Open Now Gurgaon | 24/7 Vape Delivery',
    description:
      'Vape shop open now in Gurgaon (Gurugram): order 24/7 on WhatsApp for late-night vape delivery. Original Elf Bar, AAOK, IGET & VOOPOO, COD & UPI.',
    pill: 'Open 24/7 on WhatsApp',
    h1: 'Vape Shop Open Now',
    h1Span: 'Gurgaon',
    lead: 'Need a vape right now in Gurgaon? Message us on WhatsApp at any hour. We take orders 24/7, and delivery timing at night depends on the area.',
    category: null,
    productsHeading: 'Order Now in Gurgaon',
    panelTitle: 'Late Night Vape Delivery in Gurgaon',
    panel: [
      'Our WhatsApp line is open 24/7. If you search for a vape shop open now in Gurgaon, send us a message with the product and your address, and we confirm stock and the delivery time.',
      'At night, delivery time can vary by area, so we confirm it before dispatch. We deliver across Gurugram, including Cyber City, Golf Course Road, Sohna Road and MG Road. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Is there a vape shop open now in Gurgaon?',
        a: 'Yes. Our WhatsApp line is open 24/7. Send us your order and address, and we confirm stock and delivery time.',
      },
      {
        q: 'Do you deliver vapes at night in Gurgaon?',
        a: 'We take orders at any hour. Night delivery depends on the area, so we confirm the time on WhatsApp before dispatching your order.',
      },
    ],
    keywords: ['vape shop open now gurgaon', '24 hour vape shop gurgaon', 'late night vape delivery gurgaon', 'vape shop near me open now', 'vape store near me now', 'vape near me open now'],
    whatsapp: 'Hi, I want to order a vape in Gurgaon right now.',
    related: ['vape-shop-gurgaon', 'online-vape-delivery-gurgaon', 'disposable-vape-gurgaon'],
  },
  {
    slug: 'vape-delivery-delhi',
    metaTitle: 'Vape Delivery Delhi | Order Vapes on WhatsApp',
    description:
      'Vape delivery in Delhi: order original Elf Bar, AAOK, IGET & VOOPOO vapes on WhatsApp. Send your location to confirm delivery time. COD & UPI.',
    pill: 'Delhi',
    h1: 'Vape Delivery',
    h1Span: 'Delhi',
    lead: 'Want a vape delivered in Delhi? Order original disposable vapes, pods and vape kits from Vape Shop Gurugram on WhatsApp. Send your location and we will confirm delivery to your part of Delhi and the time it takes.',
    category: null,
    productsHeading: 'Popular Vapes for Delhi',
    panelTitle: 'Vape Delivery in Delhi – Disposable Vapes, Pods & Kits',
    panel: [
      'Vape Shop Gurugram is based in Gurugram and also takes orders from Delhi. Delivery time and availability depend on your exact address, so we confirm both on WhatsApp before dispatch. There is no obligation, just message us with your location.',
      'You can order Elf Bar disposables, AAOK devices up to 90,000 puffs, IGET MOVE B50000, VOOPOO vape kits, Uwell pods and TEREA sticks. All products are original, and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'Do you deliver vapes in Delhi?',
        a: 'We take orders from Delhi on WhatsApp. Delivery depends on your exact address, so send your location and we will confirm if we can deliver and the delivery time.',
      },
      {
        q: 'Which parts of Delhi can you reach fastest?',
        a: 'Areas close to Gurugram are usually quickest. We confirm the time for your address on WhatsApp.',
      },
    ],
    keywords: ['vape delivery delhi', 'vape shop delhi', 'online vape delivery delhi', 'buy vape online delhi'],
    whatsapp: 'Hi, I want to order a vape in Delhi. Can you deliver to my location?',
    related: ['vape-shop-delhi-ncr', 'vape-delivery-noida', 'vape-delivery-faridabad'],
  },

  {
    slug: 'order-vape-whatsapp-gurgaon',
    metaTitle: 'Order Vape on WhatsApp Gurgaon | Vape Order in 30-40 Min',
    description:
      'Order vape on WhatsApp in Gurgaon (Gurugram): pick a product, send your address, get fast delivery. Original Elf Bar, AAOK, IGET, COD & UPI.',
    pill: 'WhatsApp ordering',
    h1: 'Order Vape on WhatsApp',
    h1Span: 'Gurgaon',
    lead: 'No app, no sign-up. To order a vape in Gurgaon, pick a product, tap "Buy on WhatsApp" and send your address. We confirm and deliver across Gurugram.',
    category: null,
    productsHeading: 'Pick a Product and Order on WhatsApp',
    panelTitle: 'How to Order a Vape on WhatsApp in Gurgaon',
    panel: [
      'Ordering a vape on WhatsApp takes a minute. Open a product, tap "Buy on WhatsApp" and a ready message with the product name and price opens in WhatsApp. Add your address and send it. We reply to confirm stock, the final amount and the delivery time.',
      'The same works for a vape order from anywhere in Gurgaon (Gurugram): Cyber City, Golf Course Road, Sohna Road, MG Road, the DLF phases and every sector. Pay by cash on delivery or UPI. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'How do I order a vape on WhatsApp?',
        a: 'Choose a product on the website and tap "Buy on WhatsApp". Send the pre-filled message with your delivery address, and we confirm stock, price and delivery time.',
      },
      {
        q: 'What is the WhatsApp number for vape orders in Gurgaon?',
        a: 'Our WhatsApp number is +91 98282 75698. We take orders 24/7.',
      },
      {
        q: 'Do I need to pay in advance?',
        a: 'Cash on delivery and UPI are available. We confirm the payment method when we confirm your order.',
      },
    ],
    keywords: ['whatsapp vape', 'vape whatsapp', 'vape order', 'order vape online gurgaon', 'vape order online'],
    whatsapp: 'Hi, I want to order a vape in Gurgaon.',
    related: ['online-vape-delivery-gurgaon', 'vape-shop-gurgaon', 'vape-price-gurgaon'],
  },
  {
    slug: 'cheap-vape-gurgaon',
    metaTitle: 'Cheap Vape Gurgaon | Vapes Under Rs. 2,000 with Delivery',
    description:
      'Budget vapes in Gurgaon (Gurugram): every vape under Rs. 2,000, cheapest first. Original Elf Bar and AAOK, fast delivery, COD & UPI.',
    pill: 'Budget vapes',
    h1: 'Cheap Vape',
    h1Span: 'Gurgaon',
    lead: 'Looking for a cheap vape in Gurgaon? These are all our original vapes under Rs. 2,000, listed cheapest first. Order on WhatsApp for delivery across Gurugram.',
    category: null,
    maxPrice: 2000,
    productsHeading: 'Vapes Under Rs. 2,000',
    panelTitle: 'Budget Vapes in Gurgaon – Best Value Under Rs. 2,000',
    panel: [
      'A lower price should not mean a copy. Every vape on this page is original, with the cheapest options first. Elf Bar TE6000 and EP8000 are among our lowest-priced disposables, and AAOK 15000 is an option if you want a different brand.',
      'Prices on this page come from our live product list, so they stay up to date. Confirm the final amount on WhatsApp when you order. We deliver across Gurgaon (Gurugram), and cash on delivery and UPI are available. For adult users (18+) only.',
    ],
    faqs: [
      {
        q: 'What is the cheapest vape in Gurgaon?',
        a: 'The cheapest vapes we sell are listed first on this page. Prices come from our live product list.',
      },
      {
        q: 'Are cheap vapes original?',
        a: 'Yes. We only sell 100% authentic products. Most devices carry an original QR code you can verify.',
      },
    ],
    keywords: ['cheap vape gurgaon', 'vape under 2000', 'vape under 1800', 'budget vape gurgaon', 'cheap vapes near me'],
    whatsapp: 'Hi, I want a budget vape in Gurgaon.',
    related: ['vape-price-gurgaon', 'elf-bar-gurgaon', 'disposable-vape-gurgaon'],
  },
];

export const getLanding = (slug) => landings.find((l) => l.slug === slug);
