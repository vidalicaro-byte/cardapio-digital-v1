let menuData = null;


async function loadMenu() {

    const response =
        await fetch("./data/menu.json");

    const data =
        await response.json();
    
    
    menuData = data;

    applyTheme(data);

    renderRestaurant(data);

    renderGallery(data);

    renderMenu(data);

    renderWhatsappButton(data);

}

document.addEventListener(
    "DOMContentLoaded",
    loadMenu
);

function applyTheme(data) {

    const root =
        document.documentElement;

    root.style.setProperty(
        "--primary-color",
        data.theme.primaryColor
    );

    root.style.setProperty(
        "--secondary-color",
        data.theme.secondaryColor
    );

    root.style.setProperty(
        "--background-color",
        data.theme.backgroundColor
    );

    root.style.setProperty(
        "--text-color",
        data.theme.textColor
    );

    root.style.setProperty(
        "--font-family",
        data.theme.fontFamily
    );

}

function renderGallery(data) {

    const container =
        document.getElementById(
            "gallery-container"
        );

    container.innerHTML =
    `
    <h2 class="gallery-title">
    Conheça nosso ambiente
    </h2>
    `;

    data.restaurant.gallery.forEach(
        image => {

            const img =
                document.createElement(
                    "img"
                );

            img.src = image;

            img.classList.add(
                "gallery-image"
            );

            container.appendChild(
                img
            );

        }
    );

}


function renderRestaurant(data) {

    const header =
        document.getElementById(
            "restaurant-header"
        );

    const footer =
        document.getElementById(
            "restaurant-footer"
        );

    header.innerHTML =
    `
        <img
        src="${data.restaurant.logo}"
        alt="${data.restaurant.name}"
        class="logo">

    <h1>
        ${data.restaurant.name}
    </h1>

    <p class="restaurant-description">
        ${data.restaurant.description}
    </p>

    <div class="restaurant-info">

        <p>
            📍 ${data.restaurant.address}
        </p>

        <p>
            🕒 ${data.restaurant.hours}
        </p>

    </div>
    `;

    footer.innerHTML =
    `
        <p>
            WhatsApp:
            ${data.restaurant.whatsapp.display}
        </p>

        <p>
            Instagram:
            ${data.restaurant.instagram}
        </p>
    `;
}

function renderWhatsappButton(data) {

    const button =
        document.getElementById(
            "whatsapp-button"
        );

    button.href =
        `https://wa.me/${data.restaurant.whatsapp.number}`;

}

function renderMenu(data) {

    const container =
        document.getElementById(
            "menu-container"
        );

    container.innerHTML = "";

    data.categories.forEach(
        category => {

            const section =
                document.createElement(
                    "section"
                );

            section.classList.add(
                "category"
            );

            section.innerHTML =
                `
                <button
                    class="category-header">

                    <span>
                        ${category.name}
                        (${category.products.length})
                    </span>

                    <span
                        class="category-icon">

                        ▼

                    </span>

                </button>

                <div
                    class="category-products">
                </div>
                `;

            const productsContainer =
                section.querySelector(
                    ".category-products"
                );

            category.products.forEach(
                product => {

                    const card =
                        document.createElement(
                            "article"
                        );

                    card.classList.add(
                        "product"
                    );

                    card.innerHTML =
                        `
                        ${product.badge
                        ? `
                            <span class="product-badge">
                            ${product.badge}
                            </span>
                                     `
                        : ""
                            }



                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            class="product-image">

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            ${product.description}
                        </p>

                        <span class="price">
                            R$
                            ${product.price.toFixed(2)}
                        </span>
                    `;

                    card.addEventListener(
                                    "click",
                                    () => {

                                openProductModal(
                                                    product
                                                );

                                    }
                                                );

                    productsContainer.appendChild(
                        card
                    );

                }
            );

            if (
                category.products.length > 0
            ) {

                container.appendChild(
                    section
                );

            }

        }
    );

    initializeAccordion();

}

function filterProducts(searchTerm) {

    const filteredData =
        structuredClone(menuData);

    filteredData.categories.forEach(
        category => {

            category.products =
                category.products.filter(
                    product =>
                        product.name
                            .toLowerCase()
                            .includes(
                                searchTerm.toLowerCase()
                            )
                );

        }
    );

    renderMenu(filteredData);

}

function initializeAccordion() {

    const headers =
        document.querySelectorAll(
            ".category-header"
        );

    headers.forEach(
        header => {

            const products =
                header.nextElementSibling;

            header.addEventListener(
                "click",
                () => {

                    header.classList.toggle(
                        "active"
                    );

                    products.classList.toggle(
                        "collapsed"
                    );

                }
            );

        }
    );

}


document.addEventListener(
    "input",
    event => {

        if (
            event.target.id ===
            "search-input"
        ) {

            filterProducts(
                event.target.value
            );

        }

    }
);

function openProductModal(product) {

    document.getElementById(
        "modal-image"
    ).src = product.image;

    document.getElementById(
        "modal-name"
    ).textContent = product.name;

    document.getElementById(
        "modal-description"
    ).textContent =
        product.description;

    document.getElementById(
        "modal-price"
    ).textContent =
        `R$ ${product.price.toFixed(2)}`;

    const whatsapp =
        document.getElementById(
            "modal-whatsapp"
        );

    whatsapp.href =
        `https://wa.me/${menuData.restaurant.whatsapp.number}?text=${encodeURIComponent(
            `Olá! Tenho interesse no produto ${product.name}`
        )}`;

    document.getElementById(
        "product-modal"
    ).classList.remove(
        "hidden"
    );

}

document
    .getElementById(
        "close-modal"
    )
    .addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "product-modal"
                )
                .classList.add(
                    "hidden"
                );

        }
    );

    document
    .getElementById(
        "product-modal"
    )
    .addEventListener(
        "click",
        event => {

            if (
                event.target.id ===
                "product-modal"
            ) {

                event.currentTarget
                    .classList
                    .add(
                        "hidden"
                    );

            }

        }
    );