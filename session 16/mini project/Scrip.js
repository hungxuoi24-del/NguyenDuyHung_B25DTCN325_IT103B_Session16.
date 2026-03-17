let employee = [
    {
        id: 1, fullName: "Nguyễn Văn Cao", email: "caov@gmail.com", dob: "03/03/2001", position: "Trưởng phòng",
    }
];
let idEmployee = 1;
let isUpdate = null;

let form = document.getElementById("forEmployee");
let fullNameInput = document.getElementById("fullName");
let emailInput = document.getElementById("email");
let dobInput = document.getElementById("dateOfBirth");
let positionValueInput = document.getElementById("position");

let errorFullName = document.getElementById("error-fullName");
let errorEmail = document.getElementById("error-email");
let errorDob = document.getElementById("error-dob");
let errorPosition = document.getElementById("error-position");

let formActions = document.querySelector(".form-actions");
let btnAdd = document.querySelector(".btn btn-primary btnAdd")

let tbody = document.getElementById("tbody");
let footer = document.querySelector(".footer");
let badge = document.querySelector(".badge");
let title = document.querySelector("#mainTitle");

let render = () =>{
    let tr = document.createElement("tr");
    let temp = ""
    employee.forEach(e => {
        tbody.innerHTML += `
        <tr>
            <td>${e.id}</td>
            <td>${e.fullName}</td>
            <td>${e.email}</td>
            <td>${e.dob}</td>
            <td>${e.position}</td>
            <td class="actions"> <button class="btn-edit">Sửa</button> <button class="btn-delete">Xóa</button>  </td>
        </tr>`
    });
    tbody.innerHTML = temp;
}

let validateForm = () =>{
    fullName = fullNameInput.value.trim();
    if(!fullName || fullName === ""){
        errorFullName.innerText = "Tên không được để trống"
        
    }
}

form.addEventListener("submit", (e) =>{
    e.preventDefault();

});
