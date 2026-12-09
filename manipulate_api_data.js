
// TODO: Store the API's base URL in a constant
const API_BASE_URL = 'https://matthew-dean-brown.github.io/lifechoices_api';

// TODO: Fetch all books and use filter() to keep only the Fantasy books
fetch(`${API_BASE_URL}/books`)
    .then(function(res) {
        return res.json();
    })
    .then(function(books) {

        let fantasyBooks = books.filter(function(book) {
            return book.genre === "Fantasy";
        });

        console.log("Fantasy Books:", fantasyBooks);


        // TODO: Use sort() to order the books by rating, highest first
        let sortedBooks = books.sort(function(a, b) {
            return b.rating - a.rating;
        });

        console.log("Books Sorted by Rating:", sortedBooks);


        // TODO: Use find() to get the first book published before 1950
        let oldBook = books.find(function(book) {
            return book.publishedYear < 1950;
        });

        console.log("Book Published Before 1950:", oldBook);


        // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
        let totalPages = books.reduce(function(total, book) {
            return total + book.pages;
        }, 0);

        let averagePages = (totalPages / books.length).toFixed(1);

        console.log(`Average Number of Pages: ${averagePages}`);


        // TODO: Fetch the authors and add an authorName property to each book using its authorId
        return fetch(`${API_BASE_URL}/authors`)
            .then(function(res) {
                return res.json();
            })
            .then(function(authors) {

                books.forEach(function(book) {

                    let author = authors.find(function(author) {
                        return author.id === book.authorId;
                    });

                    book.authorName = author ? author.name : "Unknown Author";

                });

                console.log("Books With Author Names:", books);

            });

    })
    .catch(function(error) {
        console.log("Error:", error);
    });


// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
fetch(`${API_BASE_URL}/books`)
    .then(function(res) {
        return res.json();
    })
    .then(function(books) {

        return fetch(`${API_BASE_URL}/authors/6`)
            .then(function(res) {
                return res.json();
            })
            .then(function(author) {

                let authorBooks = books.filter(function(book) {
                    return book.authorId === author.id;
                });

                console.log(`Books written by ${author.name}:`);

                authorBooks.forEach(function(book) {
                    console.log(book.title);
                });

            });

    })
    .catch(function(error) {
        console.log("Error:", error);
    });


// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
fetch(`${API_BASE_URL}/loans?memberId=1`)
    .then(function(res) {
        return res.json();
    })
    .then(function(loans) {

        console.log("Number of Books Borrowed:", loans.length);

    })
    .catch(function(error) {
        console.log("Error:", error);
    });
