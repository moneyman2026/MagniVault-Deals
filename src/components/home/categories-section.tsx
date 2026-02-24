import { categories } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export function CategoriesSection() {
    return (
        <section className="py-12 md:py-20 bg-muted/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Navegue por Categorias</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Encontre exatamente o que você procura.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <Link key={category.id} href={`/categorias/${category.slug}`} className="group block">
                            <Card className="overflow-hidden relative h-full">
                                <Image
                                    src={category.imageUrl}
                                    alt={category.name}
                                    width={500}
                                    height={300}
                                    className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-105"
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
                 <div className="text-center mt-10">
                    <Link href="/categorias" className="text-primary hover:underline font-medium flex items-center justify-center gap-1">
                        Ver todas as categorias <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
