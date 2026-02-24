import type { Product, Category, Video, Benefit } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { CheckCircle, Gift, Tag } from 'lucide-react';

const findImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        return { imageUrl: 'https://picsum.photos/seed/fallback/400/500', imageHint: 'placeholder' };
    }
    return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Smartwatch Pro X com Monitoramento Avançado de Saúde e GPS Integrado',
    slug: 'smartwatch-pro-x',
    category: 'tech',
    ...findImage('product-1'),
    price: 249.99,
    originalPrice: 399.99,
    rating: 4.5,
    reviews: 120,
    affiliateLink: '#',
    tags: ['wearable', 'fitness'],
  },
  {
    id: '2',
    name: 'Fone de Ouvido Sem Fio AcousticBliss com Cancelamento de Ruído',
    slug: 'acousticbliss-headphones',
    category: 'tech',
    ...findImage('product-2'),
    price: 199.99,
    rating: 4.8,
    reviews: 250,
    affiliateLink: '#',
    tags: ['audio', 'wireless'],
  },
  {
    id: '3',
    name: 'Notebook Ultra Fino e Leve para Produtividade Máxima',
    slug: 'ultrabook-thin',
    category: 'tech',
    ...findImage('product-3'),
    price: 899.99,
    originalPrice: 1199.99,
    rating: 4.6,
    reviews: 88,
    affiliateLink: '#',
    tags: ['laptop', 'productivity'],
  },
  {
    id: '4',
    name: 'Câmera DSLR Profissional CaptureMax com Lente 18-55mm',
    slug: 'capturemax-dslr',
    category: 'tech',
    ...findImage('product-4'),
    price: 649.99,
    rating: 4.7,
    reviews: 154,
    affiliateLink: '#',
    tags: ['camera', 'photography'],
  },
];

export const categories: Category[] = [
  { id: '1', name: 'Tech', slug: 'tech', ...findImage('category-tech') },
  { id: '2', name: 'Moda', slug: 'moda', ...findImage('category-fashion') },
  { id: '3', name: 'Casa', slug: 'casa', ...findImage('category-home') },
  { id: '4', name: 'Saúde', slug: 'saude', ...findImage('category-health') },
];

export const videos: Video[] = [
  { id: '1', title: 'Review: Smartwatch Pro X é o melhor?', youtubeId: 'YQ1vN_91KOA' },
  { id: '2', title: 'Unboxing Fones AcousticBliss', youtubeId: 'sH1h5il2sA4' },
  { id: '3', title: 'UltraBook Fino para Produtividade', youtubeId: '95Z6YpB0b78' },
  { id: '4', title: 'Fotografia com a CaptureMax DSLR', youtubeId: 'hV_n5sAGlSM' },
];

export const benefits: Benefit[] = [
    {
        icon: Tag,
        title: 'Preços Competitivos',
        description: 'Encontramos e selecionamos os melhores preços da internet para você.'
    },
    {
        icon: CheckCircle,
        title: 'Curadoria de Especialistas',
        description: 'Nossa equipe faz a curadoria dos melhores produtos para garantir a qualidade.'
    },
    {
        icon: Gift,
        title: 'Ofertas Diárias',
        description: 'Novas ofertas e promoções são adicionadas todos os dias. Volte sempre!'
    }
];
