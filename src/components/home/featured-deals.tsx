import { products } from "@/lib/data";
import { ProductCard } from "../shared/product-card";

export function FeaturedDeals() {
    return (
        <section id="featured-deals" className="py-12 md:py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Destaques da Semana</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Os produtos mais cobiçados com descontos imperdíveis.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.slice(0, 4).map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
