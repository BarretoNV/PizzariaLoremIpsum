import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import {
  BadgeCheck,
  Bike,
  ChefHat,
  Clock,
  Flame,
  Heart,
  MapPin,
  Menu,
  Navigation,
  Pizza,
  Send,
  ShoppingBag,
  Star,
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

const digitalMenuUrl = 'https://example.com/cardapio-lorem-ipsum'
const ifoodUrl = 'https://www.ifood.com.br/delivery/pizzaria-lorem-ipsum'
const food99Url = 'https://99food.com.br'
const keetaUrl = 'https://www.keeta.com'
const whatsappUrl =
  'https://wa.me/5500000000000?text=Ola%2C%20quero%20falar%20com%20a%20Pizzaria%20Lorem%20Ipsum'
const reservationWhatsappUrl =
  'https://wa.me/5500000000000?text=Ola%2C%20quero%20fazer%20uma%20reserva%20na%20Pizzaria%20Lorem%20Ipsum'
const mapsUrl = 'https://maps.google.com'
const instagramUrl = 'https://instagram.com'

const navItems = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Apps', href: '#apps' },
  { label: 'Contatos', href: '#contatos' },
  { label: 'Localização', href: '#localizacao' },
]

const categories = ['Todos', 'Mais pedidas', 'Especiais', 'Doces', 'Combos']

