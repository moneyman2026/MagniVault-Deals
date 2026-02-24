import { benefits } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BenefitsSection() {
    return (
        <section className="py-12 md:py-20 bg-muted/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Por que comprar com a gente?</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Oferecemos mais do que apenas links, oferecemos confiança.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {benefits.map((benefit, index) => (
                        <Card key={index} className="bg-background">
                            <CardHeader className="items-center">
                                <div className="bg-primary/10 p-3 rounded-full">
                                    <benefit.icon className="h-8 w-8 text-primary" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-xl font-semibold mb-2">{benefit.title}</CardTitle>
                                <p className="text-muted-foreground">{benefit.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
