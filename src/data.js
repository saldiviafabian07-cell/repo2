import homeKit from './assets/images/product-camiseta-local.svg';
import awayKit from './assets/images/product-camiseta-visitante.svg';
import hoodie from './assets/images/product-poleron.svg';
import scarf from './assets/images/product-bufanda.svg';
import cap from './assets/images/product-gorra.svg';
import playerCardBg from './assets/images/player-card-bg.svg';

export const images = {
  hero:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Stadium_Chinquihue_World_Cup_U17.jpg/1920px-Stadium_Chinquihue_World_Cup_U17.jpg',
  chinquihue:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Stadium_Chinquihue_World_Cup_U17.jpg/1920px-Stadium_Chinquihue_World_Cup_U17.jpg',
  angelmo:
    'https://upload.wikimedia.org/wikipedia/commons/c/c5/Angelmo_Puerto_Montt1.JPG',
  mercado:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/CL-puerto-montt-angelmo-01.jpg/1920px-CL-puerto-montt-angelmo-01.jpg',
  city:
    'https://upload.wikimedia.org/wikipedia/commons/9/97/Vista_de_Puerto_Montt.jpg',
  homeKit,
  awayKit,
  hoodie,
  scarf,
  cap,
  playerCardBg,
};

export const nextMatch = {
  competition: 'Liga de Ascenso 2026',
  round: 'Fecha 17',
  homeTeam: 'Deportes Puerto Montt',
  awayTeam: 'Provincial Osorno',
  date: 'Domingo 28 de junio',
  time: '15:00 hrs',
  stadium: 'Estadio Chinquihue',
};

export const news = [
  {
    id: 1,
    title: 'El Chinquihue prepara una nueva tarde de fútbol del sur',
    date: '18 junio 2026',
    category: 'Institucional',
    image: images.chinquihue,
    excerpt:
      'El club ajusta la operación de partido para recibir a la hinchada con accesos fluidos, servicios renovados y ambiente familiar.',
  },
  {
    id: 2,
    title: 'Primer equipo intensifica trabajos de cara al clásico regional',
    date: '16 junio 2026',
    category: 'Equipo',
    image: images.mercado,
    excerpt:
      'La semana contempla entrenamientos tácticos, recuperación y análisis de rival antes de volver al césped del Chinquihue.',
  },
  {
    id: 3,
    title: 'Tienda oficial abre preventa de la colección Puerto 2026',
    date: '14 junio 2026',
    category: 'Tienda',
    image: images.homeKit,
    excerpt:
      'Camisetas, polerones y accesorios ya están disponibles en formato online con despacho a todo Chile.',
  },
];

export const players = {
  Arqueros: [
    { id: 1, number: 1, name: 'Vicente Barrientos', position: 'Arquero' },
    { id: 2, number: 25, name: 'Matías Cárdenas', position: 'Arquero' },
  ],
  Defensas: [
    { id: 3, number: 4, name: 'Bastián Millar', position: 'Defensa central' },
    { id: 4, number: 6, name: 'Ignacio Solís', position: 'Lateral izquierdo' },
    { id: 5, number: 18, name: 'Felipe Reloncaví', position: 'Lateral derecho' },
  ],
  Mediocampistas: [
    { id: 6, number: 8, name: 'Joaquín Vidal', position: 'Volante mixto' },
    { id: 7, number: 10, name: 'Diego Melipulli', position: 'Enganche' },
    { id: 8, number: 14, name: 'Tomás Vera', position: 'Volante defensivo' },
  ],
  Delanteros: [
    { id: 9, number: 9, name: 'Cristóbal Andrade', position: 'Centrodelantero' },
    { id: 10, number: 11, name: 'Sebastián Tenglo', position: 'Extremo' },
  ],
};

export const calendar = [
  { id: 1, date: '02 junio', rival: 'Santiago Morning', venue: 'Visita', result: '1-1' },
  { id: 2, date: '09 junio', rival: 'Rangers', venue: 'Local', result: '2-0' },
  { id: 3, date: '16 junio', rival: 'Deportes Temuco', venue: 'Visita', result: '0-0' },
  { id: 4, date: '28 junio', rival: 'Provincial Osorno', venue: 'Local', result: '15:00' },
  { id: 5, date: '05 julio', rival: 'San Marcos', venue: 'Visita', result: '18:30' },
];

export const standings = [
  { position: 1, team: 'Deportes Copiapó', played: 16, won: 9, drawn: 5, lost: 2, points: 32 },
  { position: 2, team: 'Deportes Puerto Montt', played: 16, won: 9, drawn: 3, lost: 4, points: 30 },
  { position: 3, team: 'Cobreloa', played: 16, won: 8, drawn: 4, lost: 4, points: 28 },
  { position: 4, team: 'Rangers', played: 16, won: 7, drawn: 5, lost: 4, points: 26 },
  { position: 5, team: 'Deportes Temuco', played: 16, won: 7, drawn: 3, lost: 6, points: 24 },
  { position: 6, team: 'Provincial Osorno', played: 16, won: 6, drawn: 5, lost: 5, points: 23 },
  { position: 7, team: 'Santiago Morning', played: 16, won: 5, drawn: 6, lost: 5, points: 21 },
  { position: 8, team: 'San Marcos', played: 16, won: 4, drawn: 4, lost: 8, points: 16 },
];

export const products = [
  { id: 1, name: 'Camiseta oficial local', price: 45990, sizes: ['S', 'M', 'L', 'XL'], image: homeKit },
  { id: 2, name: 'Camiseta visitante', price: 42990, sizes: ['S', 'M', 'L', 'XL'], image: awayKit },
  { id: 3, name: 'Polerón Puerto 2026', price: 38990, sizes: ['S', 'M', 'L', 'XL'], image: hoodie },
  { id: 4, name: 'Bufanda Chinquihue', price: 14990, sizes: ['Unica'], image: scarf },
  { id: 5, name: 'Gorra oficial DPM', price: 17990, sizes: ['Unica'], image: cap },
];

export const tickets = [
  {
    id: 1,
    rival: 'Provincial Osorno',
    date: '28 junio 2026 - 15:00 hrs',
    stadium: 'Estadio Chinquihue',
    sector: 'Tribuna Andes',
    price: 9000,
  },
  {
    id: 2,
    rival: 'Provincial Osorno',
    date: '28 junio 2026 - 15:00 hrs',
    stadium: 'Estadio Chinquihue',
    sector: 'Galería Sur',
    price: 6000,
  },
  {
    id: 3,
    rival: 'Rangers',
    date: '12 julio 2026 - 12:30 hrs',
    stadium: 'Estadio Chinquihue',
    sector: 'Tribuna Pacífico',
    price: 12000,
  },
];

export const membershipPlans = [
  {
    name: 'Básico',
    price: 4990,
    benefits: ['Credencial digital', 'Preventas de entradas', 'Boletín oficial'],
  },
  {
    name: 'Hincha',
    price: 9990,
    benefits: ['10% en tienda oficial', 'Prioridad en clásicos', 'Contenido exclusivo'],
  },
  {
    name: 'Premium',
    price: 19990,
    benefits: ['15% en tienda oficial', 'Entrada mensual incluida', 'Encuentros con jugadores'],
  },
];

export const paymentMethods = ['Tarjeta crédito/débito', 'WebPay', 'Transferencia', 'Mercado Pago'];

export function formatPrice(value) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value);
}
