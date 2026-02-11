const users = [
  { id: 1, firstName: "John", lastName: "Doe", gender: "Male", status: "Active" },
  { id: 2, firstName: "Anna", lastName: "Smith", gender: "Female", status: "Disabled" },
  { id: 3, firstName: "David", lastName: "Lee", gender: "Male", status: "Active" },
  { id: 4, firstName: "Maria", lastName: "Garcia", gender: "Female", status: "Active" },
  { id: 5, firstName: "James", lastName: "Brown", gender: "Male", status: "Disabled" },
  { id: 6, firstName: "LIly", lastName: "Johana", gender: "Female", status: "Disabled" },
];
let userTable = document.getElementById("userTable");

users.forEach(user => {
  // *************style 1*************
  // userTable.innerHTML += `
  //     <tr>
  //       <td>${user.id}</td>
  //       <td>${user.firstName}</td>
  //       <td>${user.lastName}</td>
  //       <td>${user.gender}</td>
  //       <td>
  //         <span class="badge ${user.status == 'Active' ? "bg-success" : "bg-secondary"}">
  //           ${user.status}
  //         </span>
  //       </td>
  //     </tr>
  // `

// *************style 3*************
  let row = userTable.insertRow();
  let td_5 = row.insertCell(user);
  let td_4 = row.insertCell(user);
  let td_3 = row.insertCell(user);
  let td_2 = row.insertCell(user);
  let td_1 = row.insertCell(user);

  td_1.innerText = `${user.id}`
  td_2.innerText = `${user.firstName}`
  td_3.innerText = `${user.lastName}`
  td_4.innerText = `${user.gender}`
  td_5.innerHTML = `
                    <span class="badge ${user.status == 'Active'?'bg-success':'bg-secondary'}">
                      ${user.status}
                    </span>
                  `

});