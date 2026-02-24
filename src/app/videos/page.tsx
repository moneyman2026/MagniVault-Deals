import { videos } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export const metadata = {
  title: "Vídeos | MagniVault Deals",
  description: "Veja nossos reviews e unboxings dos melhores produtos.",
};

export default function VideosPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-20">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Vídeos e Reviews</h1>
                <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Análises completas para te ajudar a fazer a melhor escolha.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                    <Card key={video.id}>
                        <CardContent className="p-0 aspect-video overflow-hidden rounded-t-lg bg-muted">
                            <iframe
                                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </CardContent>
                        <CardHeader>
                            <CardTitle className="text-base font-medium line-clamp-2 h-10">{video.title}</CardTitle>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </div>
    );
}
