const booksContainer = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");

let books = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function fetchBooks() {

    const response = await fetch("http://localhost:8081/books");

    books = await response.json();

    displayBooks(books);
}

function displayBooks(bookList) {

    booksContainer.innerHTML = "";

    bookList.forEach(book => {

        booksContainer.innerHTML += `

            <div class="book-card">

                <img src="${book.imageUrl}" alt="${book.title}">

                <div class="book-content">

                    <h2>${book.title}</h2>

                    <p>
                        <strong>Author:</strong>
                        ${book.author}
                    </p>

                    <p>
                        ${book.description}
                    </p>

                    <p class="price">
                        ₹${book.price}
                    </p>

                    <button onclick='addToCart(${JSON.stringify(book)})'>

                        Add To Cart 🛒

                    </button>

                </div>

            </div>

        `;
    });
}

function addToCart(book) {

    cart.push(book);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(book.title + " added to cart!");
}

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredBooks = books.filter(book =>

        book.title.toLowerCase().includes(searchText) ||

        book.author.toLowerCase().includes(searchText)
    );

    displayBooks(filteredBooks);
});

fetchBooks();