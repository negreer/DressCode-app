export type Item = {
  id: string;
  title: string;
  size: string;
  category: string;
  condition: string;
  description: string;
  priceLabel: string;
  color: string;
  ownerId: string;
  ownerName: string;
  imageColor: string;
};

export const mockItems: Item[] = [
  {
    id: '1',
    title: 'Silk midi dress',
    size: 'M',
    category: 'Dresses',
    condition: 'Like new',
    description: 'Bias-cut silk midi. Perfect for events or dinner.',
    priceLabel: '$28 / borrow',
    color: 'Navy',
    ownerId: 'u1',
    ownerName: 'Alex Chen',
    imageColor: '#2F3E52',
  },
  {
    id: '2',
    title: 'Linen blazer',
    size: 'S',
    category: 'Tops',
    condition: 'Excellent',
    description: 'Structured linen blend, warm ivory.',
    priceLabel: '$18 / borrow',
    color: 'Ivory',
    ownerId: 'u2',
    ownerName: 'Jordan Lee',
    imageColor: '#7A8696',
  },
  {
    id: '3',
    title: 'Leather loafers',
    size: '8',
    category: 'Shoes',
    condition: 'Good',
    description: 'Classic penny loafers, barely worn.',
    priceLabel: 'Free',
    color: 'Brown',
    ownerId: 'u1',
    ownerName: 'Alex Chen',
    imageColor: '#3A2F2C',
  },
  {
    id: '4',
    title: 'Cashmere wrap',
    size: 'One size',
    category: 'Accessories',
    condition: 'Like new',
    description: 'Soft charcoal cashmere travel wrap.',
    priceLabel: '$12 / borrow',
    color: 'Charcoal',
    ownerId: 'u3',
    ownerName: 'Sam Rivera',
    imageColor: '#1A1A1A',
  },
  {
    id: '5',
    title: 'Tailored trousers',
    size: '28',
    category: 'Bottoms',
    condition: 'Excellent',
    description: 'High-rise wool blend, cropped length.',
    priceLabel: '$22 / borrow',
    color: 'Black',
    ownerId: 'u2',
    ownerName: 'Jordan Lee',
    imageColor: '#1E2A38',
  },
  {
    id: '6',
    title: 'Statement earrings',
    size: 'One size',
    category: 'Accessories',
    condition: 'Like new',
    description: 'Lightweight copper-tone sculptural drops.',
    priceLabel: 'Free',
    color: 'Copper',
    ownerId: 'u3',
    ownerName: 'Sam Rivera',
    imageColor: '#B47A5A',
  },
];

export const categories = ['Dresses', 'Tops', 'Shoes', 'Bottoms', 'Accessories'] as const;

export type Conversation = {
  id: string;
  name: string;
  preview: string;
  time: string;
  itemTitle: string;
};

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    name: 'Alex Chen',
    preview: 'I can meet Saturday morning — does 10 work?',
    time: '2:14 PM',
    itemTitle: 'Silk midi dress',
  },
  {
    id: 'c2',
    name: 'Jordan Lee',
    preview: 'Your request has been approved. Coordinate pickup below.',
    time: 'Yesterday',
    itemTitle: 'Linen blazer',
  },
];
