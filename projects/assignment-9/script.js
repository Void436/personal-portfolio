let products = [];
let nextId = 1;

function showPage(page) {

    document.getElementById('create').style.display = 'none';
    document.getElementById('read').style.display = 'none';
    document.getElementById('update').style.display = 'none';
    document.getElementById('delete').style.display = 'none';
    document.getElementById('updateForm').style.display = 'none';

    document.getElementById(page).style.display = 'block';

    if (page == 'read') {

        readProduct();

    } else if (page == 'update') {

        displayUpdateProducts();

    } else if (page == 'delete') {

        displayDeleteProducts();

    }
}

function createProduct() {

    let name = document.getElementById('name').value.trim();
    let price = Number(document.getElementById('price').value);
    let description = document.getElementById('description').value.trim();

    if (name == '' || description == '' || price < 0) {

        alert('Please enter valid product details.');
        return;

    }

    let product = {

        id: nextId,
        name: name,
        price: price,
        description: description

    };

    products.push(product);
    nextId++;

    document.getElementById('createForm').reset();
    alert('Product created successfully.');

}

function readProduct() {

    let table = document.getElementById('productList');
    table.innerHTML = '';

    for (let i = 0; i < products.length; i++) {

        let row = table.insertRow();

        row.insertCell().textContent = products[i].id;
        row.insertCell().textContent = products[i].name;
        row.insertCell().textContent = products[i].price.toFixed(2);
        row.insertCell().textContent = products[i].description;

    }

    if (products.length == 0) {

        let cell = table.insertRow().insertCell();
        cell.colSpan = 4;
        cell.textContent = 'No products available.';

    }
}

function displayUpdateProducts() {

    let table = document.getElementById('updateList');
    table.innerHTML = '';

    for (let i = 0; i < products.length; i++) {

        let row = table.insertRow();

        row.insertCell().textContent = products[i].id;
        row.insertCell().textContent = products[i].name;
        row.insertCell().textContent = products[i].price.toFixed(2);

        let button = document.createElement('button');
        button.textContent = 'Edit';

        let id = products[i].id;

        button.onclick = function () {

            selectProduct(id);

        };

        row.insertCell().appendChild(button);

    }

    if (products.length == 0) {

        let cell = table.insertRow().insertCell();
        cell.colSpan = 4;
        cell.textContent = 'No products available.';

    }
}

function selectProduct(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            document.getElementById('updateId').value = products[i].id;
            document.getElementById('updateName').value = products[i].name;
            document.getElementById('updatePrice').value = products[i].price;
            document.getElementById('updateDescription').value = products[i].description;

            document.getElementById('updateForm').style.display = 'block';
            return;

        }
    }
}

function updateProduct() {

    let id = Number(document.getElementById('updateId').value);
    let name = document.getElementById('updateName').value.trim();
    let price = Number(document.getElementById('updatePrice').value);
    let description = document.getElementById('updateDescription').value.trim();

    if (name == '' || description == '' || price < 0) {

        alert('Please enter valid product details.');
        return;

    }

    for (let i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            products[i].name = name;
            products[i].price = price;
            products[i].description = description;

            document.getElementById('updateForm').style.display = 'none';

            displayUpdateProducts();
            alert('Product updated successfully.');
            return;

        }
    }

    alert('Product not found.');
}

function displayDeleteProducts() {

    let table = document.getElementById('deleteList');
    table.innerHTML = '';

    for (let i = 0; i < products.length; i++) {

        let row = table.insertRow();

        row.insertCell().textContent = products[i].id;
        row.insertCell().textContent = products[i].name;
        row.insertCell().textContent = products[i].price.toFixed(2);

        let button = document.createElement('button');
        button.textContent = 'Delete';

        let id = products[i].id;

        button.onclick = function () {

            deleteProduct(id);

        };

        row.insertCell().appendChild(button);

    }

    if (products.length == 0) {

        let cell = table.insertRow().insertCell();
        cell.colSpan = 4;
        cell.textContent = 'No products available.';

    }
}

function deleteProduct(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            if (confirm('Are you sure you want to delete this product?')) {

                products.splice(i, 1);

                displayDeleteProducts();
                alert('Product deleted successfully.');

            }

            return;

        }
    }
}

showPage('create');
