import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import {
  BadgeCheck,
  Bike,
  ChefHat,
  Clock,
  Heart,
  Image as ImageIcon,
  MapPin,
  Menu,
  Navigation,
  Pizza,
  Send,
  ShoppingBag,
  Tags,
  Utensils,
  X,
} from 'lucide-react'
import heroPizza from './assets/hero-pizza.jpg'
import margheritaPizza from './assets/pizza-margherita.jpg'
import pepperoniPizza from './assets/pizza-pepperoni.jpg'
import sweetPizza from './assets/pizza-doce.jpg'
import storefrontImage from './assets/fachada-pizzaria.jpg'
import ifoodLogoWhite from './assets/Ifood White Logo PNG - 3000x3000.png'
import food99Logo from './assets/99-food-logo-3-768x860.png'
import keetaLogo from './assets/keeta-seeklogo.png'
import instagramLogo from './assets/instagram-new-2022-seeklogo.svg'
import whatsappLogo from './assets/whatsapp.png'

const navItems = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Como pedir', href: '#como-pedir' },
  { label: 'Canais', href: '#canais' },
  { label: 'Localização', href: '#localizacao' },
]

const categories = ['Todos', 'Mais pedidas', 'Especiais', 'Doces', 'Combos']

const menuItems = [
  {
    name: 'Terracota Pepperoni',
    category: 'Mais pedidas',
    description: 'Pepperoni tostado, mozzarella cremosa, cebola caramelizada e páprica.',
    price: 'R$ 59',
    image: pepperoniPizza,
    badge: 'Mais pedida',
  },
  {
    name: 'Margherita da Casa',
    category: 'Especiais',
    description: 'Molho artesanal, mozzarella fresca, tomate confit e manjericão.',
    price: 'R$ 54',
    image: margheritaPizza,
    badge: 'Artesanal',
  },
  {
    name: 'Chocolate com Morango',
    category: 'Doces',
    description: 'Creme de chocolate, morangos frescos, castanhas tostadas e açúcar fino.',
    price: 'R$ 48',
    image: sweetPizza,
    badge: 'Doce',
  },
  {
    name: 'Combo Forno Alto',
    category: 'Combos',
    description: 'Pizza grande especial, refrigerante 2L e sobremesa para compartilhar.',
    price: 'R$ 89',
    image: heroPizza,
    badge: 'Semana',
  },
]

const quickInfo = [
  { title: 'Aberto hoje', text: 'Todos os dias, 18h às 23h30', icon: Clock },
  { title: 'Retirada e delivery', text: 'Escolha como receber', icon: Bike },
  { title: 'Entrega próxima', text: 'Centro e bairros da região', icon: MapPin },
]

const digitalMenuSteps = [
  { title: 'Abra o cardápio', text: 'Veja sabores, combos e preços.', icon: Utensils },
  { title: 'Escolha seus itens', text: 'Monte seu pedido em poucos passos.', icon: ShoppingBag },
  { title: 'Aguarde ou retire', text: 'Receba em casa ou retire no balcão.', icon: Bike },
]

type DemoKey =
  | 'digital-menu'
  | 'ifood'
  | '99food'
  | 'keeta'
  | 'whatsapp'
  | 'reservation'
  | 'maps'
  | 'instagram'

type DemoContent = {
  title: string
  text: string
  channel: string
  logo?: string
  logoClass?: string
}

