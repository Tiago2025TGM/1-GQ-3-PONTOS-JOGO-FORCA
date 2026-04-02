'use client';

import { useMemo, useState } from 'react';

const words = [
  'REACT', 'JAVASCRIPT', 'PORTIFOLIO', 'CURRICULO', 'NEXTJS', 'STYLED', 'CSS',
  'HTML', 'FRONTEND', 'COMPONENTE', 'GITHUB', 'TYPESCRIPT', 'NODEJS', 'VITE',
  'UXDESIGN', 'LAYOUT', 'RESPONSIVO', 'INTERATIVO', 'ANIMACAO', 'ACESSIBILIDADE',
  'PERFORMANCE', 'PROJETOS', 'DESIGN', 'CRIATIVIDADE', 'PAIXAO', 'EFICIENCIA',
  'COLABORACAO', 'SOLUCAO', 'IMPACTO', 'FUTURO', 'INOVACAO', 'DESEMPENHO'
];

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const maxAttempts = 6;

function getRandomWord(exclude) {
  const options = exclude ? words.filter((w) => w !== exclude) : words;
  return options[Math.floor(Math.random() * options.length)];
}

export default function HangmanPage() {
  const [targetWord, setTargetWord] = useState(() => getRandomWord());
  const [usedLetters, setUsedLetters] = useState(new Set());
  const [guess, setGuess] = useState('');

  const usedLettersArray = useMemo(() => Array.from(usedLetters).sort(), [usedLetters]);
  const wrongLetters = useMemo(
    () => usedLettersArray.filter((letter) => !targetWord.includes(letter)),
    [usedLettersArray, targetWord]
  );
  const correctLetters = useMemo(
    () => usedLettersArray.filter((letter) => targetWord.includes(letter)),
    [usedLettersArray, targetWord]
  );

  const remainingAttempts = maxAttempts - wrongLetters.length;
  const displayWord = targetWord
    .split('')
    .map((letter) => (usedLetters.has(letter) ? letter : '_'))
    .join(' ');
  const isWinner = targetWord.split('').every((letter) => usedLetters.has(letter));
  const isLoser = remainingAttempts <= 0 && !isWinner;
  const gameOver = isWinner || isLoser;

  const handleGuess = (value) => {
    const letter = value.trim().toUpperCase().slice(0, 1);
    if (!letter || !/[A-Z]/.test(letter)) return;
    if (usedLetters.has(letter) || gameOver) return;

    setUsedLetters((previous) => {
      const next = new Set(previous);
      next.add(letter);
      return next;
    });
    setGuess('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleGuess(guess);
  };

  const resetGame = () => {
    setTargetWord(getRandomWord(targetWord));
    setUsedLetters(new Set());
    setGuess('');
  };

  return (
    <main className="forca-shell">
      <section className="forca-intro">
        <div>
          <span className="badge">Jogo da Forca</span>
          <h1>Desafie suas letras</h1>
          <p>
            Adivinhe a palavra antes que o boneco seja montado. Use o teclado virtual ou
            digite sua letra no campo abaixo.
          </p>
        </div>
        <div>
          <a href="/" className="button outline">
            Voltar ao Portfólio
          </a>
        </div>
      </section>

      <section className="forca-board">
        <div className={`hangman-stage errors-${wrongLetters.length}`}>
          <div className="gallows" />
          <div className="rope" />
          <div className="head" />
          <div className="body" />
          <div className="arm left" />
          <div className="arm right" />
          <div className="leg left" />
          <div className="leg right" />
        </div>

        <div className="forca-summary">
          <div className="word-display">{displayWord}</div>
          <div className="status-card">
            <span>Tentativas restantes</span>
            <strong>{remainingAttempts}</strong>
          </div>
          <div className="status-card">
            <span>Letras corretas</span>
            <strong>{correctLetters.join(' ') || '—'}</strong>
          </div>
          <div className="status-card">
            <span>Letras erradas</span>
            <strong>{wrongLetters.join(' ') || '—'}</strong>
          </div>
        </div>
      </section>

      <section className="forca-controls">
        <form onSubmit={handleSubmit} className="guess-form">
          <label>
            Digite uma letra:
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              maxLength={1}
              disabled={gameOver}
              placeholder="A"
            />
          </label>
          <button type="submit" className="button solid" disabled={gameOver || !guess.trim()}>
            Enviar
          </button>
        </form>

        <div className="alphabet-grid">
          {alphabet.map((letter) => {
            const used = usedLetters.has(letter);
            return (
              <button
                key={letter}
                type="button"
                className={`letter-button ${used ? 'used' : ''}`}
                onClick={() => handleGuess(letter)}
                disabled={used || gameOver}
              >
                {letter}
              </button>
            );
          })}
        </div>

        <div className="game-message">
          {isWinner && <p className="message success">Parabéns! Você acertou: {targetWord}</p>}
          {isLoser && <p className="message error">Você perdeu. A palavra era: {targetWord}</p>}
          {!gameOver && <p className="message info">A cada erro, o boneco avança uma etapa.</p>}
        </div>

        <button type="button" className="button solid" onClick={resetGame}>
          Reiniciar Jogo
        </button>
      </section>
    </main>
  );
}
