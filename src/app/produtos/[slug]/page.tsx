import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star, Truck } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/shared/product-card";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) {
        return {
            title: "Produto não encontrado",
        };
    }
    return {
        title: `${product.name} | MagniVault Deals`,
        description: `Confira a oferta para ${product.name}.`,
    };
}

const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => {
  return (
    <div className="flex items-center gap-2">
        <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.round(rating) ? 'text-primary fill-primary' : 'text-muted-foreground/30'}`} />
            ))}
        </div>
      <span className="text-muted-foreground text-sm">({reviews} avaliações)</span>
    </div>
  );
};


export default function ProductPage({ params }: { params: { slug:string } }) {
    const product = products.find(p => p.slug === params.slug);
    const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 3);
    
    if (!product) {
        notFound();
    }
    
    const formatPrice = (price: number) => {
        return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                    <div className="bg-muted rounded-lg p-4 flex items-center justify-center">
                         <Image
                            src={product.imageUrl}
                            alt={product.name}
                            width={600}
                            height={750}
                            className="w-full rounded-lg object-contain aspect-[4/5] max-h-[500px]"
                            data-ai-hint={product.imageHint}
                        />
                    </div>
                    <div className="flex flex-col gap-4 py-4">
                        <h1 className="text-3xl lg:text-4xl font-bold">{product.name}</h1>
                        <StarRating rating={product.rating} reviews={product.reviews} />
                        <Separator />
                        <div className="flex items-baseline gap-4">
                           <span className="text-4xl font-bold text-primary">{formatPrice(product.price)}</span>
                           {product.originalPrice && <span className="text-xl text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>}
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                            Esta é uma descrição de placeholder para o produto. Em um site real, este espaço conteria informações detalhadas sobre as características, benefícios e especificações do {product.name}, ajudando o cliente a tomar uma decisão de compra informada.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {product.tags?.map(tag => (
                                <Badge key={tag} variant="secondary">{tag}</Badge>
                            ))}
                        </div>
                        <Button asChild size="lg" className="w-full mt-4">
                            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">Comprar Agora</a>
                        </Button>
                        <div className="mt-4 border rounded-lg p-4 flex items-center gap-4">
                            <Truck className="h-6 w-6 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">Frete Grátis</p>
                                <p className="text-sm text-muted-foreground">Disponível para membros Prime. Consulte condições.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Separator className="my-12 md:my-16" />

                <div>
                    <h2 className="text-3xl font-bold mb-8">Produtos Relacionados</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedProducts.map(related => (
                            <ProductCard key={related.id} product={related} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
