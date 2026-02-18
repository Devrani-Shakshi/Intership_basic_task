let details = [];

console.log("hello world ");

const form = document.getElementById("myform");
const tablebody = document.getElementById("itsbody");
const errorMsg = document.getElementById("errormessage");

form.addEventListener("submit",function(e){
    e.preventDefault();
    savedetail();
});

function savedetail(){

const EditIndex = document.getElementById("EditIndex").value.trim(); 
const name = document.getElementById("name").value.trim();  
const email = document.getElementById("email").value.trim();  
const mobile = document.getElementById("mobile").value.trim();  
const age = document.getElementById("age").value.trim();  
      
  if(!validateform(name , email , age , mobile)) return;

  const detail = { name , email , age , mobile }; 

        if(EditIndex === ""){
            details.push(detail);

            console.log("its array");
            console.log(details);
        }
        else {
            details[EditIndex] = detail;
            document.getElementById("EditIndex").value = "";
        }
        form.reset();
        rendertable();
} 

function validateform( name , email, age, mobile){

    if(!name || !email || !age || !mobile ){
        errorMsg.textContent= "Fill All the Fields ";
        return false;
    }
    const emailreg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ;

    if(!emailreg.test(email)){
        errorMsg.textContent = "Incorrect email !!! ";
           return false;
    }

    
    if(age > 100){
        errorMsg.textContent = "Age should not more than 100 !!! ";
           return false;
    } 
    const pattern = /^\d{10}$/ ;

    if(!pattern.test(mobile)){
         errorMsg.textContent = "Mobile Number Must be 10 digit !!! ";
            return false;
    }
    errorMsg.textContent = " ";
    return true ;  
}

function formclear(){
     document.getElementById("EditIndex").value = "" ;
     document.getElementById("myform").reset() ;
     errorMsg.textContent = "";
} 

function Editbutton(index){

console.log("on edit clcick ");
console.log(details);

const hello  = details[index];

console.log(hello.name);
console.log(hello.mobile);
console.log(hello.age);
console.log(hello.email);


document.getElementById("name").value = hello.name;
document.getElementById("mobile").value = hello.mobile;
document.getElementById("age").value = hello.age;
document.getElementById("email").value = hello.email;
document.getElementById("EditIndex").value = index;
}

function Deletebutton(index){
    details.splice(index,1);
    rendertable();
    formclear();
}



function rendertable()
{
    tablebody.innerHTML = "";

    details.forEach((detail , index) => {
        
        const row = document.createElement("tr");
        row.innerHTML = `
         <td> ${detail.name}</td>
         <td>${detail.email} </td>
         <td> ${detail.age}</td>
         <td> ${detail.mobile}</td>
         <td> <button onclick="Editbutton(${index})"> Edit </button>
             <button onclick="Deletebutton(${index})"> Delete </button> </td>
        `;

        tablebody.appendChild(row);
    });
    console.log(JSON.stringify(details));
}

