"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import LibraryButton from "@/components/library-button";

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function HomePage() {
  // ---------- State ----------
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState<Book[]>([]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  // ---------- Filter Logic ----------
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase())
  );

  // ---------- Handlers ----------
  function handleAdd() {
    if (!title.trim() || !author.trim()) return;

    const newBook: Book = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([newBook, ...books]);
    setTitle("");
    setAuthor("");
  }

  function handleRemove(id: number) {
    setBooks(books.filter((book) => book.id !== id));
  }

  function handleEdit(book: Book) {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  }

  function handleSaveEdit(id: number) {
    if (!editTitle.trim() || !editAuthor.trim()) return;

    setBooks(
      books.map((book) =>
        book.id === id
          ? { ...book, title: editTitle, author: editAuthor }
          : book
      )
    );

    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditTitle("");
    setEditAuthor("");
  }

  // ---------- UI ----------
  return (
    <main className="max-w-3xl mx-auto p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Library Management System
      </h1>

      {/* Search */}
      <div className="mb-4">
        <Input
          placeholder="Search by title or author"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Add Book */}
      <div className="flex gap-2 mb-6">
        <Input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <LibraryButton variant="add" onClick={handleAdd}>
          Add Book
        </LibraryButton>
      </div>

      {/* Books List */}
      <div className="space-y-4">
        {filteredBooks.length === 0 && (
          <p className="text-center text-gray-500">
            No books found
          </p>
        )}

        {filteredBooks.map((book) => (
          <Card key={book.id} className="p-4">
            {editingId === book.id ? (
              <>
                <Input
                  className="mb-2"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <Input
                  className="mb-2"
                  value={editAuthor}
                  onChange={(e) => setEditAuthor(e.target.value)}
                />
                <div className="flex gap-2">
                  <LibraryButton
                    variant="add"
                    onClick={() => handleSaveEdit(book.id)}
                  >
                    Save
                  </LibraryButton>
                  <LibraryButton
                    variant="remove"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </LibraryButton>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-semibold text-lg">
                  {book.title}
                </h3>
                <p className="text-gray-600">
                  {book.author}
                </p>
                <div className="flex gap-2 mt-2">
                  <LibraryButton
                    variant="edit"
                    onClick={() => handleEdit(book)}
                  >
                    Edit
                  </LibraryButton>
                  <LibraryButton
                    variant="remove"
                    onClick={() => handleRemove(book.id)}
                  >
                    Remove
                  </LibraryButton>
                </div>
              </>
            )}
          </Card>
        ))}
      </div>
    </main>
  );
}
