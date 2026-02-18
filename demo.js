console.log("hello worls .. ");

let tasks = [];

console.log("hello world ");

const form = document.getElementById("myform");
const tablebody = document.getElementById("tablebody");
const errorMsg = document.getElementById("errormessage");

form.addEventListener("submit",function(e){
    e.preventDefault();
    savedetail();
});

function savedetail(){

const myid = document.getElementById("myid").value.trim(); 
const input = document.getElementById("inputdata").value.trim();  
      
  if(!validateform(input)) return;
  const task = { input }; 
        if(myid === ""){
            tasks.push(task);
            console.log("its array");
            console.log(tasks);
        }
        else {
            tasks[myid] = task;
            document.getElementById("myid").value = "";
        }
        form.reset();
        rendertable();
} 

function validateform(input){

    if(!input ){
        errorMsg.textContent= "Fill the Fields ";
        return false;
    }
    errorMsg.textContent = " ";
    return true ;  
}

function formclear(){
     document.getElementById("myid").value = "" ;
     document.getElementById("myform").reset() ;
     errorMsg.textContent = "";
} 

function Editbutton(index){
console.log("on edit clcick ");
console.log(tasks);
const hello  = tasks[index];
console.log(hello.input);



document.getElementById("inputdata").value = hello.input;
document.getElementById("myid").value = index;
}

function Deletebutton(index){
    tasks.splice(index,1);
    rendertable();
    formclear();
}



function rendertable()
{
    tablebody.innerHTML = "";

    tasks.forEach((task , index) => {
        
        const row = document.createElement("tr");
        row.innerHTML = `
         <td> ${task.input}</td>
         <td> <button  class="btnnn" onclick="Editbutton(${index})"> Edit </button>
             <button class="btnnn" onclick="Deletebutton(${index})"> Delete </button> </td>
        `;

        tablebody.appendChild(row);
    });
    console.log(JSON.stringify(details));
}

