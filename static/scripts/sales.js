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
    // veryify total is two decimal 
    if(totalIsValid(total)) {
        const data = new FormData(form);
        sales.set(sales.size, data);
        refreshTable(data);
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
        const item = getOptionText(data.get('item')).innerText;
        html += `<tr class="tableData" id="${key}">
                        <td class="deleteAddedSaleBtn" id="${key}"> <button>Delete</button> </td>
                        <td>${data.get('date')}</td>
                        <td>${item}</td>
                        <td>${data.get('quantity')}</td>
                        <td>£${data.get('total')}</td>
                </tr>`
    })
    table.innerHTML = html;
}

// gets the option from the value passed in order to retrieve the text and price
function getOptionText(value){
    const items = document.querySelector('#item');
        for (let i = 0; i < items.length; i++) {
            let item = items.options[i];
            if (item.value == value) {
                return item;
            }
        }
}


// change value of total input when quantity has been increased
const quantity = document.querySelector('#quantity');
const total = document.querySelector('#total');
const items = document.querySelector('#item');

quantity.addEventListener('change', changeTotal);
items.addEventListener('change', changeTotal);

// function to change the total when we change item or quantity
function changeTotal() {
    console.log("works");
    const quant = quantity.valueAsNumber;
    const selectedItem = items.options[items.selectedIndex];
    let price = Number(selectedItem.dataset.price);
    price = ((Math.round(price) / 100) * quant).toFixed(2);
    total.value = `${price}`;
}


