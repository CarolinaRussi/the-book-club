import { Book } from "lucide-react";
import type { IBook } from "@/types/IBooks";

interface MeetingBooksMobileProps {
  books: IBook[] | undefined;
  chapterStart?: number | null;
  chapterEnd?: number | null;
}

// Versão mobile do "Livro da vez": no desktop o livro aparece num card grande
// na coluna lateral (NextMeetingBook). No mobile isso empurraria os encontros
// para baixo, então mostramos uma faixa compacta (capa + texto) no topo do card.
export default function MeetingBooksMobile({
  books = [],
  chapterStart,
  chapterEnd,
}: MeetingBooksMobileProps) {
  const hasChapters = chapterStart != null && chapterEnd != null;

  return (
    <div className="mb-4 rounded-lg bg-muted/50 p-3 md:hidden">
      <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {books.length > 1 ? "Livros da vez" : "Livro da vez"}
      </p>

      {books.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nenhum livro definido.</p>
      ) : (
        <ul className="space-y-3">
          {books.map((book) => (
            <li key={book.id} className="flex items-center gap-3">
              <div className="aspect-2/3 w-14 shrink-0 overflow-hidden rounded-md bg-muted shadow-sm">
                {book.coverUrl ? (
                  <img
                    src={book.coverUrl}
                    alt={`Capa de ${book.title}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Book className="size-5 text-muted-foreground/50" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="line-clamp-2 leading-snug font-semibold">
                  {book.title}
                </p>
                {book.author ? (
                  <p className="truncate text-sm text-muted-foreground">
                    {book.author}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}

      {hasChapters ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Capítulos {chapterStart} a {chapterEnd}
        </p>
      ) : null}
    </div>
  );
}
