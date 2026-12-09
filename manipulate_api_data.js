const BASE_URL = 'https://matthew-dean-brown.github.io/lifechoices_api/';

async function main() {
    const apiResponse = await fetch(`${BASE_URL}index.json`);
    if (!apiResponse.ok) {
        throw new Error(`Could not load API data: ${apiResponse.status}`);
    }

    const apiData = await apiResponse.json();

    // TODO: Fetch all books and use filter() to keep only the Fantasy books
    const books = apiData.books;
    const fantasyBooks = books.filter(book => book.genre === 'Fantasy');
    console.log('Fantasy Books:', fantasyBooks);

    // TODO: Use sort() to order the books by rating, highest first
    const booksByRating = books.slice().sort((a, b) => b.rating - a.rating);
    console.log('Books by Rating:', booksByRating);

    // TODO: Use find() to get the first book published before 1950
    const firstBookBefore1950 = books.find(book => book.year < 1950);
    console.log('First Book Before 1950:', firstBookBefore1950);

    // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
    const totalPages = books.reduce((total, book) => total + book.pages, 0);
    const averagePages = (totalPages / books.length).toFixed(1);
    console.log('Average Pages:', averagePages);

    // TODO: Fetch the authors and add an authorName property to each book using its authorId
    const authors = apiData.authors;
    const booksWithAuthorNames = books.map(book => {
        const author = authors.find(item => item.id === book.authorId);
        return {
            ...book,
            authorName: author ? author.name : 'Unknown'
        };
    });
    console.log('Books with Author Names:', booksWithAuthorNames);

    // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
    const authorSix = apiData.authors.find(author => author.id === 6);
    if (!authorSix) {
        throw new Error('Author with id 6 was not found.');
    }

    const authorSixBooks = books
        .filter(book => book.authorId === authorSix.id)
        .map(book => book.title);
    console.log(`Books by ${authorSix.name}:`, authorSixBooks);

    // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
    const memberOneLoans = apiData.loans.filter(loan => loan.memberId === 1);
    console.log(`Member 1 has borrowed ${memberOneLoans.length} books.`);
}

main().catch(error => {
    console.error('Error loading library data:', error);
});
