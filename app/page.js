import Link from 'next/link';

export default function Home() {
  return (
    <main className="page-shell">
      <div className="hero-card">
        <div>
          <span className="badge">Currículo & Portfólio</span>
          <h1>Desenvolvedor Front-end</h1>
          <p>
            Criação de interfaces modernas com foco em experiência, performance e
            design. Este site é um portfólio em Next.js com uma página extra para
            o jogo da forca.
          </p>
          <div className="hero-actions">
            <Link href="#sobre" className="button solid">
              Sobre mim
            </Link>
            <Link href="/forca" className="button outline">
              Jogar Forca
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card-glow" />
          <div className="hero-avatar">
            <span>🙌</span>
          </div>
        </div>
      </div>

      <section id="sobre" className="section-card">
        <h2>Sobre mim</h2>
        <p>
          Sou um desenvolvedor focado em experiências digitais sólidas e acessíveis.
          Gosto de transformar ideias em produtos interativos e elegantes usando
          JavaScript, React e Next.js.
        </p>
      </section>

      <section className="section-grid">
        <div className="section-card">
          <h3>Habilidades</h3>
          <ul>
            <li>Next.js / React</li>
            <li>HTML5, CSS3, animações</li>
            <li>Design responsivo</li>
            <li>Boas práticas de UX</li>
          </ul>
        </div>
        <div className="section-card">
          <h3>Projetos</h3>
          <p>
            Desenvolvimento de aplicações web, portfólios e jogos interativos.
            Veja a página do Jogo da Forca para um exemplo completo com lógica e UI.
          </p>
        </div>
      </section>

      <section className="section-card">
        <h2>Experiência</h2>
        <p>
          Trabalho com construção de páginas, componentes reutilizáveis e animações
          leves. Sempre busco combinar estética com usabilidade.
        </p>
      </section>

      <footer className="footer-card">
        <span>Portfólio criado em Next.js</span>
        <Link href="/forca" className="button small solid">
          Jogar Forca Agora
        </Link>
      </footer>
    </main>
  );
}
