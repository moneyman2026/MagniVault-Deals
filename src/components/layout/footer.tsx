import Link from 'next/link';
import { Logo } from '../icons/logo';
import { categories } from '@/lib/data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm">
              Sua fonte de curadoria para as melhores ofertas em eletrônicos, gadgets e acessórios.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-foreground">Categorias</h3>
              <nav className="mt-4 flex flex-col gap-2">
                {categories.map((category) => (
                  <Link key={category.id} href={`/categorias/${category.slug}`} className="text-sm hover:text-primary">
                    {category.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Legal</h3>
              <nav className="mt-4 flex flex-col gap-2">
                <Link href="/politica-de-privacidade" className="text-sm hover:text-primary">
                  Política de Privacidade
                </Link>
                <Link href="#" className="text-sm hover:text-primary">
                  Termos de Serviço
                </Link>
              </nav>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8">
          <p className="text-center text-xs">
            Este site contém links de afiliados. Compras via nossos links geram comissão sem custo adicional para você.
          </p>
          <p className="mt-4 text-center text-xs">
            &copy; {currentYear} MagniVault Deals. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
