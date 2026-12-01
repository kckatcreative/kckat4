/*
  YOUR BOOKSHELF
  --------------
  Add a book with just a title and author — the cover is found automatically on Google Books.
  Newest year first. Add a new { year, books: [] } block each year.

  Don't like the cover it picked? Add ONE of these to that book (strongest last):

    isbn:   '9781405989411'
            Searches for that exact edition (ISBN is on the back of the book).

    google: 'https://books.google.com/books?id=FiB_EQAAQBAJ'
            Find the edition you like on books.google.com and paste its link
            (or just the id). Always uses that edition's cover.

    cover:  'https://example.com/some-cover.jpg'
            Any image URL you like (publisher site, etc.). Used exactly as-is.
*/
export type Book = { title: string; author: string; isbn?: string; google?: string; cover?: string };

export const bookshelf: { year: string; books: Book[] }[] = [
  {
    year: '2026',
    books: [
      { title: 'Piranesi', author: 'Susanna Clarke' },
      { title: 'Yesteryear', author: 'Caro Claire Burke', google: 'FiB_EQAAQBAJ' },
      { title: 'She Who Remains', author: 'Rene Karabash', isbn: '1916806198' },
      { title: 'The Auctioneer', author: 'Joan Samson' },
      { title: 'Taiwan Travelogue', author: 'Yang Shuang-zi' },
      { title: 'Hollywood, Ending', author: 'John Green' },
      { title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin'},
      { title: "Carl's Doomsday Scenario", author: 'Matt Dinniman' },
      { title: 'Dungeon Crawler Carl', author: 'Matt Dinniman', isbn: '9781405989411' },
      { title: 'Butter', author: 'Asako Yuzuki', isbn:'0063236427' },
      { title: '438 Days', author: 'Jonathan Franklin' },
      { title: 'Whalefall', author: 'Daniel Kraus' },
      { title: 'The Glass Castle', author: 'Jeannette Walls' },
      { title: "I'm Glad My Mom Died", author: 'Jennette McCurdy' },
      { title: 'Parable of the Sower', author: 'Octavia E. Butler' },
      { title: 'Morning Star', author: 'Pierce Brown' },
      { title: 'Golden Son', author: 'Pierce Brown' },
      { title: 'Red Rising', author: 'Pierce Brown' },
    ],
  },
  {
    year: '2025',
    books: [
      { title: 'East of Eden', author: 'John Steinbeck' },
      { title: 'The Mustache', author: 'Emmanuel Carrère' },
      { title: "I'm Thinking of Ending Things", author: 'Iain Reid' },
      { title: 'The Colour of Magic', author: 'Terry Pratchett' },
      { title: 'The Sirens of Titan', author: 'Kurt Vonnegut' },
      { title: 'Deathless', author: 'Catherynne M. Valente' },
    ],
  },
];
