// Helper function to save data to localStorage
function saveToLocalStorage() {
    const parent = document.getElementById("TableBody")
    const rows = parent.rows
    const data = []

    for (let i = 0; i < rows.length; i++) {
        const rowData = {
            name: rows[i].cells[0].innerText,
            age: rows[i].cells[1].innerText,
            interest: rows[i].cells[2].innerText,
            contact: rows[i].cells[3].innerText,
            field: rows[i].cells[4].innerText
        }
        data.push(rowData)
    }

    localStorage.setItem('crudData', JSON.stringify(data))
}

// Helper function to load data from localStorage on page load
function loadFromLocalStorage() {
    const savedData = localStorage.getItem('crudData')
    if (!savedData) return

    const data = JSON.parse(savedData)
    const parent = document.getElementById("TableBody")

    data.forEach(rowData => {
        const tr = document.createElement('tr')
        const fields = [rowData.name, rowData.age, rowData.interest, rowData.contact, rowData.field]

        fields.forEach(field => {
            const td = document.createElement('td')
            td.innerText = field
            tr.append(td)
        })

        parent.append(tr)
    })
}

// Load data when page loads (READ operation)
loadFromLocalStorage()



// CREATE ****
function btn() {
    const parent = document.getElementById("TableBody")
    const tr = document.createElement('tr')
    const fields = ['name', 'age', 'interest', 'contact', 'field']

    for (let i = 0; i < fields.length; i++) {
        const td = document.createElement('td')
        let ask = prompt(`Enter ${fields[i]}:`)


        if (ask === null) {
            return;
        }

        td.innerText = ask
        tr.append(td)
    }

    parent.append(tr)
    saveToLocalStorage()
}

const button = document.getElementById("create")
button.addEventListener("click", btn);





// UPDATE ****
function update() {
    const parent = document.getElementById("TableBody")
    const rows = parent.rows.length

    if (rows === 0) {
        alert("Table is empty. Please create some data first.");
        return;
    }

    let ask = prompt("which row u wanna update buddy ?")


    if (ask === null) {
        return;
    }

    ask = parseInt(ask)

    if (isNaN(ask) || ask < 1 || ask > rows) {
        alert("Invalid row number. Please try again.");
        return;
    }

    const rowToUpdate = parent.rows[ask - 1]
    const properties = ['Name', 'Age', 'Interest', 'Contact Number', 'Field']

    for (let i = 0; i < properties.length; i++) {
        const previousValue = rowToUpdate.cells[i].innerText
        const UpdateValue = prompt(`enter value for ${properties[i]}`)


        if (UpdateValue === null) {
            return;
        }

        rowToUpdate.cells[i].innerText = UpdateValue
    }

    saveToLocalStorage()
}

const button1 = document.getElementById("update")
button1.addEventListener("click", update);



// DELETE ****
function del() {
    const parent = document.getElementById("TableBody")
    const rows = parent.rows.length

    if (rows === 0) {
        alert("Table is empty. Please create some data first.");
        return;
    }

    let ask = prompt("which row u wanna del ? ")

    if (ask === null) {
        return;
    }

    ask = parseInt(ask)

    if (isNaN(ask) || ask < 1 || ask > rows) {
        alert("Invalid row number. Please try again.");
        return;
    }

    const rowToDel = parent.rows[ask - 1]
    rowToDel.remove()
    saveToLocalStorage()
}

const button2 = document.getElementById("delete")
button2.addEventListener("click", del);






