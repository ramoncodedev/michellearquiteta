// Dados do escritório. Tudo aqui veio do Instagram dela; o que falta confirmar está no README.
export const WHATSAPP = '5581997280293'
export const PHONE_LABEL = '(81) 99728-0293'
export const INSTAGRAM = 'https://www.instagram.com/michellepadilhaarquitetura/'
export const CTA_LABEL = 'Conversar sobre meu projeto'
export const DEFAULT_MESSAGE = 'Olá Michelle! Vamos conversar sobre meu projeto?'

export const waLink = (text = DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export const NAV = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'processo', label: 'Processo' },
  { id: 'contato', label: 'Contato' },
]

export const SERVICES = [
  { title: 'Arquitetura residencial', text: 'Casas, apartamentos e flats desenhados a partir da sua rotina, da planta à marcenaria.', image: 'boaviagem-jantar' },
  { title: 'Arquitetura comercial', text: 'Lojas, clínicas e estúdios que acolhem o cliente, organizam a operação e reforçam a sua marca.', image: 'loja-araras' },
  { title: 'Construção e reforma', text: 'Tiro o projeto do papel com parceiros de obra, marcenaria, pedras e iluminação alinhados ao desenho.', image: 'casa-piscina' },
  { title: 'Ambientação', text: 'Escolho mobiliário, arte, tecidos e plantas para o espaço ganhar a sua personalidade.', image: 'carneiros-sala' },
  { title: 'Consultoria', text: 'Ajudo você a decidir layout, materiais e compras com segurança.', image: 'cozinha-marmore' },
  { title: 'Pós-produção', text: 'Faço os ajustes finais para o ambiente ficar pronto para viver e para fotografar.', image: 'casacor-bancada' },
]

export const PROCESS = [
  { step: '01', title: 'Conversa e planta', image: 'carneiros-integrado', alt: 'Michelle Padilha em um flat que projetou na Praia dos Carneiros', text: 'Entendo quem vai viver ali, o que incomoda hoje e o que não pode faltar. A partir das medidas, desenho o layout.' },
  { step: '02', title: 'Volumes e layout', image: 'sala-integrada', alt: 'Projeto em 3D de sala e jantar integrados', text: 'Paredes, circulação e móveis ganham forma. É aqui que um pilar vira sapateira e a varanda vira sala.' },
  { step: '03', title: 'Materiais e marcenaria', image: 'casacor-bancada', alt: 'Detalhe de bancada em pedra natural com cubas', text: 'Defino com você madeiras, pedras, cores e planejados, e apresento tudo em 3D antes de qualquer compra.' },
  { step: '04', title: 'Luz e ambientação', image: 'loja-marca', alt: 'Parede com luz indireta, planta e a marca da loja Vista Bah', text: 'Simulo as cenas de iluminação e completo o espaço com arte, plantas e objetos. Aí ele vira casa.' },
]

export const PILLARS = [
  { title: 'Sob medida de verdade', text: 'Parto da necessidade e da personalidade de quem vai usar o espaço.' },
  { title: 'Você vê antes', text: 'Apresento em 3D e simulo a luz para você decidir com clareza.' },
  { title: 'Natureza por perto', text: 'Uso materiais biofílicos, verde e luz natural para trazer bem-estar.' },
  { title: 'Espaço que rende', text: 'Desenho planejados que escondem o que pesa e liberam o que importa.' },
]

export const SHOWS = [
  { name: 'CASACOR PE 2025', label: 'Mostra · assinatura solo', detail: 'Sementes de Amanhã: o jardim central e o banheiro do térreo.', slug: 'sementes-de-amanha', tone: 'olive', image: 'casacor-jardim', alt: 'Jardim central do Sementes de Amanhã, na CASACOR Pernambuco 2025' },
  // sem "image" até termos uma foto do ambiente de 2024
  { name: 'CASACOR PE 2024', label: 'Mostra · em parceria', detail: 'Ambiente em parceria com Renata Vilanova.', year: '2024', tone: 'sand' },
  { name: 'TV Guararapes', label: 'Na mídia', detail: 'Entrevista ao VEM PE sobre o espaço Sementes de Amanhã.', slug: 'sementes-de-amanha', tone: 'gold', image: 'casacor-michelle', alt: 'Michelle Padilha no banheiro que assinou na CASACOR Pernambuco 2025' },
]

export const PLACES = ['Boa Viagem', 'Beira Rio', 'Bairro do Recife', 'Praia dos Carneiros', 'Gravatá']

export const FAQ = [
  { q: 'Que tipo de projeto você faz?', a: 'Faço arquitetura residencial e comercial, construção e reforma, ambientação, consultoria e pós-produção.' },
  { q: 'Consigo ver o resultado antes da obra?', a: 'Sim. Apresento o projeto em 3D e, quando há automação, simulo a iluminação com as cenas do dia a dia.' },
  { q: 'Você atende fora do Recife?', a: 'Já tenho projetos na Praia dos Carneiros e em Gravatá. Conte onde fica o seu imóvel para combinarmos como atender.' },
  { q: 'Meu apartamento é pequeno. Vale a pena um projeto?', a: 'É onde o desenho mais aparece. Nos flats de Carneiros, móveis planejados e um ripado separam estar e dormir sem fechar o espaço.' },
  { q: 'Como começamos?', a: 'Me mande uma mensagem no WhatsApp com o tipo de imóvel, o bairro e o que você imagina. A partir daí combinamos a conversa.' },
]
