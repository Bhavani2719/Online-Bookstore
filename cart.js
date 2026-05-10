const cartContainer = document.getElementById("cartContainer");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

function displayCart() {

    cartContainer.innerHTML = "";

    if(cart.length === 0){

        cartContainer.innerHTML = `
            <h2>Your cart is empty 😢</h2>
        `;

        return;
    }

    cart.forEach((book, index) => {

        total += book.price;

        cartContainer.innerHTML += `

            <div class="book-card">

                <img src="${book.imageUrl}">

                <div class="book-content">

                    <h2>${book.title}</h2>

                    <p>
                        <strong>Author:</strong>
                        ${book.author}
                    </p>

                    <p>${book.description}</p>

                    <p class="price">
                        ₹${book.price}
                    </p>

                    <button onclick="removeBook(${index})">
                        Remove ❌
                    </button>

                </div>

            </div>
        `;
    });

    cartContainer.innerHTML += `

        <div class="checkout-box">

            <h1>Total: ₹${total}</h1>

            <a href="checkout.html" class="checkout-btn">

                Proceed To Checkout 🚀

            </a>

        </div>
    `;
}

function removeBook(index){

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}

displayCart();