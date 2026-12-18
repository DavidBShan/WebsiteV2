"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useTheme } from "../components/useTheme";

const THINK_DIFFERENT_AUDIO_URL =
  "https://rjdgugnxm7szh20r.public.blob.vercel-storage.com/Apple%20_Think%20Different_%20%28Steve%20Jobs%20narrated%29%20%5BcpzvwkR1RYU%5D.mp3";

const currentlyReading = [
  { title: "Gödel, Escher, Bach", author: "Douglas Hofstadter" },
  {
    title: "Reinforcement Learning: An Introduction",
    author: "Richard Sutton & Andrew Barto",
  },
  { title: "The Intelligent Investor", author: "Benjamin Graham" },
  { title: "Anna Karenina", author: "Leo Tolstoy" },
];

const finished = [
  {
    title: "Advanced Portfolio Management",
    author: "Giuseppe A. Paleologo",
  },
  { title: "Surely You're Joking, Mr. Feynman!", author: "Richard Feynman" },
  { title: "Kitchen Confidential", author: "Anthony Bourdain" },
  { title: "The Catcher in the Rye", author: "J. D. Salinger" },
  { title: "To Kill a Mockingbird", author: "Harper Lee" },
  {
    title: "The Autobiography of Benjamin Franklin",
    author: "Benjamin Franklin",
  },
  { title: "The Art of War", author: "Sun Tzu" },
  { title: "Steve Jobs", author: "Walter Isaacson" },
  { title: "Elon Musk", author: "Walter Isaacson" },
  { title: "The Metamorphosis of Prime Intellect", author: "Roger Williams" },
  { title: "The Three-Body Problem", author: "Liu Cixin" },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
  },
  { title: "The Alchemist", author: "Paulo Coelho" },
  { title: "1984", author: "George Orwell" },
  { title: "Fahrenheit 451", author: "Ray Bradbury" },
  { title: "How to Win Friends and Influence People", author: "Dale Carnegie" },
  { title: "Shoe Dog", author: "Phil Knight" },
  { title: "The Prince", author: "Niccolò Machiavelli" },
  { title: "Tao Te Ching", author: "Lao Tzu" },
  { title: "Principles", author: "Ray Dalio" },
  { title: "Zero To One", author: "Peter Thiel" },
  { title: "Atomic Habits", author: "James Clear" },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky" },
  { title: "Man's Search For Meaning", author: "Viktor Frankl" },
  { title: "The Picture of Dorian Gray", author: "Oscar Wilde" },
  { title: "SuperFreakonomics", author: "Steven Levitt & Stephen Dubner" },
  { title: "The Three Musketeers", author: "Alexandre Dumas" },
  { title: "Outliers", author: "Malcolm Gladwell" },
  { title: "Freakonomics", author: "Steven Levitt & Stephen Dubner" },
  { title: "Sapiens", author: "Yuval Noah Harari" },
  { title: "The Pathless Path", author: "Paul Millerd" },
  { title: "The Lord of the Rings Trilogy", author: "J. R. R. Tolkien" },
  { title: "The Hobbit", author: "J. R. R. Tolkien" },
  { title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki" },
  { title: "The Mom Test", author: "Rob Fitzpatrick" },
  { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams" },
  { title: "The Lean Startup", author: "Eric Ries" },
  { title: "Poor Charlie's Almanack", author: "Charlie Munger" },
  { title: "Don Quixote", author: "Miguel de Cervantes" },
  { title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson" },
  { title: "The Count of Monte Cristo", author: "Alexandre Dumas" },
  { title: "Les Misérables", author: "Victor Hugo" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { title: "The Old Man and the Sea", author: "Ernest Hemingway" },
  { title: "Can't Hurt Me", author: "David Goggins" },
  { title: "12 Rules for Life", author: "Jordan Peterson" },
  { title: "Beyond Good and Evil", author: "Friedrich Nietzsche" },
  { title: "Brave New World", author: "Aldous Huxley" },
  { title: "I, Robot", author: "Isaac Asimov" },
  { title: "Metamorphosis", author: "Franz Kafka" },
  { title: "Of Mice and Men", author: "John Steinbeck" },
  { title: "The Perks of Being a Wallflower", author: "Stephen Chbosky" },
  { title: "The Book of Five Rings", author: "Miyamoto Musashi" },
  { title: "The Hard Thing About Hard Things", author: "Ben Horowitz" },
  { title: "The Infinity Machine", author: "Camila Russo" },
  { title: "The Republic", author: "Plato" },
  { title: "Chip War", author: "Chris Miller" },
  { title: "The Reason for God", author: "Timothy Keller" },
  { title: "Inference Engineering", author: "Philip Kiely" },
];

function SteveJobsAudioTitle({ title }: { title: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
  };

  return (
    <>
      <button
        type="button"
        className={`reading-audio-title${isPlaying ? " is-playing" : ""}`}
        onClick={toggleAudio}
        aria-label={isPlaying ? "Stop related audio" : "Play related audio"}
      >
        {title}
      </button>
      <audio
        ref={audioRef}
        src={THINK_DIFFERENT_AUDIO_URL}
        preload="metadata"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onEnded={(event) => {
          event.currentTarget.currentTime = 0;
          setIsPlaying(false);
        }}
      >
        <track kind="captions" src="/empty-captions.vtt" />
      </audio>
    </>
  );
}

export default function Reading() {
  useTheme();

  const textColor = "var(--color-text)";
  const headingColor = "var(--color-heading)";
  const subheadingColor = "var(--color-subheading)";
  const mutedColor = "var(--color-muted)";

  return (
    <main
      className="min-h-screen flex justify-center overflow-x-hidden"
      style={{
        paddingTop: "30px",
        paddingBottom: "30px",
        paddingLeft: "24px",
        paddingRight: "24px",
      }}
    >
      <div className="max-w-6xl w-full">
        <div className="flex flex-col gap-6">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm hover-link animate-fade-in delay-0"
            style={{ color: textColor }}
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Back
          </Link>

          {/* Title */}
          <div className="animate-fade-in delay-0">
            <h1
              className="text-3xl sm:text-4xl font-black"
              style={{
                color: headingColor,
                marginBottom: "1.5rem",
              }}
            >
              Reading
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-8 md:gap-12">
            {/* Currently Reading */}
            <section className="animate-fade-in delay-400">
              <h2
                className="text-lg sm:text-xl font-bold"
                style={{ color: subheadingColor, marginBottom: "0.75rem" }}
              >
                Currently Reading
              </h2>
              <ul className="space-y-3" style={{ color: textColor }}>
                {currentlyReading.map((book, i) => (
                  <li key={book.title} className="flex gap-3">
                    <span
                      className="font-mono text-xs shrink-0"
                      style={{
                        color: mutedColor,
                        marginTop: "0.2rem",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="text-sm sm:text-base">{book.title}</div>
                      <div className="text-xs" style={{ color: mutedColor }}>
                        {book.author}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Finished */}
            <section className="animate-fade-in delay-700">
              <h2
                className="text-lg sm:text-xl font-bold"
                style={{ color: subheadingColor, marginBottom: "0.75rem" }}
              >
                Finished
              </h2>
              <p
                className="text-xs italic"
                style={{
                  color: mutedColor,
                  marginTop: "-0.5rem",
                  marginBottom: "0.5rem",
                }}
              >
                In no particular order
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16">
                <ul className="space-y-3" style={{ color: textColor }}>
                  {finished
                    .slice(0, Math.ceil(finished.length / 2))
                    .map((book, i) => (
                      <li key={book.title} className="flex gap-3">
                        <span
                          className="font-mono text-xs shrink-0"
                          style={{
                            color: mutedColor,
                            marginTop: "0.2rem",
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="text-sm sm:text-base">
                            {book.title === "Steve Jobs" ? (
                              <SteveJobsAudioTitle title={book.title} />
                            ) : (
                              book.title
                            )}
                          </div>
                          <div
                            className="text-xs"
                            style={{ color: mutedColor }}
                          >
                            {book.author}
                          </div>
                        </div>
                      </li>
                    ))}
                </ul>
                <ul className="space-y-3" style={{ color: textColor }}>
                  {finished
                    .slice(Math.ceil(finished.length / 2))
                    .map((book, i) => (
                      <li key={book.title} className="flex gap-3">
                        <span
                          className="font-mono text-xs shrink-0"
                          style={{
                            color: mutedColor,
                            marginTop: "0.2rem",
                          }}
                        >
                          {String(
                            Math.ceil(finished.length / 2) + i + 1,
                          ).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="text-sm sm:text-base">
                            {book.title}
                          </div>
                          <div
                            className="text-xs"
                            style={{ color: mutedColor }}
                          >
                            {book.author}
                          </div>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
