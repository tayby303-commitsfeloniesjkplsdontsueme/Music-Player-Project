document.querySelector("body").classList.add("light");
const swap = document.querySelector(".swap")
function colsty(){
    if (document.querySelector("body").classList.contain("dark")){
       document.querySelector("body").classList.remove("dark");
       document.querySelector("body").classList.add("light");
    } else{
        document.querySelector("body").classList.remove("light");
       document.querySelector("body").classList.add("dark");
    }
}
swap.addEventListener("click", ()=>colsty())