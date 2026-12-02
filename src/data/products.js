// Dane produktów na stronie /produkty.
// Parametry: wartości orientacyjne, do weryfikacji z kartami technicznymi.
export const productGroups = [
  {
    id: 'geomembrany',
    title: 'Geomembrany',
    intro: 'Hydroizolacja budowli ziemnych, zbiorników i kanałów.',
    items: [
      {
        name: 'Geomembrana PVC',
        material: 'PVC',
        text: 'Elastyczna membrana z polichlorku winylu, odporna chemicznie i łatwa w montażu. Stosowana jako bariera uszczelniająca w inżynierii lądowej i wodnej.',
        specs: [
          ['Grubość', '0,5 – 3,0 mm'],
          ['Temperatury', 'od −30°C do +80°C'],
        ],
        uses: ['zbiorniki (p.poż, retencja wody, stawy, oczka wodne, hodowlane)', 'rowy odwadniające', 'uszczelnienia wysypisk i składowisk odpadów', 'instalacje do przechowywania substancji chemicznych'],
      },
      {
        name: 'Geomembrana HDPE',
        material: 'HDPE',
        text: 'Sztywna membrana z polietylenu o wysokiej gęstości. Bardzo wysoka odporność chemiczna i mechaniczna oraz na promieniowanie UV.',
        specs: [
          ['Grubość', '0,5 – 3,0 mm'],
          ['Temperatury', 'od −60°C do +100°C'],
        ],
        uses: ['wysypiska i składowiska odpadów', 'zbiorniki na ciecze agresywne', 'uszczelnienia kanałów i oczyszczalni'],
      },
      {
        name: 'Geomembrana EPDM',
        material: 'EPDM',
        text: 'Gumowa membrana o dużej elastyczności i odporności na starzenie oraz temperatury. Dobrze sprawdza się w zbiornikach narażonych na promieniowanie UV.',
        specs: [
          ['Grubość', '0,75 – 2,0 mm'],
          ['Temperatury', 'od −45°C do +120°C'],
        ],
        uses: ['zbiorniki wodne i retencyjne', 'kanały i stawy', 'uszczelnienia obiektów hydrotechnicznych'],
      },
    ],
  },
  {
    id: 'geowlokniny',
    title: 'Geowłókniny',
    intro: 'Separacja, filtracja i ochrona warstw w budownictwie lądowym i wodnym.',
    items: [
      {
        name: 'Geowłóknina PES',
        material: 'PES (poliester)',
        text: 'Igłowana geowłóknina z poliestru do separacji i filtracji warstw gruntu.',
        specs: [
          ['Gramatura', '100 – 1200 g/m²'],
          ['Temperatury', 'od −40°C do +150°C'],
        ],
        uses: ['separacja warstw w drogownictwie', 'filtracja w drenażach', 'ochrona geomembran'],
      },
      {
        name: 'Geowłóknina PP',
        material: 'PP (polipropylen)',
        text: 'Geowłóknina z polipropylenu o dobrej odporności chemicznej, do separacji, filtracji i ochrony warstw.',
        specs: [
          ['Gramatura', '100 – 1200 g/m²'],
          ['Temperatury', 'od −60°C do +100°C'],
        ],
        uses: ['ochrona geomembran przed uszkodzeniem', 'drenaż i filtracja wody', 'stabilizacja podłoża'],
      },
    ],
  },
  {
    id: 'membrany-dachowe',
    title: 'Membrany dachowe',
    intro: 'Szczelne pokrycia dachów płaskich, do wykonania na zimno lub na gorąco.',
    items: [
      {
        name: 'Membrana dachowa PVC',
        material: 'PVC',
        text: 'Membrana dachowa z PVC, zgrzewana na gorąco, o wysokiej trwałości i odporności na warunki atmosferyczne.',
        specs: [['Grubość', 'ok. 1,2 – 2,0 mm']],
        uses: ['dachy płaskie', 'dachy zielone i odwrócone'],
      },
      {
        name: 'Membrana dachowa TPO',
        material: 'TPO',
        text: 'Membrana z poliolefin termoplastycznych, odporna na UV i warunki atmosferyczne, łatwa w zgrzewaniu.',
        specs: [['Grubość', '1,2 – 1,8 mm']],
        uses: ['dachy płaskie', 'obiekty przemysłowe i handlowe'],
      },
      {
        name: 'Membrana dachowa EPDM',
        material: 'EPDM',
        text: 'Gumowa membrana dachowa o dużej elastyczności, odporna na starzenie i warunki pogodowe.',
        specs: [['Grubość', '1,2 – 2,0 mm (czasem do 3,0 mm)']],
        uses: ['dachy płaskie', 'dachy o zmiennej geometrii'],
      },
    ],
  },
  {
    id: 'izolacje-termiczne',
    title: 'Izolacje termiczne',
    intro: 'Systemy ocieplenia dachów i przegród o wysokiej efektywności.',
    items: [
      {
        name: 'Wełna mineralna (MW)',
        material: 'MW',
        text: 'Izolacja z wełny mineralnej, niepalna i paroprzepuszczalna.',
        specs: [],
        uses: ['ocieplenie dachów', 'przegrody i ściany'],
      },
      {
        name: 'Pianka PIR',
        material: 'PIR',
        text: 'Sztywna płyta izolacyjna o niskim współczynniku przewodzenia ciepła.',
        specs: [],
        uses: ['dachy płaskie i spadkowe', 'ściany i podłogi'],
      },
      {
        name: 'Polistyren EPS / XPS',
        material: 'EPS / XPS',
        text: 'Płyty z polistyrenu ekspandowanego lub ekstrudowanego, lekkie i łatwe w montażu.',
        specs: [],
        uses: ['fundamenty i posadzki', 'ocieplenie przegród'],
      },
    ],
  },
]
