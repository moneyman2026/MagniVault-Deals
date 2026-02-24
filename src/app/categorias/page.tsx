import { categories } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Categorias | MagniVault Deals",
  description: "Navegue por todas as nossas categorias de produtos.",
};

export default function CategoriesPage() {
  return (
    <div className="bg-background">
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-20">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Todas as Categorias</h1>
                <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Encontre as melhores ofertas em cada departamento.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categories.map((category) => (
                    <Link key={category.id} href={`/categorias/${category.slug}`} className="group block">
                        <Card className="overflow-hidden relative h-full">
                            <Image
                                src={category.imageUrl}
                                alt={category.name}
                                width={500}
                                height={300}
                                className="object-cover w-full h-56 transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={category.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-4">
                                <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    </div>
  );
}
