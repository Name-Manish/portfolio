const togle = document.getElementById("togle");
const toglebtm = document.getElementById("togle_btm");

// togle.style.display = "flex";
toglebtm.addEventListener("click",()=>{
    if(togle.style.display == "flex"){
        togle.style.display="none";
    }else{
        togle.style.display="flex";
    }
})