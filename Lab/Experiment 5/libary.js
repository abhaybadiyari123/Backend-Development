// PBL Activity - Library Book Management

const library = [];

function addBook(title, author) {
    const book = { title, author };
    library.push(book);
    return book;
}

function findBook(title) {
    return library.find(
        book => book.title.toLowerCase() === title.toLowerCase()
    );
}

// Testing the functions
addBook('The Alchemist', 'Paulo Coelho');
addBook('Atomic Habits', 'James Clear');
addBook('Clean Code', 'Robert C. Martin');

console.log('--- Library ---');
console.log(library);

console.log('\n--- Find Book ---');
console.log(findBook('Atomic Habits'));
