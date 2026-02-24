import type { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const StarRating = ({ rating, reviews }: { rating: number; reviews: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => (
                <Star key={`full-${i}`} className="h-4 w-4 fill-primary text-primary" />
            ))}
            {halfStar && <Star key="half" className="h-4 w-4 fill-primary/50 text-primary" />}
            {[...Array(emptyStars)].map((_, i) => (
                <Star key={`empty-${i}`} className="h-4 w-4 fill-muted text-muted-foreground" />
            ))}
        </div>
      <span className="ml-1">({reviews})</span>
    </div>
  );
};

export function ProductCard({ product }: { product: Product }) {
  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/produtos/${product.slug}`}>
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={400}
            height={500}
            className="object-cover aspect-[4/5] w-full bg-muted"
            data-ai-hint={product.imageHint}
          />
        </Link>
        {product.originalPrice && (
          <Badge className="absolute top-3 right-3" variant="destructive">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/produtos/${product.slug}`}>
          <CardTitle className="text-lg font-medium leading-tight line-clamp-2 hover:text-primary h-14">
            {product.name}
          </CardTitle>
        </Link>
        <div className="mt-2">
            <StarRating rating={product.rating} reviews={product.reviews} />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex flex-col">
            {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                </p>
            )}
            <p className="text-2xl font-bold text-foreground">
                {formatPrice(product.price)}
            </p>
        </div>
        <Button asChild variant="secondary" size="sm">
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">Ver na Loja</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
