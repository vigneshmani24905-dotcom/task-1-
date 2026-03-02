function saveData(event) {
     event.preventDefault();

    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var course = document.getElementById("course").value;
    var email = document.getElementById("email").value;

    var gender = "";
    var genderOptions = document.getElementsByName("gender");
    for (let i = 0; i < genderOptions.length; i++) {
        if (genderOptions[i].checked) {
            gender = genderOptions[i].value;
        }
    }

    if (name === "" || age === "" || gender === "" || email === "") {
        alert("Please fill all fields!");
        return;
    }

    var table = document.getElementById("t2");

    var newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = age;
    newRow.insertCell(2).innerHTML = course;
    newRow.insertCell(3).innerHTML = gender;
    newRow.insertCell(4).innerHTML = email;

    var deleteCell = newRow.insertCell(5);
    deleteCell.innerHTML = "<button onclick='deleteRow(this)'; style='background-color:red'>Delete</button>" ;

    document.getElementById("studentForm").reset();
}

function deleteRow(button) {
    var row = button.parentNode.parentNode;
    row.remove();
}
     

  