export const metadata = {
  title: "Política de Privacidade | MagniVault Deals",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-20">
      <div className="prose dark:prose-invert prose-lg max-w-4xl mx-auto">
        <h1>Política de Privacidade</h1>
        <p>
          A sua privacidade é importante para nós. É política do MagniVault Deals respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site MagniVault Deals, e outros sites que possuímos e operamos.
        </p>

        <h2>1. Informações que coletamos</h2>
        <p>
          Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
        </p>

        <h2>2. Links para sites de terceiros</h2>
        <p>
          O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.
        </p>
        <p>
          Este site é um participante do Programa de Associados da Amazon Services LLC, um programa de publicidade de afiliados projetado para fornecer um meio para os sites ganharem taxas de publicidade anunciando e vinculando à Amazon.com e sites afiliados.
        </p>
        
        <h2>3. Uso de Cookies</h2>
        <p>
            Utilizamos cookies por vários motivos, detalhados abaixo. Infelizmente, na maioria dos casos, não existem opções padrão do setor para desativar os cookies sem desativar completamente a funcionalidade e os recursos que eles adicionam a este site. É recomendável que você deixe todos os cookies se não tiver certeza se precisa ou não deles, caso sejam usados para fornecer um serviço que você usa.
        </p>

        <h2>4. Mais informações</h2>
        <p>
          Esperamos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.
        </p>

        <p>Esta política é efetiva a partir de {new Date().toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })}.</p>
      </div>
    </div>
  );
}
