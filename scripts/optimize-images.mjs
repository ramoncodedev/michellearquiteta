// npm run imagem                      -> converte tudo de _originais/ para WebP
// npm run imagem -- C:\fotos\x.jpg    -> importa a foto para _originais/novas/ e converte
// Gera as imagens do site e o índice src/data/images.json
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'
import { PROJECTS, coverOf } from '../src/data/projects.js'

const NOVAS = '_originais/novas'
const slug = (f) => path.parse(f).name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
fs.mkdirSync(NOVAS, { recursive: true })
for (const file of process.argv.slice(2)) {
  fs.copyFileSync(file, path.join(NOVAS, slug(file) + path.extname(file).toLowerCase()))
  console.log('importada:', slug(file))
}

const INSTA = '_originais/instagram'
const ANEXO = '_originais/anexos'
const insta = fs.readdirSync(INSTA)
const ig = (n) => path.join(INSTA, insta.find((f) => f.startsWith(String(n).padStart(2, '0') + '_')))
const at = (f) => path.join(ANEXO, f)

const map = {
  // retratos
  'michelle-estudio': at('1.png'),
  'michelle-pb': ig(28),
  'michelle-flat': at('8.png'),
  // CASACOR
  'casacor-banheiro': ig(40),
  'casacor-bancada': ig(25),
  'casacor-jardim': ig(27),
  'casacor-textura': ig(26),
  'casacor-michelle': ig(46),
  // Flats Kauai Beach
  'carneiros-jantar': ig(52),
  'carneiros-estar': ig(51),
  'carneiros-sala': ig(57),
  'carneiros-quarto': ig(60),
  'carneiros-cama': ig(58),
  'carneiros-integrado': ig(53),
  'carneiros-varanda': ig(54),
  // Boa Viagem
  'boaviagem-jantar': ig(3),
  'boaviagem-noite': ig(4),
  'boaviagem-adega': ig(0),
  'boaviagem-quarto': ig(2),
  'boaviagem-suite': ig(1),
  'boaviagem-servico': ig(7),
  // Beira Rio
  'beirario-estar': ig(16),
  'beirario-suite': ig(14),
  'beirario-tv': ig(17),
  // Casa com lazer
  'casa-piscina': ig(33),
  'casa-jantar': at('7.png'),
  // Loja
  'loja-araras': ig(64),
  'loja-atendimento': ig(63),
  'loja-marca': ig(50),
  // Cozinhas
  'cozinha-marmore': ig(80),
  'cozinha-ilha': ig(79),
  'cozinha-torre': ig(81),
  'cozinha-clara': ig(20),
  'cozinha-setorizada': ig(19),
  // Infantil
  'infantil-rosa': ig(75),
  'infantil-azul': ig(74),
  'infantil-armario': ig(73),
  'infantil-espacial': ig(13),
  'infantil-lua': ig(12),
  // Gravatá
  'gravata-fachada': ig(69),
  'gravata-entrada': ig(68),
  // Salas
  'sala-estar': at('3.png'),
  'sala-jantar': at('2.png'),
  'sala-integrada': ig(21),
  'sala-tv': ig(23),
  'sala-gourmet': ig(9),
  'varanda-hidro': ig(15),
  'hall-elevador': ig(10),
  // Comercial
  'clinica-infusao': ig(77),
  'clinica-consultorio': ig(78),
  'espera-ripado': ig(71),
  'espera-janela': ig(72),
  'studio-pilates': at('10.png'),
  'evento-salao': at('5.webp'),
}

for (const f of fs.readdirSync(NOVAS)) map[slug(f)] = path.join(NOVAS, f)

// capturas de vídeo do Instagram com tarja preta embutida
const TRIM = ['beirario-suite', 'infantil-espacial', 'infantil-lua', 'cozinha-setorizada', 'sala-tv']

fs.mkdirSync('public/images', { recursive: true })
fs.mkdirSync('public/og', { recursive: true })
const index = {}
for (const [name, src] of Object.entries(map)) {
  let base = sharp(src).rotate()
  if (TRIM.includes(name)) base = sharp(await base.trim({ background: '#000000', threshold: 30 }).png().toBuffer())
  const full = await base.clone().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(`public/images/${name}.webp`)
  const small = await base.clone().resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 76 }).toFile(`public/images/${name}-sm.webp`)
  index[name] = { w: full.width, h: full.height, sw: small.width }
}
fs.writeFileSync('src/data/images.json', JSON.stringify(index))

await sharp(ig(28)).extract({ left: 575, top: 300, width: 470, height: 470 }).resize(240).webp({ quality: 84 }).toFile('public/images/michelle-avatar.webp')
await sharp('public/images/casacor-bancada.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile('public/og-image.jpg')
for (const p of PROJECTS) {
  await sharp(`public/images/${coverOf(p)}.webp`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile(`public/og/${p.slug}.jpg`)
}
console.log(Object.keys(index).length, 'imagens otimizadas')
