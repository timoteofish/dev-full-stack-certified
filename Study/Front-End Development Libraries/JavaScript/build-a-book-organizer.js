
function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  } else if (book1.releaseYear > book2.releaseYear) {
    return 1;
  } else {
    return 0;
  }
}

const books = [
  {
    title: "Atomic Habits",
    authorName: "James Clear",
    releaseYear: 2018
  },
  {
    title: "The Psychology of Money",
    authorName: "Morgan Housel",
    releaseYear: 2020
  },
  {
    title: "Rich Dad Poor Dad",
    authorName: "Robert Kiyosaki",
    releaseYear: 1997
  },
  {
    title: "Deep Work",
    authorName: "Cal Newport",
    releaseYear: 2016
  }
];

const filteredBooks = books.filter(book => book.releaseYear <= 2018);

filteredBooks.sort(sortByYear);

console.log(filteredBooks);
