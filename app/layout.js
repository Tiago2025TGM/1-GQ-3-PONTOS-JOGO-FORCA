import './globals.css';

export const metadata = {
  title: 'Currículo e Portfólio | Jogo da Forca',
  description: 'Portfólio elegante em Next.js com página extra para o Jogo da Forca.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
