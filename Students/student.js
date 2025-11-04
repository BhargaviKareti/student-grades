class Person{
    constructor(name,age){
        this.name=name
        this.age=age
 }
}
 class Students extends Person{
      constructor(name,age,marks){
        super(name,age)
        this.marks=marks
}
 
    totalmarks(){
        let total=0;
        for(let m of this.marks){
          total=total + m
        }
        
        return total;
    }
    avg(){
       return this.totalmarks()/this.marks.length;
    }
    grades(){
        let avg=this.avg();
        if(avg >= 90){
            return "A"
        }
        else if(avg >= 80){
            return "B"
        }
        else if(avg >= 70){
            return "C"
        }
        else if(avg >= 60){
            return "D"
        }
        else if(avg >= 50){
            return "E"
        }
        else{
            return "F"
        }
    }
}


let students=[new Students("Divya",22,[90,92,88]),
              new Students("Jhansi",23,[82,91,88])
]
function addstudentdata(...newstudents){
    students=[...students,...newstudents]
    displaystudents();

}
function res(){
  const name = document.getElementById("name").value.trim();
  const age=parseFloat(document.getElementById("age").value);
  const maths = parseFloat(document.getElementById("maths").value);
  const phy = parseFloat(document.getElementById("phy").value);
  const che= parseFloat(document.getElementById("che").value);
  if (!name || age<=0 || age>100 || isNaN(maths) || maths <= 0 || maths>100 || isNaN(phy) || phy <= 0 || phy>100 || isNaN(che) || che <= 0 ||che>100) {
    alert("Please enter a valid name or marks");
    return;
  }
  const marks=[maths,phy,che]
  const std=new Students(name,age,marks)
  addstudentdata(std)
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("maths").value = "";
  document.getElementById("phy").value = "";
  document.getElementById("che").value = "";
   
}
function displaystudents(){
  const table = document.getElementById("studenttable");
  table.innerHTML = "";
  for (let s of students) {
    table.innerHTML =
      table.innerHTML +
`<tr>
    <td>${s.name}</td>
    <td>${s.age}</td>
    <td>${s.marks[0]}</td>
    <td>${s.marks[1]}</td>
    <td>${s.marks[2]}</td>
    <td>${s.totalmarks()}</td>
    <td>${s.avg()}</td>
    <td>${s.grades()}</td>
</tr>`;
  }

}
document.addEventListener("DOMContentLoaded", displaystudents);



// let studentno=[{name:"Bhargavi",hallticket:12341,age:22,Maths:80,phy:90,che:80,total:250,avg:83.6,grade:"B"},
//   {name:"Chandana",hallticket:12342,age:23,Maths:85,phy:90,che:82,total:257,avg:85.6,grade:"B"},
//   {name:"Navaz",hallticket:12343,age:22,Maths:90,phy:90,che:90,total:270,avg:90,grade:"A"},
//   {name:"Abhilash",hallticket:12344,age:23,Maths:70,phy:60,che:65,total:195,avg:65,grade:"C"},
//   {name:"Pravalika",hallticket:12345,age:24,Maths:80,phy:90,che:80,total:250,avg:83.6,grade:"B"}


// ]
// const studentTable=document.getElementById("studenttable")
//   studentno.forEach(function (marks) {
//         const row = document.createElement("tr");
//         row.innerHTML = `<td>${marks.name}</td>
//         <td>${marks.Maths}</td>
//         <td>${marks.phy}</td>
//         <td>${marks.che}</td>
//        <td> ${marks.total}</td>
//        <td> ${marks.avg}</td>
//        <td> ${marks.grade}</td>
//         `;
//         studentTable.appendChild(row);
//       });

//     function result() { 
//       const input = parseInt(document.getElementById("hallticket").value.trim());
//       const found=studentno.find(function (ticket){
//         return ticket.hallticket===input;
//       });
//       const resultdiv = document.getElementById("studenttable");
//       resultdiv.innerHTML="";
//       if (found) {
//          const row = document.createElement("tr");
//          row.innerHTML = `
//       <td>${found.name}</td>
//       <td>${found.age}</td>
//       <td>${found.Maths}</td>
//       <td>${found.phy}</td>
//       <td>${found.che}</td>
//       <td>${found.total}</td>
//       <td>${found.avg}</td>
//       <td>${found.grade}</td>
//     `;
//     resultdiv.appendChild(row);
//   } else {
//     resultdiv.innerHTML = ` hallticket number not found.`;
//   }
        
//   }

