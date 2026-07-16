function registration(){

const firstName=document.getElementById("firstName").value;
const lastName=document.getElementById("lastName").value;
const studentId=document.getElementById("studentId").value;
const email=document.getElementById("email").value;
const credit=document.getElementById("credit").value;
const department=document.getElementById("department").value;

let hasError=false;

document.getElementById("fnameError").innerHTML="";
document.getElementById("lnameError").innerHTML="";
document.getElementById("idError").innerHTML="";
document.getElementById("emailError").innerHTML="";
document.getElementById("creditError").innerHTML="";
document.getElementById("deptError").innerHTML="";

if(firstName==""){

document.getElementById("fnameError").innerHTML="First name is required";
hasError=true;

}

if(lastName==""){

document.getElementById("lnameError").innerHTML="Last name is required";
hasError=true;

}

if(studentId==""){

document.getElementById("idError").innerHTML="Student ID is required";
hasError=true;

}
else if(!studentId.includes("-")){

document.getElementById("idError").innerHTML="Student ID must contain -";
hasError=true;

}

if(email==""){

document.getElementById("emailError").innerHTML="Email is required";
hasError=true;

}
else if(!email.includes("@student.aiub.edu")){

document.getElementById("emailError").innerHTML="Invalid AIUB email";
hasError=true;

}

if(credit==""){

document.getElementById("creditError").innerHTML="Credit is required";
hasError=true;

}
else if(credit<0 || credit>=148){

document.getElementById("creditError").innerHTML="Credit must be between 0 and 147";
hasError=true;

}

if(department==""){

document.getElementById("deptError").innerHTML="Department is required";
hasError=true;

}

if(!hasError){

document.getElementById("studentList").innerHTML +=

"<tr>" +

"<td>"+firstName+"</td>"+

"<td>"+lastName+"</td>"+

"<td>"+studentId+"</td>"+

"<td>"+email+"</td>"+

"<td>"+credit+"</td>"+

"<td>"+department+"</td>"+

"</tr>";

document.getElementById("firstName").value="";
document.getElementById("lastName").value="";
document.getElementById("studentId").value="";
document.getElementById("email").value="";
document.getElementById("credit").value="";
document.getElementById("department").value="";

}

return false;

}