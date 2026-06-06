let students = [];
let idCounter = 1;

function addStudent() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;
    let email = document.getElementById("email").value;

    if(name === "" || course === "" || email === ""){
        alert("Please fill all fields");
        return;
    }

    students.push({
        id: idCounter++,
        name: name,
        course: course,
        email: email
    });

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("email").value = "";

    displayStudents();
}

function displayStudents() {

    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student,index)=>{

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}

function editStudent(index){

    let student = students[index];

    let newName = prompt("Enter New Name", student.name);
    let newCourse = prompt("Enter New Course", student.course);
    let newEmail = prompt("Enter New Email", student.email);

    if(newName && newCourse && newEmail){
        students[index].name = newName;
        students[index].course = newCourse;
        students[index].email = newEmail;

        displayStudents();
    }
}

function searchStudent(){

    let searchValue = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {

        let text = row.textContent.toLowerCase();

        if(text.includes(searchValue)){
            row.style.display = "";
        }else{
            row.style.display = "none";
        }
    });
}