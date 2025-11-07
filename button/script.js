let incrementbtn=document.getElementById("incrementbtn");
let decrementbtn=document.getElementById("decrementbtn");
let incrementby5btn=document.getElementById("incrementby5btn");
let decrementby5btn=document.getElementById("decrementby5btn");
let reset=document.getElementById("reset")
let result=document.getElementById("result");
let counter=0;
incrementbtn.addEventListener("click",function(){
    counter=counter+1;
    result.style.color="green"
    result.textContent=counter;
})
decrementbtn.addEventListener("click",function(){
    if(counter>0){
        result.style.color="red"
        counter=counter-1;
    }
    result.textContent=counter;
})
incrementby5btn.addEventListener("click",function(){
    counter=counter+5;
    result.style.color="green"
    result.textContent=counter;
})
decrementby5btn.addEventListener("click",function(){
    if (counter>0){
    counter=counter-5;
    result.style.color="red"
    }
    result.textContent=counter;
})
reset.addEventListener("click",function(){
    counter=0
    result.style.color="black"
    result.textContent=counter;

})
