var inputcontainer=document.querySelector(".input-container")
var textarea=inputcontainer.querySelector("textarea")
var currentnumber=inputcontainer.querySelector(".current-number")
var limitnumber=inputcontainer.querySelector(".limit-number")
var error=inputcontainer.querySelector(".error")

textarea.addEventListener("keyup",function(){
    var characterlength = textarea.value.length
    currentnumber.innerHTML=characterlength
    if(characterlength<200){
        error.style.display="none"
        
    }
    else{
        error.style.display="block"
    }





})

