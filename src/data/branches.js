export const branches = [
  {
    id: 1,
    name: 'Kios Emaspedia Seturan',
    shortName: 'Seturan',
    city: 'Seturan, Sleman',
    region: 'Sleman',
    address:
      'Jl. Selokan Mataram, Kledokan, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281',
    hours: [
      { days: 'Senin – Jumat', time: '09.30 – 19.00' },
      { days: 'Sabtu', time: '09.30 – 18.00' },
      { days: 'Minggu', time: '09.30 – 17.00' },
    ],
    whatsapp: '0895-2917-7177',
    whatsappHref: '6289529177177',
    mapsUrl: 'https://maps.app.goo.gl/pgEvxEXUZeGoVT52A?g_st=ac',
    tag: 'Cabang Utama',
    isFlagship: true,
    isCenter: true,
  },
  {
    id: 2,
    name: 'Emaspedia Godean',
    shortName: 'Godean',
    city: 'Godean, Sleman',
    region: 'Sleman',
    address:
      'Jl. Godean – Ngapak – Kentheng KM 7,5, Area Sawah, Sidomoyo, Kec. Godean, Kabupaten Sleman, DIY',
    hours: [{ days: 'Senin – Sabtu', time: '09.30 – 17.00' }],
    whatsapp: '0851-8700-5700',
    whatsappHref: '6285187005700',
    mapsUrl: 'https://maps.app.goo.gl/Gp8zeP9dQR6v8iLi9',
    tag: 'Cabang Resmi',
    isFlagship: false,
    isCenter: false,
  },
  {
    id: 3,
    name: 'Emaspedia Magelang',
    shortName: 'Magelang',
    city: 'Magelang',
    region: 'Magelang',
    address: 'Jl. Ahmad Yani No. 212, Kedungsari, Kec. Magelang Utara, Kota Magelang, Jawa Tengah 56116',
    hours: [
      { days: 'Senin – Jumat', time: '09.00 – 19.00' },
      { days: 'Sabtu – Minggu', time: '09.00 – 17.00' },
    ],
    whatsapp: '0897-7508-989',
    whatsappHref: '628977508989',
    mapsUrl: 'https://maps.app.goo.gl/DrBXosUjTf1KRRbs8?g_st=ic',
    tag: 'Cabang Resmi',
    isFlagship: false,
    isCenter: false,
  },
  {
    id: 4,
    name: 'Emaspedia Klaten',
    shortName: 'Klaten',
    city: 'Klaten',
    region: 'Klaten',
    address:
      'Jl. Dr. Setiabudi No. 181, Morangan, Karanganom, Kec. Klaten Utara, Kabupaten Klaten, Jawa Tengah',
    addressNote: 'Pertigaan Pohon Ringin MAN 1 Klaten, jalan ke utara 300 m, kanan jalan.',
    hours: [
      { days: 'Senin – Jumat', time: '09.00 – 19.00' },
      { days: 'Sabtu', time: '09.00 – 17.00' },
    ],
    whatsapp: '0851-2257-7577',
    whatsappHref: '6285122577577',
    mapsUrl: 'https://share.google/3sgdxIo7yYxAx0hXB',
    tag: 'Cabang Resmi',
    isFlagship: false,
    isCenter: false,
  },
]

export const branchRegions = ['Semua', 'Sleman', 'Magelang', 'Klaten']

export function googleMapsUrl(branch) {
  if (branch.mapsUrl) return branch.mapsUrl
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Emaspedia ${branch.shortName || branch.city}`,
  )}`
}

export function whatsappUrl(branch) {
  return `https://wa.me/${branch.whatsappHref}`
}

export function mapEmbedUrl(branch) {
  if (!branch) return ''
  const lat = branch.latitude ?? branch.lat
  const lng = branch.longitude ?? branch.lng
  let query
  if (Number.isFinite(Number(lat)) && Number.isFinite(Number(lng))) {
    query = `${Number(lat)},${Number(lng)}`
  } else if (branch.mapQuery) {
    query = branch.mapQuery
  } else {
    query = [branch.name, branch.address, branch.city].filter(Boolean).join(', ')
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&hl=id&output=embed`
}
