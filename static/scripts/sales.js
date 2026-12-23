const tabs  = document.querySelectorAll('.tabBtn');
const allcontent = document.querySelectorAll('.content');

tabs.forEach((tab,index) => {
    tab.addEventListener('click', (e) => {
        tabs.forEach(tab => {tab.classList.remove('active')})
        tab.classList.add('active');
        let line = document.querySelector('.line');
        line.style.display = "block";
        line.style.width = e.target.offsetWidth + "px";
        line.style.left = e.target.offsetLeft + "px";

        allcontent.forEach(content => {content.classList.remove('active')})
        allcontent[index].classList.add('active');
    })
})

const table = document.querySelector('.table');
const form = document.querySelector('#addSaleForm');
// used to store forms 
let sales = new Map();
const totalInput = document.querySelector('#total');

// add form data to the table to display to user before submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // used to retrieve the item id
    const selectedItem = document.querySelector('.selected-item input');
    // veryify total is two decimal 
    if(totalIsValid(total)) {
        const data = new FormData(form);
        if(data.get('item') === null) {
            document.querySelector('#displayErrorMessages').innerText = "Please select an item.";
        } else {
            data.set("item_id",selectedItem.dataset.id);
            console.log(data);
            sales.set(sales.size, data);
            refreshTable(data);
        }
        
    } else {
        document.querySelector('#displayErrorMessages').innerText = "Total is invalid";
    }
    
})

// checking total does not contain more decimals than it should
function totalIsValid(total){
    totalVal = total.value;
    if(totalVal.length > 5){
        return false;
    }
    return true;
}

// refresh table to display new data when we add a new entry
function refreshTable(data){
    let html = `<tr class="tableHeaders">
                        <th></th>
                        <th>Date</th>
                        <th>Item</th>
                        <th>Quantity</th>
                        <th>Total</th>
                </tr>`;

    sales.forEach((data, key ) => {
        //const item = getOptionText(data.get('item')).innerText;
        html += `<tr class="tableData" id="${key}">
                        <td class="deleteAddedSaleBtn" id="${key}"> <button>Delete</button> </td>
                        <td>${data.get('date')}</td>
                        <td>${data.get('item')}</td>
                        <td>${data.get('quantity')}</td>
                        <td>£${data.get('total')}</td>
                </tr>`
    });
    const tableBtns = document.querySelector('.btnContainer');
    
    if(tableBtns.classList.contains('hidden')){
        tableBtns.classList.remove('hidden');
    }
    
    table.innerHTML = html;
}


// change value of total input when quantity has been increased
const quantity = document.querySelector('#quantity');
const total = document.querySelector('#total');


quantity.addEventListener('change', changeTotal);

// function to change the total when we change item or quantity
function changeTotal() {
    const quant = quantity.valueAsNumber;
    const selectedItem = document.querySelector(".selected-item input");
    let price = Number(selectedItem.dataset.price);
    price = ((Math.round(price) / 100) * quant).toFixed(2);
    total.value = `${price}`;
}

// adding drop down search functionality
window.addEventListener("load", () => {


    window.addEventListener("click" , windowClickEvent => {
        const dropdownContent = document.querySelector(".dropdown-content");
        const dropdown = document.querySelector('.dropdown-box');
        const selectedItem = document.querySelector('.selected-item')
        if(dropdown.classList.contains("active")) {
            // check if drop down area contains position of click
            if(!dropdownContent.contains(windowClickEvent.target)) {
                closeDropdown();
            }
            // if click is inside selected item
        } else if (selectedItem.contains(windowClickEvent.target)) {
            openDropdown();
        }
        
    })

    const dropdownItems = document.querySelectorAll('.dropdown-item')

    // what happens when you click on an item
    dropdownItems.forEach(dropdownItem => {
        dropdownItem.addEventListener("click", () => {
            dropdownItems.forEach(innerDropdown => {
                //remove the active class from other class
            innerDropdown.classList.remove('activeItem')
            })
            const selectedItem = document.querySelector('.selected-item');
            dropdownItem.classList.add('activeItem');

            // get price and id of item 
            const itemPrice = dropdownItem.dataset.price;
            const itemID = dropdownItem.dataset.id;
            selectedItem.innerHTML = `<input type="text" required name="item" value="${dropdownItem.innerText}" readonly id="" data-price="${itemPrice}" data-id="${itemID}" >`
            changeTotal();
            closeDropdown();
        })
        
    })

    const searchInput = document.querySelector(".search-input input");
    searchInput.addEventListener('keyup', () => {
        const filterText = searchInput.value.toLowerCase();

        dropdownItems.forEach(dropdownItem => {
            if(dropdownItem.innerText.toLowerCase().startsWith(filterText)){
                dropdownItem.classList.remove("hide");
            } else{
                dropdownItem.classList.add("hide");
            }
        })
    })
})

function closeDropdown(){
    const dropdown = document.querySelector('.dropdown-box');
    dropdown.classList.remove("active");
}

function openDropdown(){
    const dropdown = document.querySelector('.dropdown-box');
    dropdown.classList.add("active");
}
