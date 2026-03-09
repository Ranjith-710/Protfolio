
window.addEventListener("scroll",function(){

let navbar=document.getElementById("navbar");

if(window.scrollY>50){
navbar.classList.add("scrolled");
}
else{
navbar.classList.remove("scrolled");
}

});

let links=document.querySelectorAll(".nav-link");

links.forEach(link=>{

link.addEventListener("click",function(){

links.forEach(l=>l.classList.remove("active"));
this.classList.add("active");

});

});


document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let message=document.getElementById("message").value.trim();

let valid=true;

if(name===""){
document.getElementById("nameError").innerText="Name required";
valid=false;
}else{
document.getElementById("nameError").innerText="";
}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
document.getElementById("emailError").innerText="Valid email required";
valid=false;
}else{
document.getElementById("emailError").innerText="";
}

if(message===""){
document.getElementById("messageError").innerText="Message required";
valid=false;
}else{
document.getElementById("messageError").innerText="";
}

if(valid){
alert("Form Submitted Successfully!");
}

});


let toggle=document.getElementById("darkModeToggle");

toggle.addEventListener("click",function(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){
localStorage.setItem("theme","dark");
}
else{
localStorage.setItem("theme","light");
}

});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark-mode");
}
