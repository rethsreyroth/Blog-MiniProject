const students = [
  {
    firstName: "John",
    lastName: "Doe",
    age: 20,
    gender: "male",
    photo: "img/male.png"
  },
  {
    firstName: "Sokha",
    lastName: "Chan",
    age: 22,
    gender: "female",
    photo: "img/female.png"
  },
  {
    firstName: "Dara",
    lastName: "Kim",
    age: 19,
    gender: "male",
    photo: "img/male.png"
  },
  {
    firstName: "Mara",
    lastName: "Mey",
    age: 19,
    gender: "female",
    photo: "img/female.png"
  },
  {
    firstName: "Bona",
    lastName: "Sokhom",
    age: 23,
    gender: "male",
    photo: "img/male.png"
  }
]
let studentList = document.querySelector("#studentList");
let div = document.createElement("div")
for(let student of students){
  studentList.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card shadow ${student.gender == 'female'?'border-female':'border-male'}">
              <div class="card-body text-center">
                  <img src="${student.photo}" class="img-fluid rounded-circle mb-3 w-50">
                  <h5>${student.firstName +' '+ student.lastName}</h5>
                  <p class="mb-1">Age: ${student.age}</p>
                  <p class="mb-0">Gender: ${student.gender}</p>
              </div>
          </div>
        </div>
  `

}