
const tabs  = document.querySelectorAll('.tabBtn');
const allcontent = document.querySelectorAll('.content');

// hide id tab
const addSalesTable = new DataTable('#table', {
    columnDefs: [
		{
			target: 0,
			visible: false,
			searchable: false
		}
    ],
    layout: {
		topStart: null,
        bottom: 'paging',
	    topEnd: 'search',
	    bottomStart: null,
        bottomEnd: null
	}
});

// container for buttons that submit , clear and delete from table
const tableBtns = document.querySelector('.btnContainer');
// delete button
const deletebtn = document.querySelector('#delete-sales-btn');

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

const table = document.querySelector('#table');
const form = document.querySelector('#addSaleForm');
// used to store forms 
let sales = new Map();
const totalInput = document.querySelector('#total');

// add form data to table and map before real sales submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // used to retrieve the item id
    const selectedItem = document.querySelector('.selected-item input');
    // veryify total is two decimal 
    const data = new FormData(form);
    if(data.get('item') === null) {
        document.querySelector('#displayErrorMessages').innerText = "Please select an item.";
    } else {
        data.set("item_id",selectedItem.dataset.id);
        const salesSize = sales.size;
        sales.set(salesSize, data);
        addRow(data, salesSize);

    }
})

// add row to table with the information
function addRow(data, key){
    addSalesTable.row.add([
        key,
        data.get('date'),
        data.get('item'),
        data.get('quantity'),
        `£${data.get('total')}`
    ]).draw();
    if(tableBtns.classList.contains('hidden')){
        tableBtns.classList.remove('hidden');
    }
}

// allow user to select rows
addSalesTable.on('click', 'tbody tr' , function(e) {
    e.currentTarget.classList.toggle('selected');
    const rowCount = addSalesTable.rows('.selected').data().length;
    displayButton(rowCount);
});

// function to remove selected sales 
deletebtn.addEventListener('click', ()=> {
    addSalesTable.rows('.selected').every(function (rowIdx) {
        const selectedRowKey = this.data()[0];
        addSalesTable.row(this).remove();
        sales.delete(selectedRowKey);
    });

    console.log(sales);
    addSalesTable.draw();
})

function displayButton(rowCount) {
    if(rowCount > 0){
        if(deletebtn.classList.contains('hidden')){
            deletebtn.classList.remove('hidden');
        }
    } else {
        deletebtn.classList.add('hidden');
    }
}

// refresh table to display new data when we add a new entry
function refreshTable(data){
    const table_body = document.querySelector('.table-body');
    let html = ``;
    let rowNum = 0;
    sales.forEach((data, key ) => {
        addSalesTable.row.add({
            name: 'Tiger Nixon',
		    position: 'System Architect',
		    salary: '$3,120',
		    start_date: '2011/04/25',
		    office: 'Edinburgh',
		    extn: '5421'
        }).draw();

        /*
        //const item = getOptionText(data.get('item')).innerText;
        html += `<tr class="tableData" id="${key}">
                        <td class="deleteAddedSaleBtn" id="${key}"> <button>Delete</button> </td>
                        <td>${data.get('date')}</td>
                        <td>${data.get('item')}</td>
                        <td>${data.get('quantity')}</td>
                        <td>£${data.get('total')}</td>
                </tr>`*/
    });
    
    if(table.classList.contains('hidden')){
        table.classList.remove('hidden');
    }
    
    //table_body.innerHTML = html;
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


