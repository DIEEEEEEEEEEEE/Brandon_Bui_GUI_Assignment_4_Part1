$.validator.addMethod("greaterThanOrEqualTo", function (value, elemnt, param) {
    return Number(value) >= Number($(param).val());
});

// Simple jQuery Ruleset for the dictating of correct parameters for a table
$("#dynamicMultiplicationForm").validate({
    rules: {
        minColumn: {
            required: true,
            number: true,
            min: -50,
            max: 50
        },
        maxColumn: {
            required: true,
            number: true,
            min: -50,
            max: 50,
            greaterThanOrEqualTo: "#minColumn"
        },
        minRow: {
            required: true,
            number: true,
            min: -50,
            max: 50
        },
        maxRow: {
            required: true,
            number: true,
            min: -50,
            max: 50,
            greaterThanOrEqualTo: "#minRow"
        }
    },

    messages: {
        maxColumn: {
            greaterThanOrEqualTo: "Minimum cannot exceed maximum!"
        },
        maxRow: {
            greaterThanOrEqualTo: "Minimum cannot exceed maximum!"
        }
    },
    onkeyup: function(element) {
        this.element(element);
        buttonToggle(this);
    },
    onfocusout: function(element) {
        this.element(element);
        buttonToggle(this);
    },
    submitHandler: function(form) {
        createTable();
    }
});

// Prevents the table creation from being accessed through our button if the parameters have an invalid input
function buttonToggle(validator) {
    const button = $("button");

    if (validator.numberOfInvalids() === 0) {
        button.prop("disabled", false);
    } else {
        button.prop("disabled", true);
    }
}

// Function For creating table
function createTable() {
    event.preventDefault();

    const previousTable = document.getElementById("Table");
    if (previousTable) {
        previousTable.remove();
    }

    const tableLocation = document.getElementsByClassName("container-table")[0];

    const table = document.createElement("table");
    table.id = "Table";
    const tableBody = document.createElement("tbody");
    const columnNumber = (Number(document.getElementById("maxColumn").value) - Number(document.getElementById("minColumn").value)) + 2;
    const rowNumber = (Number(document.getElementById("maxRow").value) - Number(document.getElementById("minRow").value)) + 2;

    for (var i = 0; i < columnNumber; i++) {
        const rows = document.createElement("tr");

        for (var j = 0; j < rowNumber; j++) {
            const box = document.createElement("td");
            if (i === 0 && j === 0) {
                box.textContent = "";
                // box.classList.add("fixed-column");
            } else if (j === 0) {
                box.textContent = Number(document.getElementById("minColumn").value) + i - 1;
                // box.classList.add("fixed-column");
            } else if (i === 0) {
                box.textContent = Number(document.getElementById("minRow").value) + j - 1;
            } else {
                box.textContent = (Number(document.getElementById("minColumn").value) + i - 1) * (Number(document.getElementById("minRow").value) + j - 1);
            }

            rows.appendChild(box);
        }
        tableBody.appendChild(rows);
    }

    table.appendChild(tableBody);
    tableLocation.appendChild(table);
    // table.setAttribute("border", "2");

}



const submit = document.getElementById("button");
submit.addEventListener("click", createTable);

// console.log(users[0]);