const menuItems = [
  {
    name: 'Terracota Pepperoni',
    category: 'Mais pedidas',
    description: 'Pepperoni tostado, mozzarella cremosa, cebola caramelizada e paprika.',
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

const highlights = [
  {
    value: '15%',
    title: 'Mais barato',
    text: 'Preço menor no cardápio digital próprio do que no iFood.',
    icon: BadgeCheck,
  },
  {
    value: 'LOREM15',
    title: 'Primeira compra',
    text: 'Cupom exclusivo para incentivar o primeiro pedido direto pelo site.',
    icon: Flame,
  },
  {
    value: '3km',
    title: 'Frete grátis',
    text: 'Benefício para pedidos próximos, com raio promocional configurável.',
    icon: Bike,
  },
  {
    value: 'Pontos',
    title: 'Fidelidade',
    text: 'Compras diretas podem acumular pontos para trocar por prêmios.',
    icon: Star,
  },
]

const digitalMenuSteps = [
  { title: 'Abra o cardápio', text: 'Veja sabores, combos, cupons e preços atualizados.', icon: Utensils },
  { title: 'Escolha seus itens', text: 'Monte o pedido com pizzas, bebidas e sobremesas.', icon: ShoppingBag },
  { title: 'Aguarde ou retire', text: 'Receba em casa ou retire no balcão no horário combinado.', icon: Bike },
]

const deliveryApps = [
  {
    name: 'iFood',
    href: ifoodUrl,
    text: 'Alternativa para quem prefere finalizar pelo app vermelho.',
    theme: 'bg-[#ea1d2c] text-white',
    logo: ifoodLogoWhite,
    logoBox: 'bg-white/15',
    logoClass: 'max-h-10 max-w-24 object-contain',
  },
  {
    name: '99Food',
    href: food99Url,
    text: 'Canal extra para regiões atendidas pela plataforma.',
    theme: 'bg-[#ffcc00] text-[#211713]',
    logo: food99Logo,
    logoBox: 'bg-[#fff7cf]',
    logoClass: 'max-h-10 max-w-24 object-contain',
  },
  {
    name: 'Keeta',
    href: keetaUrl,
    text: 'Mais uma opção de aplicativo para pedido e entrega.',
    theme: 'bg-[#1f7a4d] text-white',
    logo: keetaLogo,
    logoBox: 'bg-white overflow-hidden',
    logoClass: 'h-12 w-20 object-cover object-center',
  },
]

const contactChannels = [
  {
    title: 'WhatsApp oficial',
    text: 'Tire dúvidas sobre pedidos, sabores, cupons e atendimento.',
    href: whatsappUrl,
    cta: 'Chamar no WhatsApp',
    logo: whatsappLogo,
    logoClass: 'h-9 w-9 object-contain',
    theme: 'bg-[#0f8f55] text-white shadow-[#0f8f55]/20 hover:bg-[#0a7b48]',
    tag: 'WhatsApp',
    tagClass: 'text-[#0f8f55]',
    kicker: 'contato direto',
    kickerClass: 'text-[#ffe46b]',
  },
  {
    title: 'Reserva no salão',
    text: 'Combine mesa, horário e retirada direto com a equipe.',
    href: reservationWhatsappUrl,
    cta: 'Reservar no WhatsApp',
    logo: whatsappLogo,
    logoClass: 'h-9 w-9 object-contain',
    theme: 'bg-[#0f8f55] text-white shadow-[#0f8f55]/20 hover:bg-[#0a7b48]',
    tag: 'Reserva',
    tagClass: 'text-[#0f8f55]',
    kicker: 'contato direto',
    kickerClass: 'text-[#ffe46b]',
  },
  {
    title: 'Siga no Instagram',
    text: 'Veja novidades, sabores da semana, bastidores e promoções.',
    href: instagramUrl,
    cta: 'Conhecer Instagram',
    logo: instagramLogo,
    logoClass: 'h-9 w-9 object-contain',
    theme: 'bg-[#bf1d72] text-white shadow-[#bf1d72]/20 hover:bg-[#a21862]',
    tag: 'Instagram',
    tagClass: 'text-[#bf1d72]',
    kicker: 'rede social',
    kickerClass: 'text-[#ffd5e9]',
  },
]

const testimonials = [
  {
    name: 'Marina Lopes',
    location: 'Vila Aurora',
    text: 'Abri o cardápio digital, usei o cupom e finalizei em poucos minutos. A pizza chegou muito quente.',
  },
  {
    name: 'Caio Martins',
    location: 'Centro',
    text: 'Gostei de ter preço melhor fora dos apps. A pepperoni veio caprichada e o processo foi simples.',
  },
  {
    name: 'Bianca Reis',
    location: 'Jardim das Flores',
    text: 'A doce de chocolate com morango surpreendeu. Bonita, bem recheada e nada enjoativa.',
  },
]

function App() {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const visibleItems =
    activeCategory === 'Todos'
      ? menuItems
      : [
          ...menuItems.filter((item) => item.category === activeCategory),
          ...menuItems.filter((item) => item.category !== activeCategory),
        ]

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7ead2] text-[#211713]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2b1711]/10 bg-[#f7ead2]/92 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Pizzaria Lorem Ipsum">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9f3f2f] text-[#fff8e8] shadow-sm">
              <Pizza aria-hidden="true" size={24} />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-black uppercase tracking-[0.12em]">
                Lorem Ipsum
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#8d5140]">
                pizza artesanal
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-bold uppercase tracking-[0.1em] text-[#4a2b22] lg:flex">
            {navItems.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={digitalMenuUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-lg bg-[#1f7a4d] px-5 py-3 text-sm font-black uppercase tracking-[0.08em] text-white shadow-lg shadow-[#1f7a4d]/20 transition hover:-translate-y-0.5 hover:bg-[#17613d] sm:inline-flex"
            >
              <ShoppingBag aria-hidden="true" size={18} />
              Cardápio digital
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2b1711]/15 bg-white/60 text-[#2b1711] lg:hidden"
              onClick={() => setIsMenuOpen((current) => !current)}
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[#2b1711]/10 bg-[#2b1711] px-5 py-5 text-[#fff8e8] lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] hover:bg-white/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={digitalMenuUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#f6b23d] px-5 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#2b1711]"
              >
                <ShoppingBag aria-hidden="true" size={18} />
                Abrir cardápio digital
              </a>
            </nav>
          </div>
        )}
      </header>

      <section
        id="top"
        className="paper-texture relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:pb-24 lg:pt-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="reveal max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[#9f3f2f]/20 bg-white/55 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#9f3f2f]">
              <Flame aria-hidden="true" size={16} />
              cupom LOREM15 na primeira compra
            </div>
            <h1 className="text-3xl font-black leading-[1.02] text-[#211713] sm:text-6xl lg:text-6xl">
              Pizza artesanal, recheio generoso e cardápio digital sem taxa alta.
            </h1>
            <p className="mt-6 max-w-xl sm:text-1xl text-lg leading-8 text-[#5d4035]">
              Peça pelo cardápio próprio da Lorem Ipsum e pague até 15% menos
              que no iFood, com cupons exclusivos e os mesmos sabores quentinhos.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={digitalMenuUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9f3f2f] px-6 py-4 text-sm font-black uppercase tracking-[0.1em] text-[#fff8e8] shadow-xl shadow-[#9f3f2f]/20 transition hover:-translate-y-0.5 hover:bg-[#873426]"
              >
                <span>Cardápio 15% mais barato</span>
                <span className="rounded-md bg-[#f6b23d] px-2 py-1 text-xs text-[#211713]">
                  -15%
                </span>
              </a>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#6d493d]">
              <span>Cupom de primeira compra</span>
              <span>Cardápio digital próprio</span>
              <span>Até 15% mais barato</span>
            </p>
          </div>

          <div className="reveal relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div className="absolute -inset-4 rotate-2 rounded-lg bg-[#9f3f2f]"></div>
            <img
              src={heroPizza}
              alt="Pizza artesanal de pepperoni com queijo derretido"
              className="relative aspect-[1.08] w-full rounded-lg object-cover shadow-2xl shadow-[#2b1711]/25"
              loading="eager"
            />
            <div className="absolute left-3 top-6 rounded-lg bg-[#fff8e8] px-4 py-3 shadow-xl sm:left-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#9f3f2f]">
                primeira compra
              </p>
              <p className="text-3xl font-black text-[#211713]">LOREM15</p>
            </div>
            <div className="absolute bottom-8 right-3 rounded-lg bg-[#211713] px-4 py-3 text-[#fff8e8] shadow-xl sm:right-8">
              <p className="flex items-center gap-2 text-sm font-bold">
                <Star aria-hidden="true" size={16} className="fill-[#f6b23d] text-[#f6b23d]" />
                15% mais barato
              </p>
              <p className="mt-1 text-xs text-[#f7d9a5]">no cardápio digital</p>
            </div>
            <div className="absolute -bottom-5 left-10 hidden rounded-lg bg-[#f6b23d] px-4 py-3 text-[#211713] shadow-xl sm:block">
              <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em]">
                <Bike aria-hidden="true" size={18} />
                entrega média 35 min
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="diferenciais" className="bg-[#211713] px-5 py-14 text-[#fff8e8] sm:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[#f6b23d]">benefícios do cardápio digital</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight text-[#fff8e8] sm:text-4xl lg:text-5xl">
                Comprar direto pelo site deixa o pedido mais vantajoso.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#e6cda5]">
              O cardápio próprio concentra cupons, preços menores, frete promocional
              e vantagens que ajudam o cliente a pedir sem depender só dos apps.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="reveal bg-[#211713] p-5">
                  <Icon aria-hidden="true" className="mb-4 text-[#f6b23d]" size={28} />
                  <p className="text-4xl font-black text-[#fff8e8]">{item.value}</p>
                  <h3 className="mt-3 text-lg font-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#e6cda5]">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="cardapio" className="paper-texture px-5 py-18 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="section-kicker text-[#9f3f2f]">destaques do cardápio</p>
            <h2 className="section-title">Os sabores mais amados da casa.</h2>
            <p className="mt-4 text-base leading-8 text-[#6d493d]">
              Uma vitrine dos campeões de desejo antes do clique para o cardápio completo.
            </p>
          </div>

          <div className="reveal mt-9 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg border px-4 py-3 text-sm font-black uppercase tracking-[0.1em] transition ${
                  activeCategory === category
                    ? 'border-[#9f3f2f] bg-[#9f3f2f] text-[#fff8e8] shadow-lg shadow-[#9f3f2f]/20'
                    : 'border-[#2b1711]/10 bg-white/65 text-[#4a2b22] hover:border-[#9f3f2f]/40 hover:bg-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {visibleItems.map((item) => (
              <article
                key={item.name}
                className="reveal group flex overflow-hidden rounded-lg border border-[#2b1711]/10 bg-[#fff8e8] shadow-xl shadow-[#5f3327]/8 flex-col"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-[#f6b23d] px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#211713]">
                    {item.badge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-black">{item.name}</h3>
                    <p className="shrink-0 text-xl font-black text-[#9f3f2f]">{item.price}</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#6d493d]">
                    {item.description}
                  </p>
                  <a
                    href={digitalMenuUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#211713] px-4 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#fff8e8] transition hover:-translate-y-0.5 hover:bg-[#9f3f2f]"
                  >
                    <ShoppingBag aria-hidden="true" size={18} />
                    Abrir cardápio
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-10 grid overflow-hidden rounded-lg bg-[#8d2f24] text-[#fff8e8] shadow-2xl shadow-[#6f241b]/20 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative z-10 p-8 sm:p-10 lg:p-12">
              <p className="section-kicker text-[#f6b23d]">combo da semana</p>
              <div className="mt-5 inline-flex rounded-lg bg-[#f6b23d] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#211713]">
                cupom LOREM15 na primeira compra
              </div>
              <h3 className="mt-5 max-w-xl text-3xl font-black leading-tight sm:text-4xl">
                Pizza grande, refri e sobremesa com preço melhor no cardápio digital.
              </h3>
              <ul className="mt-7 grid gap-4 text-base font-semibold text-[#ffe6bd]">
                {['Pizza grande especial', 'Refrigerante 2L', 'Sobremesa doce pequena'].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3">
                      <BadgeCheck aria-hidden="true" className="text-[#f6b23d]" size={22} />
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-8 flex flex-wrap items-end gap-4">
                <p>
                  <span className="block text-sm font-black uppercase tracking-[0.16em] text-[#f6b23d]">
                    no cardápio
                  </span>
                  <span className="text-6xl font-black">R$ 89</span>
                </p>
                <a
                  href={digitalMenuUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mb-2 inline-flex items-center gap-2 rounded-lg bg-[#f6b23d] px-5 py-4 text-sm font-black uppercase tracking-[0.08em] text-[#211713] transition hover:-translate-y-0.5 hover:bg-[#ffd06d]"
                >
                  Pedir no cardápio digital
                  <ShoppingBag aria-hidden="true" size={18} />
                </a>
              </div>
            </div>
            <div className="relative min-h-80 bg-[#6f241b] p-4 lg:min-h-full">
              <img
                src={heroPizza}
                alt="Pizza do combo da semana"
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {digitalMenuSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.title}
                  className="reveal relative border-l-4 border-[#9f3f2f] bg-white/55 p-6 md:border-l-0 md:border-t-4"
                >
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-lg bg-[#211713] text-[#f6b23d]">
                    <Icon aria-hidden="true" size={28} />
                  </div>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9f3f2f]">
                    passo {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6d493d]">{step.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="apps" className="bg-[#211713] px-5 py-18 text-[#fff8e8] sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[#f6b23d]">apps de pedido</p>
              <h2 className="max-w-3xl text-3xl font-black leading-tight text-[#fff8e8] sm:text-5xl">
                Também disponível nos principais aplicativos.
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-xl font-black leading-tight text-[#f6b23d]">
                Peça no cardápio digital, é mais barato.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#e6cda5]">
                Os apps aparecem como alternativa para quem já usa essas plataformas.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {deliveryApps.map((app) => (
              <a
                key={app.name}
                href={app.href}
                target="_blank"
                rel="noreferrer"
                className={`reveal group flex min-h-56 flex-col justify-between rounded-lg p-6 shadow-xl shadow-black/15 transition hover:-translate-y-1 ${app.theme}`}
              >
                <div className="flex items-center justify-between gap-4">
                  {app.logo ? (
                    <span
                      className={`flex h-14 min-w-20 items-center justify-center rounded-lg px-3 py-2 shadow-sm ${app.logoBox}`}
                    >
                      <img
                        src={app.logo}
                        alt=""
                        className={app.logoClass}
                        aria-hidden="true"
                      />
                    </span>
                  ) : (
                    <span className="rounded-lg bg-white/20 px-3 py-2 text-lg font-black">
                      {app.name}
                    </span>
                  )}
                  <Send aria-hidden="true" size={22} className="transition group-hover:translate-x-1" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] opacity-80">
                    faça seu pedido no
                  </p>
                  <h3 className="mt-2 text-4xl font-black">{app.name}</h3>
                  <p className="mt-4 text-sm font-semibold leading-7 opacity-85">{app.text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contatos" className="paper-texture px-5 py-18 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="section-kicker text-[#9f3f2f]">contatos diretos</p>
            <h2 className="section-title">WhatsApp para dúvidas, pedidos e reservas.</h2>
            <p className="mt-4 text-base leading-8 text-[#6d493d]">
              Dois caminhos rápidos para atendimento humano, sem disputar espaço com
              o cardápio digital.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {contactChannels.map((channel) => {
              return (
                <a
                  key={channel.title}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`reveal group flex min-h-72 flex-col justify-between overflow-hidden rounded-lg p-7 shadow-2xl transition hover:-translate-y-1 ${channel.theme}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white/15">
                      {channel.logo ? (
                        <img
                          src={channel.logo}
                          alt=""
                          className={channel.logoClass}
                          aria-hidden="true"
                        />
                      ) : (
                        <Send aria-hidden="true" size={28} />
                      )}
                    </div>
                    <span
                      className={`rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.12em] ${channel.tagClass}`}
                    >
                      {channel.tag}
                    </span>
                  </div>
                  <div>
                    <p className={`text-sm font-black uppercase tracking-[0.16em] ${channel.kickerClass}`}>
                      {channel.kicker}
                    </p>
                    <h3 className="mt-3 text-4xl font-black">{channel.title}</h3>
                    <p className="mt-4 max-w-xl text-base font-semibold leading-8 text-white/85">
                      {channel.text}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#0f8f55]">
                      {channel.cta}
                      <Send aria-hidden="true" size={16} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section id="localizacao" className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="reveal overflow-hidden rounded-lg shadow-2xl shadow-[#5f3327]/15">
            <img
              src={storefrontImage}
              alt="Fachada da Pizzaria Lorem Ipsum"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="reveal">
            <p className="section-kicker text-[#9f3f2f]">localização e atendimento</p>
            <h2 className="section-title">Retire no balcão ou receba nos bairros próximos.</h2>
            <div className="mt-8 grid gap-4">
              <p className="info-row">
                <MapPin aria-hidden="true" />
                Rua das Fornalhas, 123 - Centro
              </p>
              <p className="info-row">
                <Bike aria-hidden="true" />
                Centro, Vila Aurora, Jardim das Flores e arredores
              </p>
              <p className="info-row">
                <Clock aria-hidden="true" />
                Segunda a domingo, das 18h às 23h30
              </p>
              <p className="info-row">
                <ChefHat aria-hidden="true" />
                Retirada no balcão e delivery rápido
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#211713] px-5 py-4 text-sm font-black uppercase tracking-[0.08em] text-[#fff8e8] transition hover:-translate-y-0.5 hover:bg-[#9f3f2f]"
              >
                <Navigation aria-hidden="true" size={18} />
                Abrir no Google Maps
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#2b1711]/15 bg-white/60 px-5 py-4 text-sm font-black uppercase tracking-[0.08em] text-[#211713] transition hover:-translate-y-0.5 hover:bg-white"
              >
                <Send aria-hidden="true" size={18} />
                Ver Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fff8e8] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[#9f3f2f]">depoimentos</p>
              <h2 className="section-title max-w-3xl">Quem pediu uma vez já sabe o caminho.</h2>
            </div>
            <div className="rounded-lg bg-[#211713] px-5 py-4 text-[#fff8e8]">
              <p className="flex items-center gap-2 text-3xl font-black">
                <Star aria-hidden="true" className="fill-[#f6b23d] text-[#f6b23d]" />
                4,9
              </p>
              <p className="text-sm font-semibold text-[#e6cda5]">avaliação média</p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="reveal rounded-lg border border-[#2b1711]/10 bg-white p-6 shadow-lg shadow-[#5f3327]/6"
              >
                <div className="flex gap-1 text-[#f6b23d]" aria-label="5 estrelas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} aria-hidden="true" size={18} className="fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-base leading-8 text-[#4a2b22]">"{item.text}"</p>
                <div className="mt-6 border-t border-[#2b1711]/10 pt-5">
                  <p className="font-black">{item.name}</p>
                  <p className="text-sm font-semibold text-[#8d5140]">{item.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#211713] px-5 py-20 text-[#fff8e8] sm:px-8 lg:py-24">
        <div className="reveal mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-lg bg-[#f6b23d] text-[#211713]">
            <Heart aria-hidden="true" size={30} />
          </div>
          <p className="section-kicker text-[#f6b23d]">cardápio próprio</p>
          <h2 className="text-4xl font-black leading-tight sm:text-6xl">
            Abra o cardápio digital e use o cupom LOREM15.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#e6cda5]">
            Primeira compra com desconto e preços até 15% menores do que no iFood.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href={digitalMenuUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#1f7a4d] px-8 py-5 text-base font-black uppercase tracking-[0.1em] text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#17613d]"
            >
              <ShoppingBag aria-hidden="true" size={22} />
              <span>Pedir no cardápio digital</span>
              <span className="rounded-md bg-[#f6b23d] px-2 py-1 text-xs text-[#211713]">
                -15%
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#130d0a] px-5 pb-28 pt-12 text-[#fff8e8] sm:px-8 sm:pb-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9f3f2f]">
                <Pizza aria-hidden="true" size={24} />
              </span>
              <div>
                <p className="font-black uppercase tracking-[0.12em]">Lorem Ipsum</p>
                <p className="text-sm text-[#e6cda5]">pizza artesanal fictícia</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#c8aa82]">
              Projeto fictício criado para portfólio, com foco em landing page
              estática, cardápio digital próprio e redirecionamento para canais externos.
            </p>
          </div>
          <div>
            <p className="footer-title">Atendimento</p>
            <p className="footer-text">Rua das Fornalhas, 123 - Centro</p>
            <p className="footer-text">Todos os dias, 18h às 23h30</p>
          </div>
          <div>
            <p className="footer-title">Links</p>
            <a href={digitalMenuUrl} target="_blank" rel="noreferrer" className="footer-link">
              <ShoppingBag aria-hidden="true" size={18} />
              Cardápio digital
            </a>
            <a href={ifoodUrl} target="_blank" rel="noreferrer" className="footer-link">
              <Bike aria-hidden="true" size={18} />
              iFood
            </a>
            <a href={food99Url} target="_blank" rel="noreferrer" className="footer-link">
              <Bike aria-hidden="true" size={18} />
              99Food
            </a>
            <a href={keetaUrl} target="_blank" rel="noreferrer" className="footer-link">
              <Bike aria-hidden="true" size={18} />
              Keeta
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="footer-link">
              <img src={whatsappLogo} alt="" className="h-5 w-5 object-contain" aria-hidden="true" />
              WhatsApp
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer" className="footer-link">
              <img src={instagramLogo} alt="" className="h-5 w-5 object-contain" aria-hidden="true" />
              Instagram
            </a>
          </div>
        </div>
      </footer>

      <a
        href={digitalMenuUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2 bg-[#1f7a4d] px-5 py-4 text-sm font-black uppercase tracking-[0.1em] text-white shadow-2xl sm:hidden"
      >
        <ShoppingBag aria-hidden="true" size={20} />
        Abrir cardápio digital
      </a>
      <Analytics />
    </main>
  )
}

export default App
