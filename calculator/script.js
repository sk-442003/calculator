const input = document.getElementById("display");
const btn= document.querySelectorAll("button");
btn.forEach((button) =>{
 button.addEventListener("click",()=>{
    const store = button.innerText;
    if(store === "c"){
        input.value = "";
    }
    else if( store === "=" ){
       try{
        input.value = eval(input.value);
       }
       catch{
        input.value="Error";
       }
    }
    else if(store === "%"){
        input.value = input.value / 100
    }
    else if(store === "^"){
        input.value=Math.sqrt(input.value)
    }
    else if(store === "X"){

            input.value =
            input.value.slice(0,-1);
}
    else{
        input.value += store;
    }
 });

});