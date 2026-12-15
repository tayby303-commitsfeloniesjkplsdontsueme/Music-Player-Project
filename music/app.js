import './music/style.css'

document.querySelector("body").classList.add("light");
const swap = document.querySelector(".swap")

swap.addEventListener("click", ()=>function(){
    if (document.querySelector("body").classList.contain("dark")){
       document.querySelector("body").classList.remove("dark");
       document.querySelector("body").classList.add("light");
       console.log("rem d add l");
    } else{
        document.querySelector("body").classList.remove("light");
       document.querySelector("body").classList.add("dark");
       console.log("rem l add d");
    }
})