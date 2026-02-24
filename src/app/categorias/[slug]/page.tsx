import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/shared/product-card";
import { notFound } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) {
        return {
            title: "Categoria não encontrada",
        };
    }
    return {
        title: `${category.name} | MagniVault Deals`,
        description: `Encontre as melhores ofertas na categoria ${category.name}.`,
    };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  const categoryProducts = products.filter((p) => p.category === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{category.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">Mostrando {categoryProducts.length} produtos</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1">
                <h2 className="text-2xl font-semibold mb-4">Filtros</h2>
                <Separator />
                <div className="space-y-6 mt-4">
                    <div>
                        <h3 className="font-medium mb-4">Preço</h3>
                        <Slider defaultValue={[50]} max={100} step={1} />
                        <div className="flex justify-between text-sm text-muted-foreground mt-2">
                            <span>R$0</span>
                            <span>R$1000+</span>
                        </div>
                    </div>
                     <div>
                        <h3 className="font-medium mb-2">Avaliação</h3>
                        <div className="space-y-2">
                            {[4, 3, 2, 1].map(rating => (
                                <div key={rating} className="flex items-center space-x-2">
                                    <Checkbox id={`rating-${rating}`} />
                                    <Label htmlFor={`rating-${rating}`} className="text-sm font-normal">
                                        {rating} estrelas & acima
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Button className="w-full">Aplicar Filtros</Button>
                </div>
            </aside>
            <main className="lg:col-span-3">
                 <div className="flex justify-end mb-4">
                    <Select>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Ordenar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="popularity">Popularidade</SelectItem>
                            <SelectItem value="price-asc">Preço: Baixo para Alto</SelectItem>
                            <SelectItem value="price-desc">Preço: Alto para Baixo</SelectItem>
                            <SelectItem value="rating">Avaliação</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {categoryProducts.length > 0 ? (
                        categoryProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-muted-foreground py-10">Nenhum produto encontrado nesta categoria.</p>
                    )}
                </div>
                 {/* Placeholder for pagination */}
                 <div className="mt-8 flex justify-center">
                    <p className="text-sm text-muted-foreground">Paginação aqui</p>
                 </div>
            </main>
        </div>
    </div>
  );
}
