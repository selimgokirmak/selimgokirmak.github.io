/**
 * skython — scraper catalog data
 * Single source of truth for all scraper cards and detail pages.
 * Add new scrapers here; the homepage catalog and related-scrapers
 * sections will pick them up automatically.
 */

window.SKYTHON_SCRAPERS = [
  {
    id: 'exhibitor-list-scraper',
    slug: 'exhibitor-list-scraper',
    name: 'Exhibitor List Scraper — Global Exhibition & Trade Shows',
    shortName: 'Exhibitor List Scraper',
    platform: 'Global / 30+ platforms',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: "Extract structured exhibitor data from 30+ exhibition, trade fair, and event platforms worldwide.",
    exampleOutput: {
      "exhibitor_profile_url": "https://tbse26.mapyourshow.com/8_0/exhibitor/exhibitor-details.cfm?exhid=954486",
      "company_name": "AIT Austrian Institute of Technology",
      "company_address": "Giefinggasse 4, Vienna, 1210, Austria",
      "company_country": "Austria",
      "company_phone": "+43 50550 0",
      "company_website": "http://www.ait.ac.at/en/battery",
      "social_url_linkedin": "https://www.linkedin.com/company/austrian-institute-of-technology/",
      "social_url_facebook": "https://www.facebook.com/AIT-Austrian-Institute-of-Technology-GmbH-115305098549727/",
      "social_url_instagram": "https://www.instagram.com/aittomorrow2day/",
      "social_url_twitter": "https://x.com/aittomorrow2day",
      "description": "The AIT Austrian Institute of Technology is Austria's largest research and technology...",
      "hall_stands": "3-F66",
      "hall_stands_sizes": [
        {
          "booth_title": "3-F66",
          "area": "24",
          "height": 637.41,
          "width": 458.68
        }
      ],
      "contact_persons": [
        {
          "name": "Katja Fröhlich",
          "email": "katja.froeh***@ait.ac.at",
          "phone": "+43 664 620****",
          "title": "Dipl.-Ing., Dr.techn., BSc.",
          "linkedin": "https://www.linkedin.com/in/katja-fr%C3%B6hlich-9b56877a/"
        }
      ],
      "product_categories": [
        "Battery Components",
        "Battery Materials",
        "Component Manufacturing",
        "Prototyping",
        "Recycling",
        "Research & Development (R&D)"
      ]
    },
    events: [],
    apifyUrl: 'https://apify.com/skython/exhibitor-list-scraper',
    related: ['map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper', 'messe-duesseldorf-exhibitor-list-scraper']
  },
  {
    id: 'map-your-show-exhibitor-list-scraper',
    slug: 'map-your-show-exhibitor-list-scraper',
    name: 'Map Your Show Exhibitor List Scraper',
    shortName: 'Map Your Show Exhibitor List Scraper',
    platform: 'Map Your Show',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from any Map Your Show event.',
    exampleOutput: {
      "exhibitor_profile_url": "https://tbse26.mapyourshow.com/8_0/exhibitor/exhibitor-details.cfm?exhid=954486",
      "company_name": "AIT Austrian Institute of Technology",
      "company_address": "Giefinggasse 4, Vienna, 1210, Austria",
      "company_country": "Austria",
      "company_phone": "+43 50550 0",
      "company_website": "http://www.ait.ac.at/en/battery",
      "social_url_linkedin": "https://www.linkedin.com/company/austrian-institute-of-technology/",
      "social_url_facebook": "https://www.facebook.com/AIT-Austrian-Institute-of-Technology-GmbH-115305098549727/",
      "social_url_instagram": "https://www.instagram.com/aittomorrow2day/",
      "social_url_twitter": "https://x.com/aittomorrow2day",
      "description": "The AIT Austrian Institute of Technology is Austria's largest research and technology...",
      "hall_stands": "3-F66",
      "hall_stands_sizes": [
        {
          "booth_title": "3-F66",
          "area": "24",
          "height": 637.41,
          "width": 458.68
        }
      ],
      "contact_persons": [
        {
          "name": "Katja Fröhlich",
          "email": "katja.froeh***@ait.ac.at",
          "phone": "+43 664 620****",
          "title": "Dipl.-Ing., Dr.techn., BSc.",
          "linkedin": "https://www.linkedin.com/in/katja-fr%C3%B6hlich-9b56877a/"
        }
      ],
      "product_categories": [
        "Battery Components",
        "Battery Materials",
        "Component Manufacturing",
        "Prototyping",
        "Recycling",
        "Research & Development (R&D)"
      ]
    },
    events: [{name: 'Global Produce & Floral Show 2026', url: 'https://26conv.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://26conv.mapyourshow.com'}, {name: 'Chicago Dental Society Midwinter Meeting 2027', url: 'https://27mwm.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://27mwm.mapyourshow.com'}, {name: 'AACR Annual Meeting 2027', url: 'https://aacr27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aacr27.mapyourshow.com'}, {name: 'AAPEX 2026', url: 'https://aapex2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aapex2026.mapyourshow.com'}, {name: 'ABC Kids Expo 2026', url: 'https://abckids2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://abckids2026.mapyourshow.com'}, {name: 'ACT Expo 2026', url: 'https://actexpo2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://actexpo2026.mapyourshow.com'}, {name: 'ACT Expo 2027', url: 'https://actexpo2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://actexpo2027.mapyourshow.com'}, {name: 'MD&M Midwest 2026', url: 'https://admmn26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://admmn26.mapyourshow.com'}, {name: 'AHR EXPO 2026', url: 'https://ahr26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ahr26.mapyourshow.com'}, {name: 'AHR EXPO 2027', url: 'https://ahr27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ahr27.mapyourshow.com'}, {name: 'AIA Conference on Architecture and Design 2026', url: 'https://aia26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aia26.mapyourshow.com'}, {name: 'AIA Conference on Architecture and Design 2027', url: 'https://aia27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aia27.mapyourshow.com'}, {name: 'AOC 2026', url: 'https://aocus26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aocus26.mapyourshow.com'}, {name: 'AONL 2027 Chicago', url: 'https://aonl27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aonl27.mapyourshow.com'}, {name: 'AORN Expo 2027', url: 'https://aorn27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aorn27.mapyourshow.com'}, {name: 'APA Annual Meeting 2026', url: 'https://apa26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://apa26.mapyourshow.com'}, {name: 'APEX EXPO 2027', url: 'https://apexexpo27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://apexexpo27.mapyourshow.com'}, {name: 'American Society of Cataract & Refractive Surgery Annual Meeting 2027', url: 'https://ascrsasoa27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ascrsasoa27.mapyourshow.com'}, {name: 'ASHA Convention 2026', url: 'https://asha26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://asha26.mapyourshow.com'}, {name: 'Automate 2026', url: 'https://automate26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://automate26.mapyourshow.com'}, {name: 'Automate 2027', url: 'https://automate27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://automate27.mapyourshow.com'}, {name: 'AWS re:Invent 2026', url: 'https://awsreinvent2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://awsreinvent2026.mapyourshow.com'}, {name: "NRF 2027: Retail's Big Show", url: 'https://bigshow27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://bigshow27.mapyourshow.com'}, {name: 'CAMEX 2026', url: 'https://camex26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://camex26.mapyourshow.com'}, {name: 'CAMEX 2027', url: 'https://camex27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://camex27.mapyourshow.com'}, {name: 'CAMX 2026', url: 'https://camx2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://camx2026.mapyourshow.com'}, {name: 'Craft Brewers Conference & BrewExpo America 2027', url: 'https://cbc2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cbc2027.mapyourshow.com'}, {name: 'Carbon Capture Canada 2026', url: 'https://cccanada2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cccanada2026.mapyourshow.com'}, {name: 'CDA Presents in Anaheim 2026', url: 'https://cda26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cda26.mapyourshow.com'}, {name: 'CDA Presents in Anaheim 2027', url: 'https://cda27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cda27.mapyourshow.com'}, {name: 'CES 2027', url: 'https://ces27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ces27.mapyourshow.com'}, {name: 'CIM CONNECT 2026', url: 'https://cim2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cim2026.mapyourshow.com'}, {name: 'CIM CONNECT 2027', url: 'https://cim2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cim2027.mapyourshow.com'}, {name: 'The Clean Show 2027', url: 'https://clean2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://clean2027.mapyourshow.com'}, {name: 'Coffee Fest Chicago 2026', url: 'https://cofchi0626.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cofchi0626.mapyourshow.com'}, {name: 'Coffee Fest Dallas Fort Worth 2026', url: 'https://cofdfw1026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cofdfw1026.mapyourshow.com'}, {name: 'Coffee Fest Los Angeles 2026', url: 'https://coflos0826.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://coflos0826.mapyourshow.com'}, {name: 'Coffee Fest New York 2027', url: 'https://cofny0327.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cofny0327.mapyourshow.com'}, {name: 'National Comp 2026', url: 'https://comp2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://comp2026.mapyourshow.com'}, {name: 'CLEANPOWER 2026', url: 'https://cp26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cp26.mapyourshow.com'}, {name: 'CLEANPOWER 2027', url: 'https://cp27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cp27.mapyourshow.com'}, {name: 'Cultivate 2026', url: 'https://cultivate26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cultivate26.mapyourshow.com'}, {name: 'Cultivate 2027', url: 'https://cultivate27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://cultivate27.mapyourshow.com'}, {name: 'Southeast Design-2-Part Show 2026', url: 'https://d2pgv26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://d2pgv26.mapyourshow.com'}, {name: 'Greater New England Design-2-Part Show 2026', url: 'https://d2pma26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://d2pma26.mapyourshow.com'}, {name: 'DesignCon 2027', url: 'https://dcon27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dcon27.mapyourshow.com'}, {name: 'Digestive Disease Week 2026', url: 'https://ddw26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ddw26.mapyourshow.com'}, {name: 'Digestive Disease Week 2027', url: 'https://ddw27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ddw27.mapyourshow.com'}, {name: 'DEMA Show 2026', url: 'https://dema26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dema26.mapyourshow.com'}, {name: 'CONEXPO-CON/AGG 2026', url: 'https://directory.conexpoconagg.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://directory.conexpoconagg.com'}, {name: 'International Manufacturing Technology Show 2026', url: 'https://directory.imts.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://directory.imts.com'}, {name: 'National Restaurant Association Show 2026', url: 'https://directory.nationalrestaurantshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://directory.nationalrestaurantshow.com'}, {name: 'National Restaurant Association Show 2027', url: 'https://restaurant27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://restaurant27.mapyourshow.com'}, {name: 'DTECH 2026', url: 'https://dt2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dt2026.mapyourshow.com'}, {name: 'DTECH 2027', url: 'https://dt2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dt2027.mapyourshow.com'}, {name: 'Display Week 2026', url: 'https://dw2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dw2026.mapyourshow.com'}, {name: 'Display Week 2027', url: 'https://dw2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://dw2027.mapyourshow.com'}, {name: 'EATS 2027', url: 'https://eats27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://eats27.mapyourshow.com'}, {name: 'EXPO PACK México 2026', url: 'https://epm2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://epm2026.mapyourshow.com'}, {name: 'Equip Exposition 2026', url: 'https://equipexpo26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://equipexpo26.mapyourshow.com'}, {name: 'Electricity Transformation Canada 2026', url: 'https://etc2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://etc2026.mapyourshow.com'}, {name: 'EUROPEAN ROTORS 2026', url: 'https://europeanrotors2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://europeanrotors2026.mapyourshow.com'}, {name: 'CES Tech 2027', url: 'https://exhibitors.ces.tech/8_0/explore/exhibitor-gallery.cfm', domain: 'https://exhibitors.ces.tech'}, {name: 'FDIC International 2026', url: 'https://fdic2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://fdic2026.mapyourshow.com'}, {name: 'FDIC International 2027', url: 'https://fdic2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://fdic2027.mapyourshow.com'}, {name: 'F&B 2026', url: 'https://fnb2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://fnb2026.mapyourshow.com'}, {name: 'Food Northwest Process & Packaging Expo 2027', url: 'https://fnwppe27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://fnwppe27.mapyourshow.com'}, {name: 'Great American Outdoor Show 2027', url: 'https://gaos2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://gaos2027.mapyourshow.com'}, {name: 'ISSA Show North America 2026', url: 'https://ge26issa.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge26issa.mapyourshow.com'}, {name: 'PSP/Deck Expo 2026', url: 'https://ge26psp.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge26psp.mapyourshow.com'}, {name: 'International Roofing Expo 2027', url: 'https://ge27ire.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27ire.mapyourshow.com'}, {name: 'Inside Self-Storage World Expo 2026', url: 'https://ge26iss.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge26iss.mapyourshow.com'}, {name: 'Inside Self-Storage World Expo 2027', url: 'https://ge27iss.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27iss.mapyourshow.com'}, {name: 'JLC LIVE New England 2026', url: 'https://ge26jlcne.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge26jlcne.mapyourshow.com'}, {name: 'JLC LIVE New England 2027', url: 'https://ge27jlcne.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27jlcne.mapyourshow.com'}, {name: 'tise 2026', url: 'https://ge26tise.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge26tise.mapyourshow.com'}, {name: 'tise 2027', url: 'https://ge27tise.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27tise.mapyourshow.com'}, {name: 'World of Concrete 2027', url: 'https://ge27woc.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27woc.mapyourshow.com'}, {name: 'WWETT Show 2027', url: 'https://ge27wwett.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ge27wwett.mapyourshow.com'}, {name: 'Global Pet Expo 2027', url: 'https://globalpetexpo27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://globalpetexpo27.mapyourshow.com'}, {name: 'Global Security Exchange 2026', url: 'https://gsx26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://gsx26.mapyourshow.com'}, {name: 'HLTH Europe 2026', url: 'https://heu26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://heu26.mapyourshow.com'}, {name: 'HLTH Europe 2027', url: 'https://heu27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://heu27.mapyourshow.com'}, {name: 'HIMSS 2026', url: 'https://himss26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://himss26.mapyourshow.com'}, {name: 'HIMSS 2027', url: 'https://himss27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://himss27.mapyourshow.com'}, {name: 'HLTH 2026', url: 'https://hlth2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://hlth2026.mapyourshow.com'}, {name: 'IAAPA Expo 2026', url: 'https://iaapaexpo26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iaapaexpo26.mapyourshow.com'}, {name: 'IAAPA Expo Europe 2026', url: 'https://iaapaexpoeurope26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iaapaexpoeurope26.mapyourshow.com'}, {name: 'IACP 2026', url: 'https://iacp2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iacp2026.mapyourshow.com'}, {name: 'IBC 2026', url: 'https://directory.ibc.org/8_0/explore/exhibitor-gallery.cfm', domain: 'https://directory.ibc.org'}, {name: 'IBEX 2026', url: 'https://ibex26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ibex26.mapyourshow.com'}, {name: 'InfoComm Asia 2026', url: 'https://ica2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ica2026.mapyourshow.com'}, {name: 'InfoComm Asia 2027', url: 'https://ica2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ica2027.mapyourshow.com'}, {name: 'ICAST 2026', url: 'https://icast2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://icast2026.mapyourshow.com'}, {name: 'IDWeek 2026', url: 'https://idweek2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://idweek2026.mapyourshow.com'}, {name: 'IEEE IEDM 2026', url: 'https://iedm26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iedm26.mapyourshow.com'}, {name: 'IFT FIRST 2026', url: 'https://ift26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ift26.mapyourshow.com'}, {name: 'IFT FIRST 2027', url: 'https://ift27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ift27.mapyourshow.com'}, {name: 'MD&M South 2026', url: 'https://imesouth26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://imesouth26.mapyourshow.com'}, {name: 'InfoComm 2026', url: 'https://infocomm26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://infocomm26.mapyourshow.com'}, {name: 'InfoComm 2027', url: 'https://infocomm27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://infocomm27.mapyourshow.com'}, {name: 'IPPE 2027', url: 'https://ippe27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ippe27.mapyourshow.com'}, {name: 'Irrigation Show 2026', url: 'https://irrigation2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://irrigation2026.mapyourshow.com'}, {name: 'ISA SIGN EXPO 2027', url: 'https://isasignexpo2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://isasignexpo2027.mapyourshow.com'}, {name: 'ISE 2026', url: 'https://ise2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ise2026.mapyourshow.com'}, {name: 'ISE 2027', url: 'https://ise2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ise2027.mapyourshow.com'}, {name: 'ISE EXPO 2026', url: 'https://iseexpo26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iseexpo26.mapyourshow.com'}, {name: 'The NGA Show 2027', url: 'https://ngas27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ngas27.mapyourshow.com'}, {name: 'International Woodworking Fair 2026', url: 'https://iwf26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iwf26.mapyourshow.com'}, {name: 'ICSC LAS VEGAS 2026', url: 'https://lasvegas2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://lasvegas2026.mapyourshow.com'}, {name: 'Licensing Expo 2027', url: 'https://licensing27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://licensing27.mapyourshow.com'}, {name: 'MDM West 2026', url: 'https://mdmwest26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://mdmwest26.mapyourshow.com'}, {name: 'MDM West 2027', url: 'https://mdmwest27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://mdmwest27.mapyourshow.com'}, {name: 'MEDevice Boston 2026', url: 'https://medbos26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://medbos26.mapyourshow.com'}, {name: 'MEDevice Silicon Valley 2026', url: 'https://medsv26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://medsv26.mapyourshow.com'}, {name: 'The MedTech Conference 2026', url: 'https://medtech26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://medtech26.mapyourshow.com'}, {name: 'ADM Montreal 2026', url: 'https://mont26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://mont26.mapyourshow.com'}, {name: 'MODEX 2026', url: 'https://mx2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://mx2026.mapyourshow.com'}, {name: 'NAB Show 2026', url: 'https://nab26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nab26.mapyourshow.com'}, {name: 'NAB Show 2027', url: 'https://nab27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nab27.mapyourshow.com'}, {name: 'NAB Show New York 2026', url: 'https://nabny26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nabny26.mapyourshow.com'}, {name: 'NACS 2026', url: 'https://nacs26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nacs26.mapyourshow.com'}, {name: 'NADA SHOW 2026', url: 'https://nada2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nada2026.mapyourshow.com'}, {name: 'NAFA 2027 Institute & Expo', url: 'https://nafa27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nafa27.mapyourshow.com'}, {name: 'The NAMA Show 2027', url: 'https://nama27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nama27.mapyourshow.com'}, {name: 'The NAMM Show 2026', url: 'https://namm26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://namm26.mapyourshow.com'}, {name: 'The NAMM Show 2027', url: 'https://namm27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://namm27.mapyourshow.com'}, {name: 'NAR NXT 2026', url: 'https://narnxt26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://narnxt26.mapyourshow.com'}, {name: 'NATDA Trailer Show 2026', url: 'https://natda26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://natda26.mapyourshow.com'}, {name: 'The NGA Show 2026', url: 'https://ngas26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ngas26.mapyourshow.com'}, {name: 'NPE2027 The Plastics Show', url: 'https://npe2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://npe2027.mapyourshow.com'}, {name: "NYSCC Suppliers' Day 2027", url: 'https://nysccsd27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://nysccsd27.mapyourshow.com'}, {name: 'OFC 2026', url: 'https://ofc26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ofc26.mapyourshow.com'}, {name: 'OFC 2027', url: 'https://ofc27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ofc27.mapyourshow.com'}, {name: 'PACK EXPO East 2026', url: 'https://packeast26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://packeast26.mapyourshow.com'}, {name: 'PACK EXPO International 2026', url: 'https://packexpo26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://packexpo26.mapyourshow.com'}, {name: 'Nacha Payments 2027', url: 'https://payments2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://payments2027.mapyourshow.com'}, {name: 'POWERGEN 2026', url: 'https://pg2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://pg2026.mapyourshow.com'}, {name: 'POWERGEN 2027', url: 'https://pg2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://pg2027.mapyourshow.com'}, {name: 'ProMat 2027', url: 'https://pm2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://pm2027.mapyourshow.com'}, {name: 'The PPAI Expo 2027', url: 'https://ppaiexpo27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ppaiexpo27.mapyourshow.com'}, {name: 'Performance Racing Industry 2026', url: 'https://pri2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://pri2026.mapyourshow.com'}, {name: 'PRINTING United Expo 2026', url: 'https://pru26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://pru26.mapyourshow.com'}, {name: 'RE+ 2026', url: 'https://re26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://re26.mapyourshow.com'}, {name: 'RSNA 2026', url: 'https://rsna2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://rsna2026.mapyourshow.com'}, {name: 'Sea Air Space 2027', url: 'https://sas27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sas27.mapyourshow.com'}, {name: 'SATELLITE and GovMilSpace 2027', url: 'https://satellite2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://satellite2027.mapyourshow.com'}, {name: 'NBAA Schedulers and Dispatchers Conference 2027', url: 'https://sdc2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sdc2027.mapyourshow.com'}, {name: 'SEMA Show 2026', url: 'https://sema26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sema26.mapyourshow.com'}, {name: 'Summer Fancy Food Show 2026', url: 'https://sff2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sff2026.mapyourshow.com'}, {name: 'Summer Fancy Food Show 2027', url: 'https://sff2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sff2027.mapyourshow.com'}, {name: 'SME Annual Conference & Expo 2027', url: 'https://sme27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sme27.mapyourshow.com'}, {name: 'SOF Week 2026', url: 'https://sofw26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sofw26.mapyourshow.com'}, {name: 'SpaceCom  Space Mobility 2026', url: 'https://spc26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://spc26.mapyourshow.com'}, {name: 'SpaceCom  Space Mobility 2027', url: 'https://spc27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://spc27.mapyourshow.com'}, {name: 'SPS Atlanta 2027', url: 'https://spsatlanta27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://spsatlanta27.mapyourshow.com'}, {name: 'Sweets & Snacks Expo 2026', url: 'https://sse26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sse26.mapyourshow.com'}, {name: 'Sweets & Snacks Expo 2027', url: 'https://sse27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://sse27.mapyourshow.com'}, {name: 'Seatrade Cruise Global 2026', url: 'https://stcglobal2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://stcglobal2026.mapyourshow.com'}, {name: 'Seatrade Cruise Global 2027', url: 'https://stcglobal2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://stcglobal2027.mapyourshow.com'}, {name: 'The Battery Show Europe 2026', url: 'https://tbse26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tbse26.mapyourshow.com'}, {name: 'The Battery Show Europe 2027', url: 'https://tbse27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tbse27.mapyourshow.com'}, {name: 'Battery Show North America 2026', url: 'https://tbsm26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tbsm26.mapyourshow.com'}, {name: 'Battery, EV & Energy Storage South 2027', url: 'https://tbss27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tbss27.mapyourshow.com'}, {name: 'Environmental Trade Fair and Conference 2026', url: 'https://tceq26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tceq26.mapyourshow.com'}, {name: 'TCI EXPO 2026', url: 'https://tci2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tci2026.mapyourshow.com'}, {name: 'IEEE  PES T&D Conference & Exposition 2026', url: 'https://td26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://td26.mapyourshow.com'}, {name: 'TDA Meeting 2026', url: 'https://tda2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tda2026.mapyourshow.com'}, {name: 'TDA Meeting 2027', url: 'https://tda2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tda2027.mapyourshow.com'}, {name: 'North American International Toy Fair 2026', url: 'https://tfny2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tfny2026.mapyourshow.com'}, {name: 'North American International Toy Fair 2027', url: 'https://tfny2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://tfny2027.mapyourshow.com'}, {name: 'TRANSACT 2027', url: 'https://transact27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://transact27.mapyourshow.com'}, {name: 'Textiles Recycling Expo USA 2026', url: 'https://treusa2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://treusa2026.mapyourshow.com'}, {name: 'Textiles Recycling Expo USA 2027', url: 'https://treusa2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://treusa2027.mapyourshow.com'}, {name: 'Techtextil North America 2026', url: 'https://ttnaw26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://ttnaw26.mapyourshow.com'}, {name: 'VERTICON 2026', url: 'https://verticon26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://verticon26.mapyourshow.com'}, {name: 'VERTICON 2027', url: 'https://verticon27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://verticon27.mapyourshow.com'}, {name: 'ViVE 2027', url: 'https://vive2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://vive2027.mapyourshow.com'}, {name: 'World Ag Expo 2027', url: 'https://wae27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://wae27.mapyourshow.com'}, {name: 'WEFTEC 2026', url: 'https://weftec26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://weftec26.mapyourshow.com'}, {name: 'Work Truck Week 2026', url: 'https://wtw26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://wtw26.mapyourshow.com'}, {name: 'Work Truck Week 2027', url: 'https://wtw27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://wtw27.mapyourshow.com'}, {name: 'Las Vegas Souvenir & Resort Gift Show 2026', url: 'https://lv1026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://lv1026.mapyourshow.com'}, {name: 'AgQuip 2026', url: 'https://aq26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aq26.mapyourshow.com'}, {name: 'APHA 2026', url: 'https://apha2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://apha2026.mapyourshow.com'}, {name: 'American Academy of Dermatology Annual Meeting 2027', url: 'https://aad2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aad2027.mapyourshow.com'}, {name: 'Farm Progress Show 2026', url: 'https://fps26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://fps26.mapyourshow.com'}, {name: "NRF 2026: Retail's Big Show Europe", url: 'https://aecopa26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aecopa26.mapyourshow.com'}, {name: 'GlassBuild America 2026', url: 'https://glassbuild2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://glassbuild2026.mapyourshow.com'}, {name: 'Texas Restaurant Show 2026', url: 'https://trs2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://trs2026.mapyourshow.com'}, {name: 'Texas Restaurant Show 2027', url: 'https://trs2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://trs2027.mapyourshow.com'}, {name: 'NAEC Annual Convention & Expo 2026', url: 'https://naec2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://naec2026.mapyourshow.com'}, {name: 'BIO International Convention 2026', url: 'https://bio2026.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://bio2026.mapyourshow.com'}, {name: 'BIO International Convention 2027', url: 'https://bio2027.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://bio2027.mapyourshow.com'}, {name: 'AEE World Energy Conference and Expo 2026', url: 'https://aeeworld26.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aeeworld26.mapyourshow.com'}, {name: 'Womenswear in Nevada Summer 2026', url: 'https://wwn0826.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://wwn0826.mapyourshow.com'}, {name: 'Womenswear in Nevada February 2026', url: 'https://wwin0226.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://wwin0226.mapyourshow.com'}, {name: 'AGA Operations Conference & Biennial Exhibition 2027', url: 'https://aga27.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://aga27.mapyourshow.com'}, {name: 'ISSA Cleaning & Hygiene Expo 2026', url: 'https://iche26issa.mapyourshow.com/8_0/explore/exhibitor-gallery.cfm', domain: 'https://iche26issa.mapyourshow.com'}],
    apifyUrl: 'https://apify.com/skython/map-your-show-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper', 'messe-duesseldorf-exhibitor-list-scraper']
  },
  {
    id: 'messe-duesseldorf-exhibitor-list-scraper',
    slug: 'messe-duesseldorf-exhibitor-list-scraper',
    name: 'Messe Düsseldorf Exhibitor List Scraper',
    shortName: 'Messe Düsseldorf Exhibitor List Scraper',
    platform: 'Messe Düsseldorf',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe Düsseldorf events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.caravan-salon.com/vis/v1/en/exhprofiles/KW4iyr6YRYKEB9X68R4k1g",
      "company_name": "Arnott Europe B.V.",
      "company_address": "Industrieweg 19, Waalwijk, 5145 PD, Netherlands",
      "company_country": "Netherlands",
      "company_phone": "+31 73 7850580",
      "company_email": "info@arnotteurope.com",
      "company_website": "https://www.arnotteurope.com/",
      "social_url_linkedin": "https://www.linkedin.com/company/arnott-suspension-europe/",
      "social_url_facebook": "https://www.facebook.com/ArnottSuspensionEU/",
      "social_url_instagram": "https://www.instagram.com/arnottsuspension/",
      "social_url_youtube": "https://www.youtube.com/@ArnottSuspension",
      "hall_stands": "Hall 13 / D32",
      "description": "The Trusted Strength of Air Helper Kits\nAnd Why Demand Keeps Growing...",
      "number_of_employees": "100-499",
      "foundation": "1989",
      "product_categories": [
        {
          "title": "Vehicle parts / Chassis units / Axles / Trailer equipment",
          "subcategories": [
            {
              "title": "Suspension systems / Parts",
              "subcategories": null
            }
          ]
        }
      ],
      "contact_persons": [
        {
          "name": "Danny Brink",
          "email": "danny.****@arnotteurope.com",
          "phone": "+49 170 55 30 ***",
          "position": "Business Development Manager",
          "linkedin": "https://www.linkedin.com/company/arnott-suspension-europe",
          "facebook": "https://www.facebook.com/ArnottSuspensionEU/",
          "instagram": "https://www.instagram.com/arnottsuspension",
          "youtube": "https://www.youtube.com/@ArnottSuspension"
        }
      ]
    },
    events: [{name: 'A+A 2025', url: 'https://www.aplusa-online.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.aplusa-online.com'}, {name: 'Beauty Duesseldorf 2026', url: 'https://www.beauty-duesseldorf.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.beauty-duesseldorf.com'}, {name: 'Boot Duesseldorf 2026', url: 'https://www.boot.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.boot.com'}, {name: 'Caravan Salon 2026', url: 'https://www.caravan-salon.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.caravan-salon.com'}, {name: 'COMPAMED & MEDICA 2026', url: 'https://www.compamed-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.compamed-tradefair.com'}, {name: 'drupa 2024', url: 'https://www.drupa.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.drupa.com'}, {name: 'EuroCIS 2025', url: 'https://www.eurocis-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.eurocis-tradefair.com'}, {name: 'EuroShop 2026', url: 'https://www.euroshop-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.euroshop-tradefair.com'}, {name: 'GIFA 2023', url: 'https://www.gifa.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.gifa.com'}, {name: 'glasstec 2026', url: 'https://www.glasstec-online.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.glasstec-online.com'}, {name: 'interpack 2026', url: 'https://www.interpack.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.interpack.com'}, {name: 'K Online 2025', url: 'https://www.k-online.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.k-online.com'}, {name: 'MEDICA & COMPAMED 2026', url: 'https://www.medica-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.medica-tradefair.com'}, {name: 'METEC 2023', url: 'https://www.metec-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.metec-tradefair.com'}, {name: 'NEWCAST 2023', url: 'https://www.newcast.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.newcast.com'}, {name: 'ProWein 2026', url: 'https://www.prowein.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.prowein.com'}, {name: 'REHACARE 2026', url: 'https://www.rehacare.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.rehacare.com'}, {name: 'THERMPROCESS 2023', url: 'https://www.thermprocess-online.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.thermprocess-online.com'}, {name: 'TOP HAIR 2026', url: 'https://www.top-hair-international.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.top-hair-international.com'}, {name: 'Tube Duesseldorf 2026', url: 'https://www.tube-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.tube-tradefair.com'}, {name: 'VALVE WORLD EXPO 2026', url: 'https://www.valveworldexpo.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.valveworldexpo.com'}, {name: 'wire Duesseldorf 2026', url: 'https://www.wire-tradefair.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.wire-tradefair.com'}, {name: 'XPONENTIAL Europe 2026', url: 'https://www.xponential-europe.com/vis/v1/en/search?ticket=g_u_e_s_t&_query=&f_type=profile', domain: 'https://www.xponential-europe.com'}],
    apifyUrl: 'https://apify.com/skython/messe-duesseldorf-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'koelnmesse-exhibitor-list-scraper',
    slug: 'koelnmesse-exhibitor-list-scraper',
    name: 'Koelnmesse Exhibitor List Scraper',
    shortName: 'Koelnmesse Exhibitor List Scraper',
    platform: 'Koelnmesse',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Koelnmesse events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.eisenwarenmesse.com/exhibitor/brunox_ag/",
      "company_name": "Brunox AG",
      "company_address": "Tunnelstrasse 6, 8732, Neuhaus, Switzerland",
      "company_country": "Switzerland",
      "company_website": "http://www.brunox.swiss",
      "company_email": "office@brunox.com",
      "company_phone": "+41 552858080",
      "social_url_linkedin": "https://ch.linkedin.com/company/brunox-ag",
      "social_url_facebook": "https://www.facebook.com/brunoxswiss/?locale=de_DE",
      "social_url_instagram": "https://www.instagram.com/brunox_ag/",
      "hall_stands": "Hall 11.1 | G028",
      "brands": "BRUNOX® Epoxy® | BRUNOX® epoxy® | BRUNOX® Turbo-Spray® | BRUNOX® Turbo-Spray®",
      "target_and_outlet_markets": "Australia | East Africa | Japan | Middle East | New Zealand | Northern Europe | Others Eastern Europe | South Africa | Southern Europe | Western Europe",
      "product_emphasis": "workshop and factory equipment, industrial supplies, protective equipment",
      "product_sector": "Industrial Supply",
      "product_groups": [
        {
          "title": "Hand Tools",
          "subgroups": [
            {
              "title": "Car tools, special",
              "subgroups": null
            },
            {
              "title": "Gardening, agricultural and forestry tools",
              "subgroups": null
            },
            {
              "title": "Joiners' and carpenters' tools",
              "subgroups": null
            }
          ]
        }
      ]
    },
    events: [{name: 'Gamescom 2026', url: 'https://exhibitors.gamescom.global/en/gamescom-exhibitors/list-of-exhibitors/', domain: 'https://exhibitors.gamescom.global'}, {name: 'ISM Cologne 2026', url: 'https://www.ism-cologne.com/ism-cologne-exhibitors/list-of-exhibitors/', domain: 'https://www.ism-cologne.com'}, {name: 'Kind + Jugend 2026', url: 'https://www.kindundjugend.com/kindundjugend-exhibitors/list-of-exhibitors/', domain: 'https://www.kindundjugend.com'}, {name: 'Orgatec 2026', url: 'https://www.orgatec.com/orgatec-exhibitors/list-of-exhibitors/', domain: 'https://www.orgatec.com'}, {name: 'Spoga+Gafa 2026', url: 'https://www.spogagafa.com/spoga-gafa-exhibitors/list-of-exhibitors/', domain: 'https://www.spogagafa.com'}, {name: 'Spoga Horse 2026', url: 'https://www.spogahorse.com/spoga-horse-exhibitors/list-of-exhibitors/', domain: 'https://www.spogahorse.com'}, {name: 'The Tire Cologne 2026', url: 'https://www.thetire-cologne.com/ttc-exhibitors/list-of-exhibitors/', domain: 'https://www.thetire-cologne.com'}, {name: 'Didacta Cologne 2026', url: 'https://www.didacta-cologne.com/didacta-exhibitors/list-of-exhibitors/', domain: 'https://www.didacta-cologne.com'}, {name: 'Eisenwarenmesse 2026', url: 'https://www.eisenwarenmesse.com/eisenwarenmesse-exhibitors/list-of-exhibitors/', domain: 'https://www.eisenwarenmesse.com'}, {name: 'h+h Cologne 2026', url: 'https://www.hh-cologne.com/hh-cologne-exhibitors/list-of-exhibitors/', domain: 'https://www.hh-cologne.com'}, {name: 'Anuga 2025', url: 'https://www.anuga.com/anuga-exhibitors/list-of-exhibitors/', domain: 'https://www.anuga.com'}, {name: 'Aquanale 2025', url: 'https://www.aquanale.com/aquanale-exhibitors/list-of-exhibitors/', domain: 'https://www.aquanale.com'}, {name: 'Asia-Pacific Sourcing 2025', url: 'https://www.asia-pacificsourcing.com/aps-exhibitors/list-of-exhibitors/', domain: 'https://www.asia-pacificsourcing.com'}, {name: 'FSB Cologne 2025', url: 'https://www.fsb-cologne.com/fsb-exhibitors/list-of-exhibitors/', domain: 'https://www.fsb-cologne.com'}, {name: 'Intermot Cologne 2025', url: 'https://www.intermot-cologne.com/intermot-exhibitors/list-of-exhibitors/', domain: 'https://www.intermot-cologne.com'}, {name: 'Interzum 2025', url: 'https://www.interzum.com/en/interzum-exhibitors/list-of-exhibitors/', domain: 'https://www.interzum.com'}, {name: 'IDS (International Dental Show) 2025', url: 'https://www.english.ids-cologne.de/ids-cologne-exhibitors/list-of-exhibitors/', domain: 'https://www.english.ids-cologne.de'}, {name: 'Anuga FoodTec 2027', url: 'https://www.anugafoodtec.com/anuga-foodtec-exhibitors/list-of-exhibitors/', domain: 'https://www.anugafoodtec.com'}, {name: 'IMM Cologne 2026', url: 'https://www.imm-cologne.com/imm-cologne-exhibitors/list-of-exhibitors/', domain: 'https://www.imm-cologne.com'}],
    apifyUrl: 'https://apify.com/skython/koelnmesse-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'messe-frankfurt-exhibitor-list-scraper',
    slug: 'messe-frankfurt-exhibitor-list-scraper',
    name: 'Messe Frankfurt Exhibitor List Scraper',
    shortName: 'Messe Frankfurt Exhibitor List Scraper',
    platform: 'Messe Frankfurt',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe Frankfurt events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://eurobike.com/frankfurt/en/exhibitor-search.detail.html/amazing-industries.html",
      "company_name": "Amazing Industries",
      "company_address": "Zafarwali, Sambrial 25-KM Wazirabad Road, Sialkot, 51310, Pakistan",
      "company_country": "Pakistan",
      "company_website": "www.amazingind.com",
      "company_email": "info@amazingind.com",
      "company_phone": "+92 301 8378700",
      "social_url_linkedin": "https://www.linkedin.com/company/amazing-industries-sialkot-pakistan/",
      "social_url_facebook": "https://www.facebook.com/amazinginds",
      "hall_stands": "Hall 8.0 - F58",
      "keywords": "Gloves | Cycling Gloves | Bike Gloves | Handschuh | Apparels",
      "product_categories": [
        {
          "title": "Clothing",
          "subgroups": [
            {
              "title": "Jackets",
              "subgroups": [
                {
                  "title": "Winter",
                  "subgroups": null
                }
              ]
            }
          ]
        }
      ]
    },
    events: [{name: 'Ambiente 2026', url: 'https://ambiente.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://ambiente.messefrankfurt.com'}, {name: 'Arminera 2025', url: 'https://arminera.ar.messefrankfurt.com/buenosaires/en/exhibitor-search.html', domain: 'https://arminera.ar.messefrankfurt.com'}, {name: 'Automechanika Birmingham 2025', url: 'https://automechanika-birmingham.uk.messefrankfurt.com/birmingham/en/exhibitors-products1.html', domain: 'https://automechanika-birmingham.uk.messefrankfurt.com'}, {name: 'Automechanika Dubai 2026', url: 'https://automechanika-dubai.ae.messefrankfurt.com/dubai/en/exhibitor-list.html', domain: 'https://automechanika-dubai.ae.messefrankfurt.com'}, {name: 'Automechanika Ho Chi Minh City 2026', url: 'https://automechanika-hcmc.hk.messefrankfurt.com/hochiminhcity/en/exhibitor-search.html', domain: 'https://automechanika-hcmc.hk.messefrankfurt.com'}, {name: 'Automechanika Kuala Lumpur 2026', url: 'https://automechanika-kualalumpur.hk.messefrankfurt.com/kualalumpur/en/exhibitor-search.html', domain: 'https://automechanika-kualalumpur.hk.messefrankfurt.com'}, {name: 'Automechanika Frankfurt 2026', url: 'https://automechanika.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://automechanika.messefrankfurt.com'}, {name: 'Automechanika Johannesburg 2025', url: 'https://automechanika.za.messefrankfurt.com/johannesburg/en/Exhibitors/2025_Exhibitors.html', domain: 'https://automechanika.za.messefrankfurt.com'}, {name: 'Beautyworld Japan Nagoya 2026', url: 'https://beautyworld-japan-nagoya.jp.messefrankfurt.com/nagoya/en/exhibitor-search.html', domain: 'https://beautyworld-japan-nagoya.jp.messefrankfurt.com'}, {name: 'Beautyworld Saudi Arabia 2025', url: 'https://beautyworld-riyadh.ksa.messefrankfurt.com/ksa/en/exhibitor-search.html', domain: 'https://beautyworld-riyadh.ksa.messefrankfurt.com'}, {name: 'BIEL Light + Building Buenos Aires 2025', url: 'https://biel-light-building.ar.messefrankfurt.com/buenosaires/en/exhibitor-search.html', domain: 'https://biel-light-building.ar.messefrankfurt.com'}, {name: 'Christmasworld 2026', url: 'https://christmasworld.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://christmasworld.messefrankfurt.com'}, {name: 'Creativeworld 2026', url: 'https://creativeworld.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://creativeworld.messefrankfurt.com'}, {name: 'EMV Stuttgart 2026', url: 'https://emv.mesago.com/stuttgart/en/exhibitor-search.html', domain: 'https://emv.mesago.com'}, {name: 'Eurobike 2026', url: 'https://eurobike.com/frankfurt/en/exhibitor-search.html', domain: 'https://eurobike.com'}, {name: 'ExpoFerretera 2025', url: 'https://expoferretera.ar.messefrankfurt.com/buenosaires/en/exhibitor-search.html', domain: 'https://expoferretera.ar.messefrankfurt.com'}, {name: 'Formnext Asia Shenzhen 2026', url: 'https://formnext-sz.hk.messefrankfurt.com/shenzhen/en/exhibitor-search.html', domain: 'https://formnext-sz.hk.messefrankfurt.com'}, {name: 'Formnext 2025', url: 'https://formnext.mesago.com/frankfurt/en/exhibitor-search.html', domain: 'https://formnext.mesago.com'}, {name: 'Guangzhou International Lighting 2026', url: 'https://guangzhou-international-lighting-exhibition.hk.messefrankfurt.com/guangzhou/en/exhibitor-search.html', domain: 'https://guangzhou-international-lighting-exhibition.hk.messefrankfurt.com'}, {name: 'Heimtextil 2026', url: 'https://heimtextil.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://heimtextil.messefrankfurt.com'}, {name: 'IFFA 2025', url: 'https://iffa.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://iffa.messefrankfurt.com'}, {name: 'INA PAACE Automechanika Mexico City 2026', url: 'https://ina-paace-automechanika-mexico-city.us.messefrankfurt.com/mexico-city/en/showschedule/exhibitorsearch.html', domain: 'https://ina-paace-automechanika-mexico-city.us.messefrankfurt.com'}, {name: 'Emitex, Simatex and Confemaq 2024', url: 'https://industriatextilexpo.ar.messefrankfurt.com/buenosaires/en/exhibitor-search.html', domain: 'https://industriatextilexpo.ar.messefrankfurt.com'}, {name: 'Interior Lifestyle Tokyo 2026', url: 'https://interiorlifestyle-tokyo.jp.messefrankfurt.com/tokyo/en/exhibitor-search.html', domain: 'https://interiorlifestyle-tokyo.jp.messefrankfurt.com'}, {name: 'Interpets Osaka 2026', url: 'https://interpets-osaka.jp.messefrankfurt.com/osaka/en/exhibitor-search.html', domain: 'https://interpets-osaka.jp.messefrankfurt.com'}, {name: 'Intersec Saudi Arabia 2025', url: 'https://intersec-saudiarabia.ksa.messefrankfurt.com/ksa/en/exhibitor-search.html', domain: 'https://intersec-saudiarabia.ksa.messefrankfurt.com'}, {name: 'Intersec Global 2026', url: 'https://intersecglobal.ae.messefrankfurt.com/dubai/en/exhibitor-search/exhibitor-search.html', domain: 'https://intersecglobal.ae.messefrankfurt.com'}, {name: 'Intertextile Shanghai Apparel Fabrics Autumn 2026', url: 'https://intertextile-shanghai-apparel-fabrics-autumn.hk.messefrankfurt.com/shanghai/en/exhibitor-search.html', domain: 'https://intertextile-shanghai-apparel-fabrics-autumn.hk.messefrankfurt.com'}, {name: 'Intertextile Shanghai Apparel Fabrics Spring 2026', url: 'https://intertextile-shanghai-apparel-fabrics-spring.hk.messefrankfurt.com/shanghai/en/exhibitor-search.html', domain: 'https://intertextile-shanghai-apparel-fabrics-spring.hk.messefrankfurt.com'}, {name: 'Intertextile Shenzhen 2026', url: 'https://intertextile-shenzhen.hk.messefrankfurt.com/shenzhen/en/exhibitor-search.html', domain: 'https://intertextile-shenzhen.hk.messefrankfurt.com'}, {name: 'ISH 2025', url: 'https://ish.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://ish.messefrankfurt.com'}, {name: 'Light + Intelligent Building Istanbul 2026', url: 'https://light-building-istanbul.tr.messefrankfurt.com/istanbul/en/exhibitors-products.html', domain: 'https://light-building-istanbul.tr.messefrankfurt.com'}, {name: 'Light + Building 2026', url: 'https://light-building.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://light-building.messefrankfurt.com'}, {name: 'Light + Intelligent Building Middle East 2026', url: 'https://light-middle-east.ae.messefrankfurt.com/dubai/en/exhibitor-search.html', domain: 'https://light-middle-east.ae.messefrankfurt.com'}, {name: 'Motobike Istanbul 2026', url: 'https://motobike-istanbul.tr.messefrankfurt.com/istanbul/en/exhibitors-products.html', domain: 'https://motobike-istanbul.tr.messefrankfurt.com'}, {name: 'Nordstil 2026', url: 'https://nordstil.messefrankfurt.com/hamburg/en/exhibitor-search.html', domain: 'https://nordstil.messefrankfurt.com'}, {name: 'PCIM Expo 2026', url: 'https://pcim.mesago.com/nuernberg/en/exhibitor-search.html', domain: 'https://pcim.mesago.com'}, {name: 'PCIM Asia Shanghai 2026', url: 'https://pcimasia-shanghai.cn.messefrankfurt.com/shanghai/en/exhibitor-search.html', domain: 'https://pcimasia-shanghai.cn.messefrankfurt.com'}, {name: 'Prolight + Sound 2025', url: 'https://pls.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://pls.messefrankfurt.com'}, {name: 'SPS 2026', url: 'https://sps.mesago.com/nuernberg/en/exhibitor-search.html', domain: 'https://sps.mesago.com'}, {name: 'SPS Guangzhou 2026', url: 'https://spsinchina.cn.messefrankfurt.com/guangzhou/en/exhibitor-search.html', domain: 'https://spsinchina.cn.messefrankfurt.com'}, {name: 'Techtextil India 2025', url: 'https://techtextil-india.in.messefrankfurt.com/mumbai/en/exhibitor-search.html', domain: 'https://techtextil-india.in.messefrankfurt.com'}, {name: 'Techtextil 2026', url: 'https://techtextil.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://techtextil.messefrankfurt.com'}, {name: 'Tecno Fidta 2026', url: 'https://tecnofidta.ar.messefrankfurt.com/buenos-aires/en/exhibitor-search.html', domain: 'https://tecnofidta.ar.messefrankfurt.com'}, {name: 'Texcare International 2024', url: 'https://texcare.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://texcare.messefrankfurt.com'}, {name: 'Texprocess 2026', url: 'https://texprocess.messefrankfurt.com/frankfurt/en/exhibitor-search.html', domain: 'https://texprocess.messefrankfurt.com'}, {name: 'VIATT 2026', url: 'https://viatt.hk.messefrankfurt.com/hochiminhcity/en/exhibitor-search.html', domain: 'https://viatt.hk.messefrankfurt.com'}],
    apifyUrl: 'https://apify.com/skython/messe-frankfurt-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-duesseldorf-exhibitor-list-scraper']
  },
  {
    id: 'messe-berlin-exhibitor-list-scraper',
    slug: 'messe-berlin-exhibitor-list-scraper',
    name: 'Messe Berlin Exhibitor List Scraper',
    shortName: 'Messe Berlin Exhibitor List Scraper',
    platform: 'Messe Berlin',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe Berlin events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://digital.spielwarenmesse.de/company/Amek-Toys-LTD--00260790",
      "company_name": "Amek Toys LTD",
      "company_address": "41 KARLOVSKO SHOSE, PLOVDIV, 4199, Bulgaria",
      "company_country": "Bulgaria",
      "company_website": "https://b2b.amek-toys.com/en/",
      "company_email": "export@amektoys.eu",
      "company_phone": "+35932947947",
      "social_url_linkedin": "https://www.linkedin.com/company/amek-toys/",
      "social_url_facebook": "https://www.facebook.com/amektoysbg/",
      "social_url_instagram": "https://www.instagram.com/amek.toys/?hl=en",
      "social_url_youtube": "https://www.youtube.com/channel/UCzKhOlnbZlBz6D_hojXBMWg",
      "hall_stands": "Hall 1 | A-32",
      "founding_year": "1997",
      "industry": "Production and sale of plush/soft toys",
      "contact_persons": [
        {
          "name": "Maria Danova",
          "position": "Export Manager"
        }
      ],
      "product_categories": [
        {
          "title": "Dolls & Soft Toys",
          "subcategories": [
            {
              "title": "Soft toys",
              "subcategories": [
                {
                  "title": "Plush, fur and fabric toys",
                  "subcategories": null
                },
                {
                  "title": "Teddy bears",
                  "subcategories": null
                }
              ]
            }
          ]
        }
      ]
    },
    events: [{name: 'CMS Berlin 2025', url: 'https://plus.cms-berlin.de/showfloor/organizations', domain: 'https://plus.cms-berlin.de'}, {name: 'Spielwarenmesse 2027', url: 'https://digital.spielwarenmesse.de/showfloor/organizations', domain: 'https://digital.spielwarenmesse.de'}, {name: 'European Coatings Show 2025', url: 'https://digital.european-coatings-show.com/showfloor/organizations', domain: 'https://digital.european-coatings-show.com'}, {name: 'Smart Country Convention 2026', url: 'https://online.smartcountry.berlin/showfloor/organizations', domain: 'https://online.smartcountry.berlin'}, {name: 'Fruit Logistica 2027', url: 'https://online.fruitlogistica.com/showfloor/organizations', domain: 'https://online.fruitlogistica.com'}, {name: 'IAA Transportation 2026', url: 'https://exhibitors.iaa-transportation.com/showfloor/organizations', domain: 'https://exhibitors.iaa-transportation.com'}, {name: 'ITB Berlin 2026', url: 'https://navigate.itb.com/showfloor/organizations', domain: 'https://navigate.itb.com'}, {name: 'InnoTrans 2026', url: 'https://plus.innotrans.de/showfloor/organizations', domain: 'https://plus.innotrans.de'}, {name: 'ILA Berlin 2026', url: 'https://digital.ila-berlin.de/showfloor/organizations', domain: 'https://digital.ila-berlin.de'}, {name: 'SMM-Hamburg 2026', url: 'https://connect.smm-hamburg.com/showfloor/organizations', domain: 'https://connect.smm-hamburg.com'}, {name: 'Internorga 2026', url: 'https://connect.internorga.com/showfloor/organizations', domain: 'https://connect.internorga.com'}, {name: 'GET NORD 2026', url: 'https://connect.get-nord.com/showfloor/organizations', domain: 'https://connect.get-nord.com'}, {name: 'WindEnergy Hamburg 2026', url: 'https://connect.windenergyhamburg.com/showfloor/organizations', domain: 'https://connect.windenergyhamburg.com'}],
    apifyUrl: 'https://apify.com/skython/messe-berlin-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'messe-muenchen-exhibitor-list-scraper',
    slug: 'messe-muenchen-exhibitor-list-scraper',
    name: 'Messe München Exhibitor List Scraper',
    shortName: 'Messe München Exhibitor List Scraper',
    platform: 'Messe München',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe München events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://exhibitors.iaa-mobility.com/exhibitordirectory/2025/list-of-exhibitors/exhibitordetails/analog-devices/?elb=108.1100.2660.1.111&uls=2",
      "company_name": "Analog Devices",
      "company_address": "4th Floor Record Store 15 Pressing Lane, Hayes UB31EP, United Kingdom",
      "company_country": "United Kingdom",
      "company_website": "https://www.analog.com",
      "company_email": "EMEAMarketing@analog.com",
      "company_phone": "+44 1932 358530358530",
      "social_url_linkedin": "https://www.linkedin.com/company/analog-devices/posts/?feedView=all",
      "social_url_facebook": "https://www.facebook.com/AnalogDevicesInc",
      "social_url_instagram": "https://www.instagram.com/analogdevices/",
      "social_url_twitter": "https://x.com/adi_news",
      "social_url_youtube": "https://www.youtube.com/user/AnalogDevicesInc",
      "hall_stands": "Hall B3.C40",
      "main_exhibitor_name": "PGUB Management Consultants GmbH",
      "main_exhibitor_profile_url": "https://exhibitors.iaa-mobility.com/exhibitordirectory/2025/list-of-exhibitors/exhibitordetails/pgub-management-consultants-gmbh/?elb=108.1100.1788.1.111",
      "product_categories": [
        {
          "category": "Suppliers Group 1 (passenger cars)",
          "subcategories": [
            {
              "category": "Electric and electronic parts",
              "subcategories": [
                {
                  "category": "Components for automotive electric systems",
                  "subcategories": null
                },
                {
                  "category": "Body electronic",
                  "subcategories": null
                },
                {
                  "category": "Sensor technology",
                  "subcategories": null
                }
              ]
            }
          ]
        }
      ]
    },
    events: [{name: 'analytica 2026', url: 'https://exhibitors.analytica.de/exhibitor-portal/2026/list-of-exhibitors/', domain: 'https://exhibitors.analytica.de'}, {name: 'INHORGENTA MUNICH 2026', url: 'https://exhibitors.inhorgenta.com/exhibitordirectory/2026/list-of-exhibitors/', domain: 'https://exhibitors.inhorgenta.com'}, {name: 'f.re.e 2026', url: 'https://ausstellerverzeichnis.free-muenchen.de/exhibitor-portal/2026/list-of-exhibitors/', domain: 'https://ausstellerverzeichnis.free-muenchen.de'}, {name: 'LOPEC 2026', url: 'https://exhibitors.lopec.com/industry-directory/2026/list-of-exhibitors/', domain: 'https://exhibitors.lopec.com'}, {name: 'electronica 2026', url: 'https://exhibitors.electronica.de/exhibitor-portal/2026/list-of-exhibitors/', domain: 'https://exhibitors.electronica.de'}, {name: 'EXPO REAL 2026', url: 'https://exhibitors.exporeal.net/exhibitordirectory/2026/exhibitors/', domain: 'https://exhibitors.exporeal.net'}, {name: 'productronica 2025', url: 'https://exhibitors.productronica.com/exhibitor-portal/2025/list-of-exhibitors/', domain: 'https://exhibitors.productronica.com'}, {name: 'IAA MOBILITY 2025', url: 'https://exhibitors.iaa-mobility.com/exhibitordirectory/2025/list-of-exhibitors/', domain: 'https://exhibitors.iaa-mobility.com'}, {name: 'Laser World of Photonics 2025', url: 'https://exhibitors.world-of-photonics.com/exhibitor-portal/2025/list-of-exhibitors/', domain: 'https://exhibitors.world-of-photonics.com'}, {name: 'World of Quantum 2025', url: 'https://exhibitors.world-of-quantum.com/exhibitor-portal/2025/list-of-exhibitors/', domain: 'https://exhibitors.world-of-quantum.com'}],
    apifyUrl: 'https://apify.com/skython/messe-muenchen-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'reed-expo-exhibitor-list-scraper',
    slug: 'reed-expo-exhibitor-list-scraper',
    name: 'Reed Expo Exhibitor List Scraper',
    shortName: 'Reed Expo Exhibitor List Scraper',
    platform: 'Reed Expo',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Reed Expo events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.fibo.com/germany/en-gb/exhibitor-directory/exhibitordetails.org-ac7d7ac2-ad30-47ad-a507-fe8f1a6adcd0.html",
      "company_name": "ABC Fitness",
      "company_address": "2600 N Dallas Pkwy, TX, Frisco, Vereinigte Staaten",
      "company_country": "United States",
      "company_website": "https://www.abcfitness.com",
      "company_email": "info@abcfitness.com",
      "company_phone": "866-364-4596",
      "social_url_linkedin": "https://www.linkedin.com/company/abc-fitness",
      "social_url_facebook": "https://www.facebook.com/abcfitnesssolutions",
      "social_url_instagram": "https://www.instagram.com/abcfitnesssolutions",
      "social_url_youtube": "https://www.youtube.com/@ABC-Fitness",
      "hall_stands": "COND08",
      "represented_brands": "Xtreme Fitness | F45 | Crunch | Jazzercise",
      "product_groups": "Software and Apps"
    },
    events: [{name: 'Aircraft Interiors Expo 2026', url: 'https://www.aircraftinteriorsexpo.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.aircraftinteriorsexpo.com'}, {name: 'All Energy Australia 2026', url: 'https://www.all-energy.com.au/en-gb/exhibitor-directory.html#/', domain: 'https://www.all-energy.com.au'}, {name: 'Aluminium Global Exhibition 2026', url: 'https://www.aluminium-exhibition.com/germany/en-gb/exhibitor-directory.html#/', domain: 'https://www.aluminium-exhibition.com'}, {name: 'APM (Asia Pasific Maritime) 2026', url: 'https://www.apmaritime.com/en-gb/be-a-part/exhibitor-directory.html#/', domain: 'https://www.apmaritime.com'}, {name: 'ASLS Korea 2026', url: 'https://www.asls.co.kr/en-gb/show-info/exhibitor-directory.html#/', domain: 'https://www.asls.co.kr'}, {name: 'Bar Convent Berlin 2026', url: 'https://www.barconvent.com/berlin/en-gb/exhibitor-directory.html#/', domain: 'https://www.barconvent.com'}, {name: 'Bar Convent Brooklyn 2026', url: 'https://www.barconventbrooklyn.com/en-us/exhibitors-list/exhibitor-directory.html#/', domain: 'https://www.barconventbrooklyn.com'}, {name: 'Bar Convent London 2026', url: 'https://www.barconvent.com/london/en-gb/exhibitor-directory.html#/', domain: 'https://www.barconvent.com'}, {name: 'Beauty Expo Australia 2026', url: 'https://www.beautyexpoaustralia.com.au/en-gb/brand-directory.html#/', domain: 'https://www.beautyexpoaustralia.com.au'}, {name: 'Bex Asia 2026', url: 'https://www.bex-asia.com/en-gb/Visit/exhibitor-directory.html#/', domain: 'https://www.bex-asia.com'}, {name: 'Big Data London 2026', url: 'https://www.bigdataldn.com/en-gb/exhibitor-list.html#/', domain: 'https://www.bigdataldn.com'}, {name: 'Bigdata & Ai Paris 2026', url: 'https://www.bigdataparis.com/en-gb/exhibition/exposants.html#/', domain: 'https://www.bigdataparis.com'}, {name: 'Cannes Yachting Festival 2026', url: 'https://www.cannesyachtingfestival.com/en-gb/attend/exhibitors-list.html#/', domain: 'https://www.cannesyachtingfestival.com'}, {name: 'Chemspec Europe 2026', url: 'https://www.chemspeceurope.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.chemspeceurope.com'}, {name: 'COSMEX 2026', url: 'https://www.cosmexshow.com/en-gb/visitor-info/search-for-exhibitors.html#/', domain: 'https://www.cosmexshow.com'}, {name: 'ISC East 2026', url: 'https://www.discoverisc.com/east/en-us/for-attendees/exhibitor-list.html#/', domain: 'https://www.discoverisc.com'}, {name: 'ISC West 2026', url: 'https://www.discoverisc.com/west/en-us/exhibitors/exhibitor-directory.html#/', domain: 'https://www.discoverisc.com'}, {name: 'Vision Expo 2026', url: 'https://www.visionexpo.com/en-us/attend/exhibitor-list.html#/', domain: 'https://www.visionexpo.com'}, {name: 'Equipotel 2026', url: 'https://www.equipotel.com.br/pt-br/Expositores.html#/', domain: 'https://www.equipotel.com.br'}, {name: 'EQUITANA Essen 2026', url: 'https://www.equitana.com/essen/en-gb/exhibitor-directory.html#/', domain: 'https://www.equitana.com'}, {name: 'Euro Bleech 2026', url: 'https://www.euroblech.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.euroblech.com'}, {name: 'EBS Mexico 2026', url: 'https://www.expobeautyshow.com/en-us/exhibitor-list.html#/', domain: 'https://www.expobeautyshow.com'}, {name: 'Expo Fac Farmacias 2026', url: 'https://www.expofac.mx/en-gb/exhibitor-directory.html#/', domain: 'https://www.expofac.mx'}, {name: 'Expo Nacional Ferretera 2026', url: 'https://www.expoferretera.com.mx/en-gb/exhibitor-list.html#/', domain: 'https://www.expoferretera.com.mx'}, {name: 'EXPO Ferroviaria 2026', url: 'https://www.expoferroviaria.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.expoferroviaria.com'}, {name: 'Febrava 2025', url: 'https://www.febrava.com.br/pt-br/Expositores.html#/', domain: 'https://www.febrava.com.br'}, {name: 'FIBO Arabia 2026', url: 'https://www.fibo.com/arabia/en-gb/exhibitor-directory.html#/', domain: 'https://www.fibo.com'}, {name: 'FIBO Germany 2026', url: 'https://www.fibo.com/germany/en-gb/exhibitor-directory.html#/', domain: 'https://www.fibo.com'}, {name: 'FIEE 2025', url: 'https://www.fiee.com.br/pt-br/visitar/marcas-confirmadas.html#/', domain: 'https://www.fiee.com.br'}, {name: 'FILM&TAPE EXPO 2026', url: 'https://www.film-expo.com/en-gb/exhibitors/directory.html#/', domain: 'https://www.film-expo.com'}, {name: 'G2E (Global Gaming Expo) 2026', url: 'https://www.globalgamingexpo.com/en-us/attend/exhibitor-list.html#/', domain: 'https://www.globalgamingexpo.com'}, {name: 'GPCE 2026', url: 'https://www.gpce.com.au/perth/en-gb/exhibitor-directory.html#/', domain: 'https://www.gpce.com.au'}, {name: 'ibtm Americas 2026', url: 'https://www.ibtmamericas.com/en-gb/exhibitors-directory.html#/', domain: 'https://www.ibtmamericas.com'}, {name: 'ibtm World 2025', url: 'https://www.ibtmworld.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.ibtmworld.com'}, {name: 'IFEX 2026', url: 'https://www.ifexflowerexpo.com/en-gb/exhibitor-directory/directory.html#/', domain: 'https://www.ifexflowerexpo.com'}, {name: 'iftm 2026', url: 'https://www.iftm.fr/en-gb/show/exhibitors.html#/', domain: 'https://www.iftm.fr'}, {name: 'IGTM 2025', url: 'https://www.igtmarket.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.igtmarket.com'}, {name: 'ILTM Asia Pacific 2026', url: 'https://www.iltm.com/asia-pacific/en-gb/exhibitor-directory.html#/', domain: 'https://www.iltm.com'}, {name: 'ILTM Cannes 2025', url: 'https://www.iltm.com/cannes/en-gb/exhibitor-directory.html#/', domain: 'https://www.iltm.com'}, {name: 'ILTM North America 2026', url: 'https://www.iltm.com/north-america/en-gb/exhibitor-directory.html#/', domain: 'https://www.iltm.com'}, {name: 'in-cosmetics Asia 2026', url: 'https://www.in-cosmetics.com/asia/en-gb/exhibitor-directory.html#/', domain: 'https://www.in-cosmetics.com'}, {name: 'in-cosmetics Global 2026', url: 'https://www.in-cosmetics.com/global/en-gb/exhibitor-directory.html#/', domain: 'https://www.in-cosmetics.com'}, {name: 'in-cosmetics Korea 2026', url: 'https://www.in-cosmetics.com/korea/en-gb/exhibitor-directory/exhibitor-directory.html#/', domain: 'https://www.in-cosmetics.com'}, {name: 'in-cosmetics latin america 2026', url: 'https://www.in-cosmetics.com/latin-america/en-gb/exhibitor-directory.html#/', domain: 'https://www.in-cosmetics.com'}, {name: 'EXPO SEGURIDAD MÉXICO 2026', url: 'https://www.exposeguridadmexico.com/en-gb/exhibitor-list.html#/', domain: 'https://www.exposeguridadmexico.com'}, {name: 'inter airport Global 2025', url: 'https://www.interairportglobal.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.interairportglobal.com'}, {name: 'IT Partners 2026', url: 'https://www.itpartners.fr/en-gb/exhibitors-list.html#/', domain: 'https://www.itpartners.fr'}, {name: 'J-AGRI Gardex Tool Japan 2025', url: 'https://www.jagri-global.jp/tokyo/en-gb/search/2025/directory.html#/', domain: 'https://www.jagri-global.jp'}, {name: 'JIS FALL 2026', url: 'https://www.jisshow.com/fall/en-us/attend/exhibitor-directory.html#/', domain: 'https://www.jisshow.com'}, {name: 'JIS SPRING 2027', url: 'https://www.jisshow.com/spring/en-us/attend/exhibitor-directory.html#/', domain: 'https://www.jisshow.com'}, {name: 'JWS 2026', url: 'https://www.jws.ae/en/brand-directory.html#/', domain: 'https://www.jws.ae'}, {name: 'Kormarine 2025', url: 'https://www.kormarine.com/en-gb/visitor/exhibitor_directory.html#/', domain: 'https://www.kormarine.com'}, {name: 'JCK LasVegas 2026', url: 'https://lasvegas.jckonline.com/en-us/about/exhibitor-directory.html#/', domain: 'https://lasvegas.jckonline.com'}, {name: 'JCK Luxury 2026', url: 'https://luxury.jckonline.com/en-us/exhibit/exhibitor-directory.html#/', domain: 'https://luxury.jckonline.com'}, {name: 'Manufacturing World Fukuoka 2024', url: 'https://www.manufacturing-world.jp/kyushu/en-gb/search/2024/directory.html#/', domain: 'https://www.manufacturing-world.jp'}, {name: 'Manufacturing World Nagoya 2025', url: 'https://www.manufacturing-world.jp/nagoya/en-gb/search/2025/directory.html#/', domain: 'https://www.manufacturing-world.jp'}, {name: 'Manufacturing World Osaka 2025', url: 'https://www.manufacturing-world.jp/osaka/en-gb/search/2025/directory.html#/', domain: 'https://www.manufacturing-world.jp'}, {name: 'Manufacturing World Tokyo 2025', url: 'https://www.manufacturing-world.jp/tokyo/en-gb/search/2025/directory.html#/', domain: 'https://www.manufacturing-world.jp'}, {name: 'Mostra Convegno Expocomfort (MCE) 2026', url: 'https://www.mcexpocomfort.it/en-gb/exhibitor-directory.html#/', domain: 'https://www.mcexpocomfort.it'}, {name: 'Medical Japan Tokyo 2025', url: 'https://www.medical-jpn.jp/tokyo/en-gb/search/2025/directory.html#/', domain: 'https://www.medical-jpn.jp'}, {name: 'Metalex 2026', url: 'https://www.metalex.co.th/en-gb/visitor-info/search-for-exhibitors.html#/', domain: 'https://www.metalex.co.th'}, {name: 'Nepcon Asia 2026', url: 'https://www.nepconasia.com/en-gb/zszx/exhibitor-directory.html.html#/', domain: 'https://www.nepconasia.com'}, {name: 'Nepcon Japan Tokyo 2025', url: 'https://www.nepconjapan.jp/autumn/en-gb/search/2025/directory.html#/', domain: 'https://www.nepconjapan.jp'}, {name: 'NexTech Week 2025', url: 'https://www.nextech-week.jp/autumn/en-gb/search/25/directory.html#/', domain: 'https://www.nextech-week.jp'}, {name: 'NHS Concept To Commerce 2026', url: 'https://www.nhsconcepttocommerce.com/en-us/exhibit-hall/exhibitor-list.html#/', domain: 'https://www.nhsconcepttocommerce.com'}, {name: 'Offshore Europe 2025', url: 'https://www.offshore-europe.co.uk/en-gb/exhibitor-directory.html#/', domain: 'https://www.offshore-europe.co.uk'}, {name: 'PGA Show 2027', url: 'https://www.pgashow.com/en-us/show-info/exhibitor-list.html#/', domain: 'https://www.pgashow.com'}, {name: 'pollutec 2025', url: 'https://www.pollutec.com/en-gb/who-is-coming/liste-exposants.html#/', domain: 'https://www.pollutec.com'}, {name: 'PSI 2026', url: 'https://www.psi-messe.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.psi-messe.com'}, {name: 'C-TOUCH & DISPLAY SHENZHEN 2026', url: 'https://www.quanchu.com.cn/en-gb/exhibitors/exhibitior-directory.html#/', domain: 'https://www.quanchu.com.cn'}, {name: 'Reed Gift Fairs Melbourne 2026', url: 'https://www.reedgiftfairs.com.au/melbourne/en-gb/exhibitor-directory.html#/', domain: 'https://www.reedgiftfairs.com.au'}, {name: 'Reed Gift Fairs Sydney 2027', url: 'https://www.reedgiftfairs.com.au/sydney/en-gb/exhibitor-directory.html#/', domain: 'https://www.reedgiftfairs.com.au'}, {name: 'Renodays 2026', url: 'https://www.renodays.com/fr-fr/qui-participe/les-exposants.html#/', domain: 'https://www.renodays.com'}, {name: 'APS 2025', url: 'https://www.salon-aps.com/en-gb/exhibitors/exhibitors-list.html#/', domain: 'https://www.salon-aps.com'}, {name: 'Reeduca 2026', url: 'https://www.salonreeduca.com/en-gb/exhibitors/exhibitors-list.html#/', domain: 'https://www.salonreeduca.com'}, {name: 'SITL 2026', url: 'https://www.sitl.eu/en-gb/who-is-coming/exhibitors-list.html#/', domain: 'https://www.sitl.eu'}, {name: 'SCE 2026', url: 'https://www.supplychain-event.com/en-gb/who-is-coming/exhibitors-list.html#/', domain: 'https://www.supplychain-event.com'}, {name: 'Top Flotillas 2026', url: 'https://www.topflotillas.com/es/directorio-proveedores.html#/', domain: 'https://www.topflotillas.com'}, {name: 'viscom Italia 2026', url: 'https://www.viscomitalia.it/en-gb/exhibitor-directory.html#/', domain: 'https://www.viscomitalia.it'}, {name: 'Waste Expo Australia 2026', url: 'https://www.wasteexpoaustralia.com.au/en-gb/exhibitor-directory.html#/', domain: 'https://www.wasteexpoaustralia.com.au'}, {name: 'World Future Energy Summit 2026', url: 'https://www.worldfutureenergysummit.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.worldfutureenergysummit.com'}, {name: 'Hydrogen Americas 2025', url: 'https://www.world-hydrogen-summit.com/americas/en-gb/exhibitor-directory.html#/', domain: 'https://www.world-hydrogen-summit.com'}, {name: 'World Hydrogen Summit & Exhibition 2026', url: 'https://www.world-hydrogen-summit.com/world/en-gb/exhibitor-directory.html#/', domain: 'https://www.world-hydrogen-summit.com'}, {name: 'World Nuclear Exhibition 2025', url: 'https://www.world-nuclear-exhibition.com/en-gb/wne-exhibitors/exhibitors-list-25.html#/', domain: 'https://www.world-nuclear-exhibition.com'}, {name: 'World Travel Catering & Onboard Services Expo 2026', url: 'https://www.worldtravelcateringexpo.com/en-gb/exhibitor-directory.html#/', domain: 'https://www.worldtravelcateringexpo.com'}, {name: 'Smart Energy Week 2025', url: 'https://www.wsew.jp/autumn/en-gb/search/2025/directory.html#/', domain: 'https://www.wsew.jp'}, {name: 'WTM Arabian Travel Market 2026', url: 'https://www.wtm.com/atm/en-gb/exhibitor-directory.html#/', domain: 'https://www.wtm.com'}, {name: 'WTM Latin America 2026', url: 'https://www.wtm.com/latin-america/en-gb/exhibitor-directory.html#/', domain: 'https://www.wtm.com'}, {name: 'WTM London 2026', url: 'https://www.wtm.com/london/en-gb/exhibitor-directory.html#/', domain: 'https://www.wtm.com'}, {name: 'WTM Spotlight Riyadh 2026', url: 'https://www.wtm.com/spotlight-riyadh/en-gb/exhibitor-directory.html#/', domain: 'https://www.wtm.com'}, {name: 'Expoprotection 2026', url: 'https://www.expoprotection.com/en-gb/who-is-coming/exhibitors-list.html#/', domain: 'https://www.expoprotection.com'}],
    apifyUrl: 'https://apify.com/skython/reed-expo-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'nuernberg-messe-exhibitor-list-scraper',
    slug: 'nuernberg-messe-exhibitor-list-scraper',
    name: 'Nürnberg Messe Exhibitor List Scraper',
    shortName: 'Nürnberg Messe Exhibitor List Scraper',
    platform: 'Nürnberg Messe',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Nürnberg Messe events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.embedded-world.de/en/exhibitors/acromag-inc-2611778",
      "company_name": "Acromag, Inc.",
      "company_address": "30765 S. Wixom Rd., 48393, Wixom, United States",
      "company_country": "United States",
      "company_website": "www.acromag.com",
      "company_email": "solutions@acromag.com",
      "company_phone": "+1 248-295-0310",
      "social_url_linkedin": "https://www.linkedin.com/company/acromag/",
      "social_url_facebook": "https://www.facebook.com/acromaginc",
      "social_url_youtube": "https://www.youtube.com/acromag",
      "social_url_twitter": "https://twitter.com/Acromag/",
      "hall_stands": "Hall 1 / 1-115",
      "company_type": "Manufacturer",
      "keywords": "Carrier Cards | cPCI | FPGA | PCIe | VME | VPX",
      "industries": "Aerospace / military",
      "contact_persons": [
        {
          "name": "Russell Nieves",
          "email": "rnie***@acromag.com",
          "title": "Vice President of Sales"
        },
        {
          "name": "Dan Willis",
          "email": "dwil***@acromag.com",
          "title": "National Sales Manager, Embedded Division"
        }
      ],
      "product_categories": [
        {
          "title": "Hardware",
          "subcategories": [
            {
              "title": "Interface and Peripheral Modules",
              "subcategories": [
                {
                  "title": "Digital and Analog Input/Output Modules",
                  "subcategories": null
                },
                {
                  "title": "Amplifier Modules",
                  "subcategories": null
                },
                {
                  "title": "Motor Control Modules",
                  "subcategories": null
                },
                {
                  "title": "Other Interface and Peripheral Modules",
                  "subcategories": null
                }
              ]
            }
          ]
        }
      ]
    },
    events: [{name: 'POWTECH TECHNOPHARM 2026', url: 'https://www.powtech-technopharm.com/en/exhibitors-products/find-exhibitors', domain: 'https://www.powtech-technopharm.com'}, {name: 'FACHPACK 2025', url: 'https://www.fachpack.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.fachpack.de'}, {name: 'KOMMUNALE 2025', url: 'https://www.kommunale.de/de-de/aussteller-produkte/aussteller-finden', domain: 'https://www.kommunale.de'}, {name: 'CONSOZIAL 2025', url: 'https://www.consozial.de/de-de/ausstellende-produkte/ausstellende-finden', domain: 'https://www.consozial.de'}, {name: 'embedded world 2027', url: 'https://www.embedded-world.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.embedded-world.de'}, {name: 'BERUFS-BILDUNG 2025', url: 'https://www.berufsbildung-messe.de/de-de/aussteller-produkte/aussteller-finden', domain: 'https://www.berufsbildung-messe.de'}, {name: 'EUROGUSS 2026', url: 'https://www.euroguss.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.euroguss.de'}, {name: 'IWA OUTDOOR CLASSICS 2027', url: 'https://www.iwa.info/en/exhibitors-products/find-exhibitors', domain: 'https://www.iwa.info'}, {name: 'HOLZ-HANDWERK 2026', url: 'https://www.holz-handwerk.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.holz-handwerk.de'}, {name: 'FENSTERBAU FRONTALE 2026', url: 'https://www.frontale.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.frontale.de'}, {name: 'Interzoo 2026', url: 'https://www.interzoo.com/en/exhibitors-products/find-exhibitors', domain: 'https://www.interzoo.com'}, {name: 'GaLaBau 2026', url: 'https://www.galabau-messe.com/en/exhibitors-products/find-exhibitors', domain: 'https://www.galabau-messe.com'}, {name: 'PERIMETER PROTECTION 2027', url: 'https://www.perimeter-protection.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.perimeter-protection.de'}, {name: 'itsa 365 2026', url: 'https://www.itsa365.de/en/companies/find-companies', domain: 'https://www.itsa365.de'}, {name: 'ENFORCE TAC 2026', url: 'https://www.enforcetac.com/en/exhibitors-products/find-exhibitors', domain: 'https://www.enforcetac.com'}, {name: 'CHILLVENTA 2026', url: 'https://www.chillventa.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.chillventa.de'}, {name: 'care:xpo 2026', url: 'https://www.care-xpo.de/en/exhibitors-products/find-exhibitors', domain: 'https://www.care-xpo.de'}],
    apifyUrl: 'https://apify.com/skython/nuernberg-messe-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'xporience-exhibitor-list-scraper',
    slug: 'xporience-exhibitor-list-scraper',
    name: 'Xporience Exhibitor List Scraper',
    shortName: 'Xporience Exhibitor List Scraper',
    platform: 'Xporience',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Xporience events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://exhibitors.saudiwoodexpo.com/saudi-wood-expo-2025/Exhibitor/ExbDetails/Mzg1NTU=",
      "company_name": "Al Talah Board Manufacturing Company Ltd.",
      "company_country": "United Arab Emirates",
      "company_website": "https://www.desertboard.ae",
      "company_email": "marketing@eccgroup.ae",
      "social_url_linkedin": "https://www.linkedin.com/company/desertboard/",
      "social_url_facebook": "https://www.facebook.com/atb.desertboard",
      "social_url_instagram": "https://www.instagram.com/desertboard/",
      "social_url_twitter": "https://x.com/desertboard_ae",
      "social_url_youtube": "https://www.youtube.com/@DesertBoard",
      "hall_stands": "Stand No- 1B100",
      "description": "DesertBoard is the manufacturer of the region’s most sustainable building material...",
      "product_categories": [
        "Furniture accessories and components",
        "hardwood and softwood",
        "Wood composites",
        "Wood windows and doors",
        "Flooring and decking"
      ]
    },
    events: [{name: 'Bharat Electricity Summit 2026', url: 'https://exhibitors.bharatelectricitysummit.com/bharat-electricity-summit-2026/Exhibitor', domain: 'https://exhibitors.bharatelectricitysummit.com'}, {name: 'Big 5 Construct Kenya 2026', url: 'https://exhibitors.big5constructkenya.com/the-big-5-construct-kenya-2026/Exhibitor', domain: 'https://exhibitors.big5constructkenya.com'}, {name: 'Big 5 Construct Qatar 2025', url: 'https://exhibitors.big5constructqatar.com/big-5-construct-qatar-2025/Exhibitor', domain: 'https://exhibitors.big5constructqatar.com'}, {name: 'BIG 5 CONSTRUCT SAUDI 2026 Phase 2', url: 'https://exhibitors.exhibitoronlinemanual.com/big-5-construct-saudi-2026-phase-2/Exhibitor/', domain: 'https://exhibitors.exhibitoronlinemanual.com'}, {name: 'BIG 5 CONSTRUCT SAUDI 2026', url: 'https://exhibitors.big5constructsaudi.com/big-5-construct-saudi-2026/Exhibitor/', domain: 'https://exhibitors.big5constructsaudi.com'}, {name: 'HVAC R EXPO Saudi 2025', url: 'https://exhibitors.big5constructsaudi.com/hvac-r-expo-saudi-2025/Exhibitor', domain: 'https://exhibitors.big5constructsaudi.com'}, {name: 'Marble and Stone Saudi 2025', url: 'https://exhibitors.big5constructsaudi.com/marble-and-stone-saudi-2025/Exhibitor', domain: 'https://exhibitors.big5constructsaudi.com'}, {name: 'Saudi FM and Clean 2025', url: 'https://exhibitors.big5constructsaudi.com/saudi-fm-and-clean-2025/Exhibitor', domain: 'https://exhibitors.big5constructsaudi.com'}, {name: 'Windows, Doors & Facades Saudi 2025', url: 'https://exhibitors.big5constructsaudi.com/windows--doors---facades-saudi-2025/Exhibitor', domain: 'https://exhibitors.big5constructsaudi.com'}, {name: 'BIG 5 CONSTRUCT SOUTH AFRICA 2026', url: 'https://exhibitors.big5constructsouthafrica.com/big-5-construct-south-africa-2026/Exhibitor', domain: 'https://exhibitors.big5constructsouthafrica.com'}, {name: 'Transport Evolution Africa 2026', url: 'https://exhibitors.transportevolution.com/transport-evolution-africa-2026/Exhibitor', domain: 'https://exhibitors.transportevolution.com'}, {name: 'South Africa Infrastructure 2026', url: 'https://exhibitors.southafricainfrastructureexpo.com/south-africa-infrastructure-2026/Exhibitor', domain: 'https://exhibitors.southafricainfrastructureexpo.com'}, {name: 'BIG 5 GLOBAL 2026', url: 'https://exhibitors.big5global.com/Big-5-Global-2026/Exhibitor', domain: 'https://exhibitors.big5global.com'}, {name: 'Coatings For Africa 2026', url: 'https://exhibitors.coatingsforafrica.com/Coatings-for-Africa-2026/Exhibitor', domain: 'https://exhibitors.coatingsforafrica.com'}, {name: 'FIND Design Fair Asia 2025', url: 'https://exhibitors.designfairasia.com/find-design-fair-asia-2025/Exhibitor', domain: 'https://exhibitors.designfairasia.com'}, {name: 'FSB Sports Show Riyadh 2026', url: 'https://exhibitors.fsb-riyadh.com/fsb-sports-show-riyadh-2026/Exhibitor', domain: 'https://exhibitors.fsb-riyadh.com'}, {name: 'International Hardware Fair Saudi Arabia 2025', url: 'https://exhibitors.fsb-riyadh.com/international-hardware-fair-saudi-arabia-2025/Exhibitor', domain: 'https://exhibitors.fsb-riyadh.com'}, {name: 'International Hardware Fair Saudi Arabia 2026', url: 'https://exhibitors.fsb-riyadh.com/international-hardware-fair-saudi-arabia-2026/Exhibitor', domain: 'https://exhibitors.fsb-riyadh.com'}, {name: 'Gifts And Homeware Expo 2025', url: 'https://exhibitors.giftshomewareexpoksa.com/gifts-and-homeware-expo-saudi-arabia-2025/Exhibitor', domain: 'https://exhibitors.giftshomewareexpoksa.com'}, {name: 'Global Infrastructure Expo (GIE) 2025', url: 'https://exhibitors.globalinfrastructureexpo.com/global-infrastructure-expo-2025/Exhibitor', domain: 'https://exhibitors.globalinfrastructureexpo.com'}, {name: 'Smart Cities Saudi Expo 2026', url: 'https://exhibitors.smartcitiessaudiexpo.com/smart-cities-saudi-expo-2026/Exhibitor', domain: 'https://exhibitors.smartcitiessaudiexpo.com'}, {name: 'Global Water Expo 2025', url: 'https://exhibitors.globalwaterexhibition.com/global-water-expo-2025/Exhibitor', domain: 'https://exhibitors.globalwaterexhibition.com'}, {name: 'HVACR WORLD 2026', url: 'https://exhibitors.hvacr-world.com/hvacr-world-2026/Exhibitor', domain: 'https://exhibitors.hvacr-world.com'}, {name: 'INDEX Design Qatar 2025', url: 'https://exhibitors.index-qatar.com/index-design-qatar-2025/Exhibitor', domain: 'https://exhibitors.index-qatar.com'}, {name: 'INDEX SAUDI ARABIA 2025', url: 'https://exhibitors.index-saudi.com/index-saudi-arabia-2025-56/Exhibitor', domain: 'https://exhibitors.index-saudi.com'}, {name: 'JEDDAH CONSTRUCT 2025', url: 'https://exhibitors.jeddahconstruct.com/jeddah-construct-2025/Exhibitor/', domain: 'https://exhibitors.jeddahconstruct.com'}, {name: 'Kids And Toys Expo 2025', url: 'https://exhibitors.kidstoys-expoksa.com/kids-toys-expo-saudi-arabia-2025/Exhibitor', domain: 'https://exhibitors.kidstoys-expoksa.com'}, {name: 'Lighting Design & Technology Expo 2025', url: 'https://exhibitors.lightingdesign-techexpo.com/lighting-design-technology-expo-2025/Exhibitor', domain: 'https://exhibitors.lightingdesign-techexpo.com'}, {name: 'LIVEABLE CITIES X 2025', url: 'https://exhibitors.liveablecitiesx.com/liveable-citiesx-2025/Exhibitor', domain: 'https://exhibitors.liveablecitiesx.com'}, {name: 'Make It In The Emirates 2026', url: 'https://exhibitors.miite.ae/make-it-in-the-emirates-2026/Exhibitors', domain: 'https://exhibitors.miite.ae'}, {name: 'Orgatec Workspace 2025', url: 'https://exhibitors.orgatec-workspace-saudi.com/orgatec-workspace-saudi-arabia-2025/Exhibitor ', domain: 'https://exhibitors.orgatec-workspace-saudi.com'}, {name: 'Orgatec Workspace 2026', url: 'https://exhibitors.orgatec-workspace-saudi.com/orgatec-workspace-saudi-arabia-2026/Exhibitor ', domain: 'https://exhibitors.orgatec-workspace-saudi.com'}, {name: 'Saudi Warehousing & Logistics Expo 2026', url: 'https://exhibitors.saudilogisticsexpo.com/saudi-warehousing-and-logistics-expo-2026/Exhibitor', domain: 'https://exhibitors.saudilogisticsexpo.com'}, {name: 'Saudi Signage & Labelling Expo 2025', url: 'https://exhibitors.saudisignageexpo.com/saudi-signage-labelling-expo-2025/Exhibitor', domain: 'https://exhibitors.saudisignageexpo.com'}, {name: 'SAUDI WOOD EXPO 2025', url: 'https://exhibitors.saudiwoodexpo.com/saudi-wood-expo-2025/Exhibitor', domain: 'https://exhibitors.saudiwoodexpo.com'}, {name: 'SAUDI WOOD EXPO 2026', url: 'https://exhibitors.saudiwoodexpo.com/saudi-wood-expo-2026/Exhibitor', domain: 'https://exhibitors.saudiwoodexpo.com'}, {name: 'Smart Cities Expo 2025', url: 'https://exhibitors.smartcitiessaudiexpo.com/smart-cities-expo-2025/Exhibitor', domain: 'https://exhibitors.smartcitiessaudiexpo.com'}, {name: 'Stationery And Paper Expo 2025', url: 'https://exhibitors.stationerypaperexpoksa.com/the-stationery-paper-expo-saudi-arabia-2025/Exhibitor', domain: 'https://exhibitors.stationerypaperexpoksa.com'}, {name: 'Hotel and Hospitality Expo Saudi Arabia 2026', url: 'https://exhibitors.thehotelshowsaudiarabia.com/hotel-and-hospitality-expo-saudi-arabia-2026/Exhibitor', domain: 'https://exhibitors.thehotelshowsaudiarabia.com'}, {name: 'WAMPEX West Africa 2026', url: 'https://exhibitors.wampexwestafrica.com/wampex-2026/Exhibitor', domain: 'https://exhibitors.wampexwestafrica.com'}, {name: 'IFAT Saudi Arabia 2026', url: 'https://exhibitors.ifat-saudiarabia.com/ifat-saudi-arabia-2026/Exhibitor', domain: 'https://exhibitors.ifat-saudiarabia.com'}, {name: 'AIRVent 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/airvent-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'AQUAFLAME 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/aquaflame-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'WORLDFOOD 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/worldfood-moscow-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'TRANS RUSSIA 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/trans-russia-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'WELDEX 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/weldex-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'YUGAGRO 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/yugagro-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'Pharmtech and Ingredients 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/pharmtech-and-ingredients-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'WOODEX 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/woodex-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}, {name: 'Dairy Tech 2026', url: 'https://exhibitors-itegroup.exhibitoronlinemanual.com/dairy-tech-2026/en/Exhibitor', domain: 'https://exhibitors-itegroup.exhibitoronlinemanual.com'}],
    apifyUrl: 'https://apify.com/skython/xporience-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'gsma-mwc-exhibitor-list-scraper',
    slug: 'gsma-mwc-exhibitor-list-scraper',
    name: 'GSMA MWC Exhibitor List Scraper',
    shortName: 'GSMA MWC Exhibitor List Scraper',
    platform: 'GSMA MWC',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from GSMA MWC events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.mwcbarcelona.com/exhibitors/36500-1tik-by-intaj-digital",
      "company_name": "1tik by Intaj Digital",
      "company_country": "ALGERIA",
      "company_website": "https://www.intaj-dz.com/",
      "company_email": "lies@intaj.ai",
      "company_phone": "+213 670878351",
      "social_url_linkedin": "https://www.linkedin.com/company/111112072/admin/dashboard/",
      "social_url_facebook": "https://www.facebook.com/intajalgeria",
      "hall_stands": "Hall 8.0 – 4YFN & Partner District Stand 8.0E42.4",
      "company_type": "Country Pavilion Exhibitor",
      "founding_year": "2013",
      "is_startup": true,
      "product_categories": ["ARTIFICIAL INTELLIGENCE", "BIG DATA / ANALYTICS", "ENTERPRISE SOLUTIONS", "DIGITAL MARKETING / ADTECH", "IMPACT / SOCIAL INNOVATION"]
    },
    events: [{name: 'MWC Barcelona 2026', url: 'https://www.mwcbarcelona.com/exhibitors', domain: 'https://www.mwcbarcelona.com'}, {name: 'MWC Shanghai 2026', url: 'https://www.mwcshanghai.com/exhibitors', domain: 'https://www.mwcshanghai.com'}, {name: 'MWC Kigali 2026', url: 'https://www.mwckigali.com/exhibitors', domain: 'https://www.mwckigali.com'}, {name: '4FYN Barcelona 2026', url: 'https://www.4yfn.com/exhibitors', domain: 'https://www.4yfn.com'}, {name: 'MWC Doha 2026', url: 'https://www.mwcdoha.com/exhibitors', domain: 'https://www.mwcdoha.com'}],
    apifyUrl: 'https://apify.com/skython/gsma-mwc-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'xporience-exhibitor-list-scraper-v2',
    slug: 'xporience-exhibitor-list-scraper-v2',
    name: 'Xporience Exhibitor List Scraper V2',
    shortName: 'Xporience Exhibitor List Scraper V2',
    platform: 'Xporience',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Xporience events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://exhibitors.gulfood.com/gulfood-2026/Exhibitor/ExbDetails/11er-nahrungsmittel-gmbh",
      "company_name": "11er Nahrungsmittel GmbH",
      "company_country": "Austria",
      "company_website": "https://www.11er.at",
      "social_url_linkedin": "https://at.linkedin.com/company/11er-nahrungsmittel",
      "social_url_facebook": "https://www.facebook.com/11erkartoffelspezialitaeten/",
      "social_url_instagram": "https://www.instagram.com/11ergenusswelt/",
      "social_url_youtube": "https://www.youtube.com/user/elferaustria",
      "hall_stands": "Stand No- 5-111, South Hall 1",
      "product_categories": ["Specialty Food", "Snacks", "Private Label", "Halal and Kosher Food", "Frozen Food", "Value-Added Food"]
    },
    events: [{name: 'Gitex Africa 2026', url: 'https://exhibitors.gitexafrica.com/gitex-africa-2026/Exhibitor', domain: 'https://exhibitors.gitexafrica.com/gitex-africa-2026'}, {name: 'Gitex Africa 2026', url: 'https://exhibitors.gitex.com/gitex-africa-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-africa-2026'}, {name: 'GITEX EUROPE 2026', url: 'https://exhibitors.gitexeurope.com/gitex-europe-2026/Exhibitor', domain: 'https://exhibitors.gitexeurope.com/gitex-europe-2026'}, {name: 'GITEX EUROPE 2026', url: 'https://exhibitors.gitex.com/gitex-europe-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-europe-2026'}, {name: 'GISEC Global 2026', url: 'https://exhibitors.gisec.ae/gisec-global-2026/Exhibitor', domain: 'https://exhibitors.gisec.ae/gisec-global-2026'}, {name: 'GISEC Global 2026', url: 'https://exhibitors.gitex.com/gisec-global-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gisec-global-2026'}, {name: 'Dubai International Boat Show 2026', url: 'https://exhibitors.gitex.com/dibs-2026/Exhibitor/', domain: 'https://exhibitors.gitex.com/dibs-2026'}, {name: 'Dubai International Boat Show 2026', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/dibs-2026/Exhibitor/', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/dibs-2026'}, {name: 'AI Everything GLOBAL 2026', url: 'https://exhibitors.gitex.com/ai-everything-global-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/ai-everything-global-2026'}, {name: 'AI Everything GLOBAL 2026', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/ai-everything-global-2026/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/ai-everything-global-2026'}, {name: 'GITEX GLOBAL 2025', url: 'https://exhibitors.gitex.com/gitex-global-2025/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-global-2025'}, {name: 'GITEX GLOBAL 2026', url: 'https://exhibitors.gitex.com/gitex-global-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-global-2026'}, {name: 'Fintech Surge 2025', url: 'https://exhibitors.gitex.com/fintech-surge-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/fintech-surge-2025'}, {name: 'Fintech Surge 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/fintech-surge-2025/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/fintech-surge-2025'}, {name: 'Future Blockchain Summit 2025', url: 'https://exhibitors.gitex.com/future-blockchain-summit-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/future-blockchain-summit-2025'}, {name: 'Future Blockchain Summit 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/future-blockchain-summit-2025/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/future-blockchain-summit-2025'}, {name: 'Dubai International Boat Show 2025', url: 'https://exhibitors.gitex.com/dibs-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/dibs-2025'}, {name: 'Dubai International Boat Show 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/dibs-2025/Exhibitor/', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/dibs-2025'}, {name: 'GITEX EUROPE 2025', url: 'https://exhibitors.gitex.com/gitex-europe-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/gitex-europe-2025'}, {name: 'GITEX EUROPE 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-europe-2025/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-europe-2025'}, {name: 'Expand North Star 2025', url: 'https://exhibitors.expandnorthstar.com/expand-north-star-2025/Exhibitor', domain: 'https://exhibitors.expandnorthstar.com/expand-north-star-2025'}, {name: 'Expand North Star 2025', url: 'https://exhibitors.gitex.com/expand-north-star-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/expand-north-star-2025'}, {name: 'AI Everything GLOBAL 2025', url: 'https://exhibitors.gitex.com/ai-everything-global-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/ai-everything-global-2025'}, {name: 'AI Everything GLOBAL 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/ai-everything-global-2025/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/ai-everything-global-2025'}, {name: 'Gitex Africa 2025', url: 'https://exhibitors.gitexafrica.com/gitex-africa-2025/Exhibitor', domain: 'https://exhibitors.gitexafrica.com/gitex-africa-2025'}, {name: 'Gitex Africa 2025', url: 'https://exhibitors.gitex.com/gitex-africa-2025/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-africa-2025'}, {name: 'Gulfood 2026', url: 'https://exhibitors.gulfood.com/gulfood-2026/Exhibitor', domain: 'https://exhibitors.gulfood.com/gulfood-2026'}, {name: 'Gulfood 2026', url: 'https://exhibitors.gitex.com/gulfood-2026/Exhibitor/', domain: 'https://exhibitors.gitex.com/gulfood-2026'}, {name: 'Gulfood Manufacturing 2025', url: 'https://exhibitors.gulfoodmanufacturing.com/gulfood-manufacturing-2025/Exhibitor', domain: 'https://exhibitors.gulfoodmanufacturing.com/gulfood-manufacturing-2025'}, {name: 'Gulfood Manufacturing 2025', url: 'https://exhibitors.gitex.com/gulfood-manufacturing-2025/Exhibitor/', domain: 'https://exhibitors.gitex.com/gulfood-manufacturing-2025'}, {name: 'Gitex Future Health Africa 2026', url: 'https://exhibitors.gitexfuturehealth.com/gitex-future-health-africa-2026/Exhibitor', domain: 'https://exhibitors.gitexfuturehealth.com/gitex-future-health-africa-2026'}, {name: 'Gitex Future Health Africa 2026', url: 'https://exhibitors.gitex.com/gitex-future-health-africa-2026/Exhibitor/', domain: 'https://exhibitors.gitex.com/gitex-future-health-africa-2026'}, {name: 'AI Everything Egypt 2026', url: 'https://exhibitors.aieverythingegypt.com/ai-mea-egypt-2026/Exhibitor', domain: 'https://exhibitors.aieverythingegypt.com/ai-mea-egypt-2026'}, {name: 'AI Everything Egypt 2026', url: 'https://exhibitors.gitex.com/ai-mea-egypt-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/ai-mea-egypt-2026'}, {name: 'Gitex Asia 2026', url: 'https://exhibitors.gitexasia.com/gitex-asia-2026/Exhibitor', domain: 'https://exhibitors.gitexasia.com/gitex-asia-2026'}, {name: 'Gitex Asia 2026', url: 'https://exhibitors.gitex.com/gitex-asia-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-asia-2026'}, {name: 'Gitex Nigeria 2025', url: 'https://exhibitors.gitex.com/gitex-nigeria-2025/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-nigeria-2025'}, {name: 'Gitex Nigeria 2025', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-nigeria-2025/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-nigeria-2025'}, {name: 'Gitex Nigeria 2026', url: 'https://exhibitors.gitex.com/gitex-nigeria-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gitex-nigeria-2026'}, {name: 'Gitex Nigeria 2026', url: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-nigeria-2026/Exhibitor', domain: 'https://exhibitors-dwtc.exhibitoronlinemanual.com/gitex-nigeria-2026'}, {name: 'Expand North Star 2026', url: 'https://exhibitors.expandnorthstar.com/expand-north-star-2026/Exhibitor', domain: 'https://exhibitors.expandnorthstar.com/expand-north-star-2026'}, {name: 'Expand North Star 2026', url: 'https://exhibitors.gitex.com/expand-north-star-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/expand-north-star-2026'}, {name: 'Gulfood Manufacturing 2026', url: 'https://exhibitors.gulfoodmanufacturing.com/gulfood-manufacturing-2026/Exhibitor', domain: 'https://exhibitors.gulfoodmanufacturing.com/gulfood-manufacturing-2026'}, {name: 'Gulfood Manufacturing 2026', url: 'https://exhibitors.gitex.com/gulfood-manufacturing-2026/Exhibitor', domain: 'https://exhibitors.gitex.com/gulfood-manufacturing-2026'}],
    apifyUrl: 'https://apify.com/skython/xporience-exhibitor-list-scraper-2',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'afag-messe-exhibitor-list-scraper',
    slug: 'afag-messe-exhibitor-list-scraper',
    name: 'AFAG Messe Exhibitor List Scraper',
    shortName: 'AFAG Messe Exhibitor List Scraper',
    platform: 'AFAG Messe',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from AFAG Messe events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.interlift.de/en/exhibitor-search#/detail/BKG-Bunse-Aufzuge-GmbH--136835",
      "company_name": "BKG Bunse Aufzüge GmbH",
      "company_address": "Merseburger Str. 5, Paderborn, 33106, Germany",
      "company_country": "Germany",
      "company_website": "www.lifts.de",
      "company_email": "bkg@lifts.de",
      "company_phone": "+49-5251-1733-0",
      "hall_stands": "Hall 3C | D402",
      "co_exhibitors": "Ceita SRL Compressori Ed Impianti",
      "contact_persons": [
        {
          "name": "Markus Reiling",
          "email": "markus.****@lifts.de",
          "position": "Vertriebsleitung",
        }
      ],
      "product_categories": [
        {
          "title": "Elevators",
          "subcategories": [
            {
              "title": "Small goods elevators",
              "subcategories": null
            },
            {
              "title": "Elevators for ships and yachts",
              "subcategories": null
            },
            {
              "title": "Elevators for freight transport",
              "subcategories": null
            }
          ]
        }
      ]
    },
    events: [{name: 'akustika 2026', url: 'https://www.akustika-nuernberg.de/en/exhibitor-search#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.akustika-nuernberg.de'}, {name: 'Consumenta 2026', url: 'https://www.consumenta.de/ausstellerverzeichnis/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.consumenta.de'}, {name: 'eltec 2025', url: 'https://www.eltec-messe.de/ausstellerverzeichnis/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.eltec-messe.de'}, {name: 'Freizeit Touristik & Garten 2026', url: 'https://www.freizeitmesse.de/ausstellerverzeichnis/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.freizeitmesse.de'}, {name: 'HOGA 2027', url: 'https://www.hoga-messe.de/ausstellerverzeichnis/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.hoga-messe.de'}, {name: 'interlift 2027', url: 'https://www.interlift.de/en/exhibitor-search#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.interlift.de'}, {name: 'ITB Berlin 2026', url: 'https://www.itb.com/en/itb-berlin-for-visitors/exhibitor-list#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.itb.com'}, {name: 'SicherheitsExpo Berlin 2025', url: 'https://www.sicherheitsexpo.de/en/berlin/exhibitors/aussteller-exhibitors-2025/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.sicherheitsexpo.de'}, {name: 'SicherheitsExpo Munich 2026', url: 'https://www.sicherheitsexpo.de/en/exhibitors/aussteller-exhibitors-2026/#/suche/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.sicherheitsexpo.de'}, {name: 'Stone+tec 2026', url: 'https://www.stone-tec.com/en/exhibitor-search#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.stone-tec.com'}, {name: 'The Elevator Show 2026', url: 'https://www.elevatorshowdubai.com/en/aussteller-und-produktverzeichnis/#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.elevatorshowdubai.com'}, {name: 'Whiskey Messe 2026', url: 'https://www.whiskey-messe.de/en/exhibitor-search#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.whiskey-messe.de'}, {name: 'Grüne Woche 2026', url: 'https://www.gruenewoche.de/en/visit/our-exhibitors#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.gruenewoche.de'}, {name: 'Out Venture Berlin 2026', url: 'https://www.outventure-berlin.de/en/exhibitor-list#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=ALL', domain: 'https://www.outventure-berlin.de'}, {name: 'gedatec 2026', url: 'https://www.gedatec.berlin/en/visit/exhibitors-products#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.gedatec.berlin'}, {name: 'Bazaar Berlin 2026', url: 'https://www.bazaar-berlin.de/en/about/exhibitor-overview#/search/f=h-entity_orga;v_sg=0;v_fg=0;v_fpa=FUTURE', domain: 'https://www.bazaar-berlin.de'}],
    apifyUrl: 'https://apify.com/skython/afag-messe-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'messe-stuttgart-exhibitor-list-scraper',
    slug: 'messe-stuttgart-exhibitor-list-scraper',
    name: 'Messe Stuttgart Exhibitor List Scraper',
    shortName: 'Messe Stuttgart Exhibitor List Scraper',
    platform: 'Messe Stuttgart',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe Stuttgart events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.messe-stuttgart.de/tc/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor/489189",
      "company_name": "Atera GmbH",
      "company_address": "Im Herrach 1, Leutkirch im Allgäu, BW, 88299, Germany",
      "company_country": "Germany",
      "company_website": "www.atera.de",
      "company_email": "info@atera.de",
      "company_phone": "+49 7561 - 9 83 44 - 0",
      "social_url_linkedin": "https://de.linkedin.com/company/atera1963",
      "social_url_instagram": "https://instagram.com/atera.adventures/",
      "social_url_youtube": "https://youtube.com/@atera1963",
      "social_url_pinterest": "https://pinterest.de/atera1963",
      "hall_stands": "Hall 4 4L30",
      "fairs": "Touristik & Caravaning Leipzig",
      "contact_persons": [
        {
          "name": "Andreas Weber",
          "email": "awe***@atera.de",
          "phone": "+49 151 2153****",
          "title": "Sales Manager"
        }
      ],
      "product_categories": [
        {
          "title": "Fahrrad & Outdoor",
          "subcategories": [
            {
              "title": "Bike",
              "subcategories": [
                {
                  "title": "Bicycle racsystems",
                  "subcategories": null
                }
              ]
            }
          ]
        }
      ]
    },
    events: [{name: 'AMB 2026', url: 'https://www.messe-stuttgart.de/amb/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/amb'}, {name: 'Animal 2026', url: 'https://www.messe-stuttgart.de/animal/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/animal'}, {name: 'Bbq Days 2026', url: 'https://www.messe-stuttgart.de/bbq-days/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/bbq-days'}, {name: 'Biohacking Days 2026', url: 'https://www.messe-stuttgart.de/biohacking/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/biohacking'}, {name: 'Brawo 2026', url: 'https://www.messe-stuttgart.de/brawo/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/brawo'}, {name: 'CastForge 2026', url: 'https://www.messe-stuttgart.de/castforge/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/castforge'}, {name: 'CMT 2026', url: 'https://www.messe-stuttgart.de/cmt/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/cmt'}, {name: 'Fahrrad- & WanderReisen 2026', url: 'https://www.messe-stuttgart.de/fahrrad/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/fahrrad'}, {name: 'Good Choice 2026', url: 'https://www.messe-stuttgart.de/goodchoice//ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/goodchoice'}, {name: 'Familie & Heim 2026', url: 'https://www.messe-stuttgart.de/familie/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/familie'}, {name: 'Food Und Feines 2026', url: 'https://www.messe-stuttgart.de/food-feines/ausstellung/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/food-feines'}, {name: 'Garten 2026', url: 'https://www.messe-stuttgart.de/garten/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/garten'}, {name: 'GELATISSIMO 2026', url: 'https://www.messe-stuttgart.de/gelatissimo/en/exhibition/trade-fair-centre-exhibitor-index/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/gelatissimo'}, {name: 'GrindingHub 2026', url: 'https://www.grindinghub.de/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.grindinghub.de/en'}, {name: 'i-mobility 2026', url: 'https://www.messe-stuttgart.de/i-mobility/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/i-mobility'}, {name: 'infotage FACHDENTAL Frankfurt 2026', url: 'https://www.messe-stuttgart.de/infotagefachdental-frankfurt/ausstellung/unternehmen-produkte/ausstellerverzeichnis-der-infotage-fachdental-frankfurt-2026/#/exhibitor?eventIds=37736', domain: 'https://www.messe-stuttgart.de/infotagefachdental-frankfurt'}, {name: 'infotage FACHDENTAL Leipzig 2026', url: 'https://www.messe-stuttgart.de/infotagefachdental-leipzig/besucher/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/infotagefachdental-leipzig'}, {name: 'infotage FACHDENTAL München 2026', url: 'https://www.messe-stuttgart.de/infotagefachdental-muenchen/besucher/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/infotagefachdental-muenchen'}, {name: 'infotage FACHDENTAL Stuttgart 2026', url: 'https://www.messe-stuttgart.de/infotagefachdental-stuttgart/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/infotagefachdental-stuttgart'}, {name: 'interbad 2026', url: 'https://www.messe-stuttgart.de/interbad/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/interbad'}, {name: 'INTERGASTRA 2026', url: 'https://www.messe-stuttgart.de/intergastra/en/exhibition/trade-fair-centre-exhibitor-index/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/intergastra'}, {name: 'Invest 2026', url: 'https://www.messe-stuttgart.de/invest/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/invest'}, {name: 'Kreativ 2026', url: 'https://www.messe-stuttgart.de/kreativ/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/kreativ'}, {name: 'Marktdesgutengeschmacks 2026', url: 'https://www.messe-stuttgart.de/marktdesgutengeschmacks/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/marktdesgutengeschmacks'}, {name: 'medizin 2026', url: 'https://www.messe-stuttgart.de/medizin/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/medizin'}, {name: 'NORTEC', url: 'https://www.messe-stuttgart.de/nortec/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/nortec'}, {name: 'PFLEGE PLUS 2026', url: 'https://www.messe-stuttgart.de/pflege/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/pflege'}, {name: 'Quantum Effects 2026', url: 'https://www.messe-stuttgart.de/quantum-effects/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/quantum-effects'}, {name: 'R+T 2027', url: 'https://www.messe-stuttgart.de/r-t/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/r-t'}, {name: 'Reisen & Caravaning Hamburg 2026', url: 'https://www.messe-stuttgart.de/reisenhamburg/en/exhibition/exhibitors-products/online-exhibitor-directory-of-reisen-caravaning-hamburg-2026/#/exhibitor', domain: 'https://www.messe-stuttgart.de/reisenhamburg'}, {name: 'Selbstausbau 2026', url: 'https://www.messe-stuttgart.de/selbstausbau/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/selbstausbau'}, {name: 'Spielemesse 2026', url: 'https://www.messe-stuttgart.de/spielemesse/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/spielemesse'}, {name: 'Südback 2026', url: 'https://www.messe-stuttgart.de/suedback/en/exhibition/trade-fair-centre-exhibitor-index/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/suedback'}, {name: 'SÜFFA 2026', url: 'https://www.messe-stuttgart.de/sueffa/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/sueffa'}, {name: 'TecStyle Visions 2027', url: 'https://www.messe-stuttgart.de/tecstyle-visions/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/tecstyle-visions'}, {name: 'Therapro 2026', url: 'https://www.messe-stuttgart.de/therapro/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/therapro'}, {name: 'Touristik & Caravaning Leipzig 2025', url: 'https://www.messe-stuttgart.de/tc/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/tc'}, {name: 'Volta-X 2027', url: 'https://www.messe-stuttgart.de/volta-x/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/volta-x'}, {name: 'zukunfthaus 2026', url: 'https://www.messe-stuttgart.de/zukunfthaus/ausstellung/unternehmen-produkte/ausstellerverzeichnis/#/exhibitor', domain: 'https://www.messe-stuttgart.de/zukunfthaus'}, {name: 'VISION 2026', url: 'https://www.messe-stuttgart.de/vision/en/exhibition/exhibitors-products/exhibitor-index/#/exhibitor', domain: 'https://www.messe-stuttgart.de/vision'}],
    apifyUrl: 'https://apify.com/skython/messe-stuttgart-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  },
  {
    id: 'messe-essen-exhibitor-list-scraper',
    slug: 'messe-essen-exhibitor-list-scraper',
    name: 'Messe Essen Exhibitor List Scraper',
    shortName: 'Messe Essen Exhibitor List Scraper',
    platform: 'Messe Essen',
    category: 'Trade Shows',
    dataType: 'Exhibitor Data',
    description: 'Extract structured exhibitor and company information from Messe Essen events.',
    exampleOutput: {
      "exhibitor_profile_url": "https://www.ipm-essen.de/world-trade-fair/exhibitor-list/detail/abz-seeds-gourmet-strawberries--6f876",
      "company_name": "ABZ Seeds - Gourmet Strawberries",
      "company_address": "Vleetweg 12, NL 1619 PR Andijk",
      "company_country": "NL",
      "company_website": "http://www.abz-strawberry.nl",
      "social_url_linkedin": "https://www.linkedin.com/company/abz-seeds-gourmet-strawberries/",
      "social_url_facebook": "https://www.facebook.com/profile.php?id=100006888789935",
      "social_url_instagram": "https://www.instagram.com/abz_strawberry/",
      "social_url_youtube": "https://www.youtube.com/channel/UC747IT7CU3SOqYNKXD3YTIg",
      "hall_stands": "Hall 1 Stand 1E38",
      "contact_person": [
        {
          "name": "Ilona Smith",
          "email": "ilona.****@abz-strawberry.nl",
          "phone": "+31 63004****"
        }
      ],
      "product_groups": [
        {
          "title": "Plants",
          "subgroups": [
            {
              "title": "Flowering pot plants",
              "subgroups": null
            },
            {
              "title": "Vegetables",
              "subgroups": null
            }
          ]
        }
      ]
    },
    events: [{name: 'REISE + CAMPING 2026', url: 'https://www.reise-camping.de/reise-camping/ausstellerliste/', domain: 'https://www.reise-camping.de'}, {name: 'SHK+E ESSEN 2026', url: 'https://www.shke-essen.de/sectoral-meeting-place/exhibitor-list/', domain: 'https://www.shke-essen.de'}, {name: 'METPACK 2026', url: 'https://www.metpack.de/market-leader/exhibitor-list/', domain: 'https://www.metpack.de'}, {name: 'IPM ESSEN 2026', url: 'https://www.ipm-essen.de/world-trade-fair/exhibitor-list/', domain: 'https://www.ipm-essen.de'}, {name: 'FAHRRAD ESSEN 2026', url: 'https://www.fahrrad-essen.de/wichtigste-fahrradmesse-in-nrw/ausstellerliste/', domain: 'https://www.fahrrad-essen.de'}, {name: 'SCHWEISSEN & SCHNEIDEN 2025', url: 'https://www.schweissen-schneiden.com/joining-cutting-surfacing/exhibitor-list/', domain: 'https://www.schweissen-schneiden.com'}, {name: 'SECURITY ESSEN 2026', url: 'https://www.security-essen.de/impetus_provider/exhibitor-list/', domain: 'https://www.security-essen.de'}, {name: 'MHH ERLEBNISWELTEN 2026', url: 'https://www.mhh-essen.de/nrws-groesste-verbrauchermesse/ausstellerliste/', domain: 'https://www.mhh-essen.de'}, {name: 'ESSEN MOTOR SHOW 2026', url: 'https://www.essen-motorshow.de/car-exhibition/exhibitor-list/', domain: 'https://www.essen-motorshow.de'}, {name: 'EURO Defence Expo 2026', url: 'https://www.eurodefenceexpo.de/defence-industry/exhibitor-list/', domain: 'https://www.eurodefenceexpo.de'}],
    apifyUrl: 'https://apify.com/skython/messe-essen-exhibitor-list-scraper',
    related: ['exhibitor-list-scraper', 'map-your-show-exhibitor-list-scraper', 'messe-frankfurt-exhibitor-list-scraper']
  }
];

/** Helper: find a scraper by slug */
window.SKYTHON_findScraper = function (slug) {
  return window.SKYTHON_SCRAPERS.find(function (s) { return s.slug === slug; });
};

/** Helper: find multiple scrapers by slug array */
window.SKYTHON_findScrapers = function (slugs) {
  return slugs.map(function (slug) { return window.SKYTHON_findScraper(slug); }).filter(Boolean);
};
