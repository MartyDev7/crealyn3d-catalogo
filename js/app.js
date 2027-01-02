const productsContainer = document.getElementById("products-container");

const filterButtons = document.querySelectorAll(".filter-btn");

//Mostrar productos
function displayProducts(category = "todos"){

    productsContainer.innerHTML = "";
    const filteredProducts = category === "todos" ? products : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}" class ="product-image">
            
            <div class="product-info">
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <div class="product-tags">
                    ${product.tags.map(tag => `<span>${tag}</span>`).join("")}
                </div>
                <strong>$${product.price.toFixed(2)} MXN</strong>
                <a href="https://wa.me/5577410826?text=${encodeURIComponent("Hola, me interesa: " + product.name)}" 
                target="_blank" rel = "noopener noreferrer" class="product-button">
                    Aparta el tuyo
                </a>
            </div>
        `;

        productsContainer.appendChild(card);

    });
}

//Activar filtros

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => {
            btn.classList.remove("active"); 
        });

        button.classList.add("active");
        const category = button.dataset.category;
        displayProducts(category);

        });
});


// Iniciar catálogo
displayProducts();

