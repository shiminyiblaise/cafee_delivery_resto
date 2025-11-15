export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'brew' | 'espresso' | 'snacks';
  image: string;
}

export const products: Product[] = [
  { id: '1', name: 'Caramel', category: 'brew', price: 59, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249516321_9a065ee5.jpg' },
  { id: '2', name: 'Coffee Latte', category: 'brew', price: 55, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249518909_53a42f51.jpg' },
  { id: '3', name: 'Hazelnut', category: 'brew', price: 59, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249521597_6477d24f.jpg' },
  { id: '4', name: 'Spanish', category: 'brew', price: 59, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249523351_be391934.jpg' },
  { id: '5', name: 'Vanilla Latte', category: 'brew', price: 119, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249525018_65b0f952.jpg' },
  { id: '6', name: 'White Chocolate', category: 'brew', price: 129, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249535167_45cd1174.jpg' },
  { id: '7', name: 'Barista Blend', category: 'espresso', price: 129, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249536897_fcdaa302.jpg' },
  { id: '8', name: 'Caramel Latte', category: 'espresso', price: 119, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249551283_279b91ff.jpg' },
  { id: '9', name: 'Hazelnut Latte', category: 'espresso', price: 119, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249605775_afbea52a.jpg' },
  { id: '10', name: 'Spanish Latte', category: 'espresso', price: 119, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249637443_c9e619e3.jpg' },
  { id: '11', name: 'Chocolate Brownies', category: 'snacks', price: 85, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249705811_3ce9b57a.jpg' },
  { id: '12', name: 'Chocolate Chip Cookie', category: 'snacks', price: 65, image: 'https://d64gsuwffb70l.cloudfront.net/689ea034eb4edd7cf188ef56_1763249708705_87310fd1.jpg' },
];
