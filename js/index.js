let input=document.getElementById("inputText")
let boton=document.getElementById("buttonText")

boton.addEventListener("click",function(){
    localStorage.setItem("dato",input.value);
});