const demoChannels: Record<DemoKey, DemoContent> = {
  'digital-menu': {
    title: 'Demonstração de cardápio digital',
    text: 'Em um projeto real, este botão abriria o cardápio completo da pizzaria para consulta de sabores, preços e promoções.',
    channel: 'Cardápio próprio',
  },
  ifood: {
    title: 'Demonstração de canal de pedido',
    text: 'Em um projeto real, este botão direcionaria para o perfil oficial da pizzaria no iFood.',
    channel: 'iFood',
    logo: ifoodLogoWhite,
    logoClass: 'h-12 w-28 object-contain',
  },
  '99food': {
    title: 'Demonstração de canal de pedido',
    text: 'Em um projeto real, este botão direcionaria para o perfil oficial da pizzaria no 99Food.',
    channel: '99Food',
    logo: food99Logo,
    logoClass: 'h-14 w-20 object-contain',
  },
  keeta: {
    title: 'Demonstração de canal de pedido',
    text: 'Em um projeto real, este botão direcionaria para o perfil oficial da pizzaria no Keeta.',
    channel: 'Keeta',
    logo: keetaLogo,
    logoClass: 'h-12 w-24 rounded-md object-cover',
  },
  whatsapp: {
    title: 'Demonstração de atendimento',
    text: 'Em um projeto real, este botão iniciaria uma conversa com o WhatsApp oficial da pizzaria.',
    channel: 'WhatsApp',
    logo: whatsappLogo,
    logoClass: 'h-14 w-14 object-contain',
  },
  reservation: {
    title: 'Demonstração de reserva',
    text: 'Em um projeto real, este botão abriria uma conversa no WhatsApp com uma mensagem pronta para reserva no salão.',
    channel: 'Reserva',
    logo: whatsappLogo,
    logoClass: 'h-14 w-14 object-contain',
  },
  maps: {
    title: 'Demonstração de localização',
    text: 'Em um projeto real, este botão abriria o endereço confirmado do estabelecimento no Google Maps.',
    channel: 'Google Maps',
  },
  instagram: {
    title: 'Demonstração de rede social',
    text: 'Em um projeto real, este botão direcionaria para o perfil oficial da pizzaria no Instagram.',
    channel: 'Instagram',
    logo: instagramLogo,
    logoClass: 'h-14 w-14 object-contain',
  },
}

const deliveryApps: Array<{
  name: string
  demoKey: DemoKey
  theme: string
  logoBox: string
  logo: string
  logoClass: string
}> = [
  {
    name: 'iFood',
    demoKey: 'ifood',
    theme: 'bg-[#ea1d2c] text-white hover:bg-[#ce1524]',
    logo: ifoodLogoWhite,
    logoBox: 'bg-white/15',
    logoClass: 'h-9 w-20 object-contain',
  },
  {
    name: '99Food',
    demoKey: '99food',
    theme: 'bg-[#ffcc00] text-[#211713] hover:bg-[#f2c200]',
    logo: food99Logo,
    logoBox: 'bg-[#fff7cf]',
    logoClass: 'h-10 w-16 object-contain',
  },
  {
    name: 'Keeta',
    demoKey: 'keeta',
    theme: 'bg-[#1f7a4d] text-white hover:bg-[#17613d]',
    logo: keetaLogo,
    logoBox: 'bg-white overflow-hidden',
    logoClass: 'h-9 w-16 object-cover object-center',
  },
]

const contactChannels: Array<{
  title: string
  text: string
  cta: string
  demoKey: DemoKey
  logo: string
  logoClass: string
  theme: string
}> = [
  {
    title: 'WhatsApp oficial',
    text: 'Dúvidas sobre sabores, cupons e atendimento.',
    cta: 'Iniciar conversa',
    demoKey: 'whatsapp',
    logo: whatsappLogo,
    logoClass: 'h-8 w-8 object-contain',
    theme: 'bg-[#0f8f55] text-white hover:bg-[#0a7b48]',
  },
  {
    title: 'Reserva no salão',
    text: 'Combine mesa e horário com a equipe.',
    cta: 'Simular reserva',
    demoKey: 'reservation',
    logo: whatsappLogo,
    logoClass: 'h-8 w-8 object-contain',
    theme: 'bg-[#0f8f55] text-white hover:bg-[#0a7b48]',
  },
  {
    title: 'Siga no Instagram',
    text: 'Novidades, bastidores e sabores da semana.',
    cta: 'Conhecer perfil',
    demoKey: 'instagram',
    logo: instagramLogo,
    logoClass: 'h-8 w-8 object-contain',
    theme: 'bg-[#bf1d72] text-white hover:bg-[#a21862]',
  },
]

const trustItems = [
  { title: 'Fotos dos produtos', icon: ImageIcon },
  { title: 'Preços e promoções claros', icon: Tags },
  { title: 'Horário e localização', icon: Clock },
  { title: 'Canais oficiais de pedido', icon: BadgeCheck },
]

function App() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDemo, setActiveDemo] = useState<DemoKey | null>(null)
  const [isStickyCtaVisible, setIsStickyCtaVisible] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const heroCtaRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activeDemo && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }, [activeDemo])

  useEffect(() => {
    const heroCta = heroCtaRef.current

    if (!heroCta || !('IntersectionObserver' in window)) {
      setIsStickyCtaVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsStickyCtaVisible(!entry.isIntersecting),
      { threshold: 0.1 },
    )

    observer.observe(heroCta)
    return () => observer.disconnect()
  }, [])

  const visibleItems =
    activeCategory === 'Todos'
      ? menuItems
      : [
          ...menuItems.filter((item) => item.category === activeCategory),
          ...menuItems.filter((item) => item.category !== activeCategory),
        ]

  const openDemo = (channel: DemoKey) => {
    setIsMenuOpen(false)
    setActiveDemo(channel)
  }

  const closeDemo = () => dialogRef.current?.close()
  const currentDemo = activeDemo ? demoChannels[activeDemo] : null

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7ead2] text-[#211713]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2b1711]/10 bg-[#f7ead2]/92 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 sm:gap-3" aria-label="Pizzaria Lorem Ipsum">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#9f3f2f] text-[#fff8e8] shadow-sm sm:h-11 sm:w-11">
              <Pizza aria-hidden="true" size={22} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-black uppercase tracking-[0.1em] sm:text-base">Lorem Ipsum</span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-[#8d5140] sm:block">pizza artesanal</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold uppercase tracking-[0.1em] text-[#4a2b22] lg:flex">
            {navItems.map((item) => <a key={item.href} className="nav-link" href={item.href}>{item.label}</a>)}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => openDemo('digital-menu')} className="hidden items-center gap-2 rounded-lg bg-[#1f7a4d] px-5 py-3 text-sm font-black uppercase tracking-[0.08em] text-white shadow-lg shadow-[#1f7a4d]/20 transition hover:-translate-y-0.5 hover:bg-[#17613d] sm:inline-flex">
              <ShoppingBag aria-hidden="true" size={18} />Cardápio digital
            </button>
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2b1711]/15 bg-white/60 text-[#2b1711] sm:h-11 sm:w-11 lg:hidden" onClick={() => setIsMenuOpen((current) => !current)} aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[#2b1711]/10 bg-[#2b1711] px-5 py-5 text-[#fff8e8] lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-2">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="rounded-lg px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>{item.label}</a>
              ))}
              <button type="button" onClick={() => openDemo('digital-menu')} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#f6b23d] px-5 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#2b1711]">
                <ShoppingBag aria-hidden="true" size={18} />Ver cardápio
              </button>
            </nav>
          </div>
        )}
      </header>

      <section id="top" className="paper-texture relative isolate overflow-hidden px-5 pb-8 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:pb-24 lg:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-y-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-x-14 lg:gap-y-6">
          <div className="reveal order-1 w-max rounded-lg border border-[#9f3f2f]/20 bg-white/55 px-3 py-2 text-[0.68rem] font-black uppercase tracking-[0.14em] text-[#9f3f2f] lg:col-start-1 lg:row-start-1">Projeto demonstrativo</div>
          <h1 className="reveal order-2 max-w-2xl text-4xl font-black leading-[1.02] text-[#211713] sm:text-6xl lg:col-start-1 lg:row-start-2 lg:text-6xl">Pizza artesanal e pedido sem complicação.</h1>

          <div className="reveal order-3 relative mx-auto w-full max-w-2xl lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:max-w-none">
            <div className="absolute -inset-2 rotate-1 rounded-lg bg-[#9f3f2f] sm:-inset-4 sm:rotate-2" />
            <img src={heroPizza} alt="Pizza artesanal de pepperoni com queijo derretido" className="relative h-52 w-full rounded-lg object-cover shadow-2xl shadow-[#2b1711]/25 sm:h-80 lg:h-auto lg:aspect-[1.08]" loading="eager" />
            <div className="absolute bottom-3 right-3 rounded-lg bg-[#211713] px-3 py-2.5 text-[#fff8e8] shadow-xl sm:bottom-6 sm:right-6 sm:px-4 sm:py-3">
              <p className="text-sm font-black text-[#f6b23d] sm:text-base">Até 15% mais barato</p>
              <p className="mt-0.5 text-[0.68rem] text-[#f7d9a5] sm:text-xs">no cardápio digital</p>
            </div>
          </div>

          <button ref={heroCtaRef} type="button" onClick={() => openDemo('digital-menu')} className="reveal order-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#9f3f2f] px-6 py-4 text-sm font-black uppercase tracking-[0.1em] text-[#fff8e8] shadow-xl shadow-[#9f3f2f]/20 transition hover:-translate-y-0.5 hover:bg-[#873426] sm:w-max lg:col-start-1 lg:row-start-4">
            <ShoppingBag aria-hidden="true" size={19} />Ver cardápio
          </button>
          <p className="reveal order-5 max-w-xl text-base leading-7 text-[#5d4035] sm:text-lg sm:leading-8 lg:col-start-1 lg:row-start-3">Conheça os sabores e peça pelo cardápio digital. Na primeira compra, use o cupom LOREM15.</p>
        </div>
      </section>

      <section aria-label="Informações rápidas" className="bg-[#211713] px-5 py-4 text-[#fff8e8] sm:px-8 sm:py-5">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3 sm:gap-0">
          {quickInfo.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex items-center gap-3 border-white/10 py-1 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f6b23d] text-[#211713]"><Icon aria-hidden="true" size={19} /></span>
                <span><strong className="block text-sm font-black">{item.title}</strong><span className="block text-xs leading-5 text-[#e6cda5]">{item.text}</span></span>
              </div>
            )
          })}
        </div>
      </section>

      <section id="cardapio" className="paper-texture px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal max-w-3xl sm:mx-auto sm:text-center">
            <p className="section-kicker text-[#9f3f2f]">destaques do cardápio</p>
            <h2 className="section-title">Os sabores mais amados da casa.</h2>
            <p className="mt-3 text-sm leading-7 text-[#6d493d] sm:text-base sm:leading-8">Uma seleção curta para abrir o apetite antes do cardápio completo.</p>
          </div>

          <div className="no-scrollbar -mx-5 mt-7 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="flex w-max gap-2 sm:mx-auto sm:gap-3">
              {categories.map((category) => (
                <button type="button" key={category} onClick={() => setActiveCategory(category)} className={`whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-black uppercase tracking-[0.08em] transition sm:py-3 sm:text-sm ${activeCategory === category ? 'border-[#9f3f2f] bg-[#9f3f2f] text-[#fff8e8] shadow-lg shadow-[#9f3f2f]/20' : 'border-[#2b1711]/10 bg-white/65 text-[#4a2b22] hover:border-[#9f3f2f]/40 hover:bg-white'}`}>{category}</button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:mt-9 sm:grid-cols-2 xl:grid-cols-4">
            {visibleItems.map((item) => (
              <article key={item.name} className="reveal group flex flex-col overflow-hidden rounded-lg border border-[#2b1711]/10 bg-[#fff8e8] shadow-xl shadow-[#5f3327]/8">
                <div className="relative h-40 overflow-hidden sm:h-56 xl:h-auto xl:aspect-square">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  <span className="absolute left-3 top-3 rounded-md bg-[#f6b23d] px-2.5 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.1em] text-[#211713] sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-xs">{item.badge}</span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-black leading-tight sm:text-xl">{item.name}</h3><p className="shrink-0 text-lg font-black text-[#9f3f2f] sm:text-xl">{item.price}</p></div>
                  <p className="line-clamp-2 mt-2 text-sm leading-6 text-[#6d493d] sm:mt-3 sm:leading-7">{item.description}</p>
                  <button type="button" onClick={() => openDemo('digital-menu')} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#211713] px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#fff8e8] transition hover:-translate-y-0.5 hover:bg-[#9f3f2f] sm:mt-auto"><ShoppingBag aria-hidden="true" size={17} />Ver no cardápio</button>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-9 grid overflow-hidden rounded-lg bg-[#8d2f24] text-[#fff8e8] shadow-2xl shadow-[#6f241b]/20 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative z-10 p-6 sm:p-9 lg:p-12">
              <p className="section-kicker text-[#f6b23d]">combo da semana</p>
              <h3 className="mt-4 max-w-xl text-3xl font-black leading-tight sm:text-4xl">Pizza grande, refri e sobremesa.</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#ffe6bd] sm:text-base">Use o cupom LOREM15 na primeira compra pelo cardápio próprio.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4"><p className="text-5xl font-black sm:text-6xl">R$ 89</p><button type="button" onClick={() => openDemo('digital-menu')} className="inline-flex items-center gap-2 rounded-lg bg-[#f6b23d] px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#211713] transition hover:-translate-y-0.5 hover:bg-[#ffd06d]">Ver combo<ShoppingBag aria-hidden="true" size={18} /></button></div>
            </div>
            <div className="h-48 bg-[#6f241b] p-3 sm:h-72 lg:h-auto lg:min-h-full"><img src={heroPizza} alt="Pizza do combo da semana" className="h-full w-full rounded-lg object-cover" loading="lazy" /></div>
          </div>

          <div id="como-pedir" className="pt-12 sm:pt-16">
            <div className="reveal flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="section-kicker text-[#9f3f2f]">como pedir</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Do cardápio à mesa em três passos.</h2></div><p className="max-w-md text-sm leading-7 text-[#6d493d]">Um fluxo curto para delivery ou retirada no balcão.</p></div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {digitalMenuSteps.map((step, index) => {
                const Icon = step.icon
                return <div key={step.title} className="reveal flex items-start gap-4 border-l-4 border-[#9f3f2f] bg-white/55 p-4 sm:p-5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#211713] text-[#f6b23d]"><Icon aria-hidden="true" size={20} /></div><div><p className="text-[0.68rem] font-black uppercase tracking-[0.16em] text-[#9f3f2f]">Passo {index + 1}</p><h3 className="mt-1 text-lg font-black">{step.title}</h3><p className="mt-1 text-sm leading-6 text-[#6d493d]">{step.text}</p></div></div>
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="canais" className="bg-[#211713] px-5 py-12 text-[#fff8e8] sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="section-kicker text-[#f6b23d]">canais de pedido</p><h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight text-[#fff8e8] sm:text-5xl">Escolha o canal que combina com você.</h2></div>
            <button type="button" onClick={() => openDemo('digital-menu')} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#f6b23d] px-5 py-4 text-sm font-black uppercase tracking-[0.08em] text-[#211713] transition hover:-translate-y-0.5 hover:bg-[#ffd06d] sm:w-max"><ShoppingBag aria-hidden="true" size={18} />Ver cardápio próprio</button>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-4">
            {deliveryApps.map((app) => (
              <button key={app.name} type="button" onClick={() => openDemo(app.demoKey)} className={`reveal flex min-h-24 flex-col items-center justify-center gap-2 rounded-lg p-3 text-center shadow-lg transition hover:-translate-y-0.5 sm:min-h-28 sm:flex-row sm:gap-4 ${app.theme}`} aria-label={`Ver demonstração do ${app.name}`}>
                <span className={`flex h-11 w-full max-w-20 items-center justify-center rounded-md px-2 ${app.logoBox}`}><img src={app.logo} alt="" className={app.logoClass} aria-hidden="true" /></span><span className="text-xs font-black sm:text-base">{app.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {contactChannels.map((channel) => (
              <button key={channel.title} type="button" onClick={() => openDemo(channel.demoKey)} className={`reveal group flex min-h-44 flex-col justify-between rounded-lg p-5 text-left shadow-xl transition hover:-translate-y-0.5 ${channel.theme}`}>
                <div className="flex items-center justify-between gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15"><img src={channel.logo} alt="" className={channel.logoClass} aria-hidden="true" /></span><Send aria-hidden="true" size={18} className="transition group-hover:translate-x-1" /></div>
                <div className="mt-5"><h3 className="text-xl font-black">{channel.title}</h3><p className="mt-1 text-sm leading-6 text-white/80">{channel.text}</p><span className="mt-3 block text-xs font-black uppercase tracking-[0.08em]">{channel.cta}</span></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="localizacao" className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            <div className="reveal h-48 overflow-hidden rounded-lg shadow-2xl shadow-[#5f3327]/15 sm:h-80 lg:h-auto"><img src={storefrontImage} alt="Fachada demonstrativa da Pizzaria Lorem Ipsum" className="h-full w-full object-cover lg:aspect-[4/3]" loading="lazy" /></div>
            <div className="reveal">
              <p className="section-kicker text-[#9f3f2f]">localização e atendimento</p><h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">Retire no balcão ou receba nos bairros próximos.</h2>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4"><p className="info-row"><MapPin aria-hidden="true" />Rua das Fornalhas, 123 - Centro</p><p className="info-row"><Bike aria-hidden="true" />Centro, Vila Aurora, Jardim das Flores e arredores</p><p className="info-row"><Clock aria-hidden="true" />Todos os dias, das 18h às 23h30</p><p className="info-row"><ChefHat aria-hidden="true" />Retirada no balcão e delivery</p></div>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row"><button type="button" onClick={() => openDemo('maps')} className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#211713] px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#fff8e8] transition hover:-translate-y-0.5 hover:bg-[#9f3f2f]"><Navigation aria-hidden="true" size={18} />Ver localização</button><button type="button" onClick={() => openDemo('instagram')} className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2b1711]/15 bg-white/60 px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#211713] transition hover:-translate-y-0.5 hover:bg-white"><img src={instagramLogo} alt="" className="h-5 w-5 object-contain" aria-hidden="true" />Ver Instagram</button></div>
            </div>
          </div>

          <div className="reveal mt-10 border-t border-[#2b1711]/10 pt-8 sm:mt-14 sm:pt-10">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="section-kicker text-[#9f3f2f]">projeto demonstrativo</p><h2 className="mt-3 text-2xl font-black sm:text-4xl">Uma estrutura preparada para gerar confiança.</h2></div><p className="max-w-md text-sm leading-7 text-[#6d493d]">Elementos essenciais para apresentar um restaurante com clareza, sem simular avaliações reais.</p></div>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {trustItems.map((item) => {
                const Icon = item.icon
                return <div key={item.title} className="flex min-h-28 flex-col justify-between rounded-lg border border-[#2b1711]/10 bg-[#fff8e8] p-4"><Icon aria-hidden="true" size={22} className="text-[#9f3f2f]" /><p className="mt-4 text-sm font-black leading-5">{item.title}</p></div>
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#211713] px-5 py-14 text-[#fff8e8] sm:px-8 sm:py-20">
        <div className="reveal mx-auto max-w-4xl text-center"><div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f6b23d] text-[#211713] sm:mb-7 sm:h-16 sm:w-16"><Heart aria-hidden="true" size={26} /></div><p className="section-kicker text-[#f6b23d]">cardápio próprio</p><h2 className="mt-3 text-3xl font-black leading-tight sm:text-6xl">Pronto para escolher sua pizza?</h2><p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#e6cda5] sm:mt-5 sm:text-base sm:leading-8">Explore a demonstração do cardápio e conheça os sabores da casa.</p><button type="button" onClick={() => openDemo('digital-menu')} className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#1f7a4d] px-8 py-4 text-sm font-black uppercase tracking-[0.1em] text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#17613d] sm:mt-8 sm:w-max sm:text-base"><ShoppingBag aria-hidden="true" size={21} />Ver cardápio</button></div>
      </section>

      <footer className="bg-[#130d0a] px-5 pb-28 pt-10 text-[#fff8e8] sm:px-8 sm:pb-12 sm:pt-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9f3f2f]"><Pizza aria-hidden="true" size={24} /></span><div><p className="font-black uppercase tracking-[0.12em]">Lorem Ipsum</p><p className="text-sm text-[#e6cda5]">pizza artesanal fictícia</p></div></div><p className="mt-5 max-w-md text-sm leading-7 text-[#c8aa82]">Projeto demonstrativo criado para portfólio. Nomes, endereço, preços e canais são fictícios.</p></div>
          <div><p className="footer-title">Atendimento demonstrativo</p><p className="footer-text">Rua das Fornalhas, 123 - Centro</p><p className="footer-text">Todos os dias, 18h às 23h30</p></div>
          <div><p className="footer-title">Navegação</p><a href="#cardapio" className="footer-link"><ShoppingBag aria-hidden="true" size={18} />Cardápio</a><a href="#canais" className="footer-link"><Send aria-hidden="true" size={18} />Canais</a><button type="button" onClick={() => openDemo('whatsapp')} className="footer-link"><img src={whatsappLogo} alt="" className="h-5 w-5 object-contain" aria-hidden="true" />WhatsApp</button><button type="button" onClick={() => openDemo('instagram')} className="footer-link"><img src={instagramLogo} alt="" className="h-5 w-5 object-contain" aria-hidden="true" />Instagram</button></div>
        </div>
      </footer>

      {isStickyCtaVisible && (
        <button type="button" onClick={() => openDemo('digital-menu')} className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-center gap-2 bg-[#1f7a4d] px-5 py-4 text-sm font-black uppercase tracking-[0.1em] text-white shadow-2xl sm:hidden"><ShoppingBag aria-hidden="true" size={20} />Ver cardápio</button>
      )}

      <dialog ref={dialogRef} className="demo-dialog m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-lg border-0 bg-[#fff8e8] p-0 text-[#211713] shadow-2xl" aria-labelledby="demo-dialog-title" onClose={() => setActiveDemo(null)} onClick={(event) => { if (event.target === event.currentTarget) closeDemo() }}>
        {currentDemo && (
          <div>
            <div className="flex items-center justify-between gap-4 bg-[#211713] px-5 py-4 text-[#fff8e8] sm:px-6"><div className="flex items-center gap-3"><span className="flex h-11 min-w-11 items-center justify-center rounded-lg bg-white/10 px-2">{currentDemo.logo ? <img src={currentDemo.logo} alt="" className={currentDemo.logoClass} aria-hidden="true" /> : <ShoppingBag aria-hidden="true" size={22} className="text-[#f6b23d]" />}</span><span className="text-sm font-black uppercase tracking-[0.1em]">{currentDemo.channel}</span></div><button type="button" onClick={closeDemo} autoFocus className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition hover:bg-white/10" aria-label="Fechar demonstração"><X aria-hidden="true" size={20} /></button></div>
            <div className="p-5 sm:p-7"><p className="section-kicker text-[#9f3f2f]">projeto de portfólio</p><h2 id="demo-dialog-title" className="mt-3 text-2xl font-black leading-tight sm:text-3xl">{currentDemo.title}</h2><p className="mt-4 text-sm leading-7 text-[#6d493d] sm:text-base">{currentDemo.text}</p><div className="mt-6 rounded-lg border border-[#9f3f2f]/15 bg-[#f7ead2] p-4"><p className="text-sm font-bold leading-6 text-[#4a2b22]">Esta experiência é apenas uma demonstração visual. Nenhum pedido, contato ou reserva será realizado.</p></div><button type="button" onClick={closeDemo} className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#9f3f2f] px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-[#fff8e8] transition hover:bg-[#873426]">Entendi</button></div>
          </div>
        )}
      </dialog>

      <Analytics />
    </main>
  )
}

export default App
