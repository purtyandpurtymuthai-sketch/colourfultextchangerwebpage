function ChangeColor(color){
    const text=document.getElementById("change-color");
    if(color==="red"){
        text.style.color="red";
        text.style.fontFamily="arial";
    }
    else if(color==="blue"){
        text.style.color="blue";
        text.style.fontFamily="Times New Roman";
    }
    else{
        text.style.color="orange";
        text.style.fontFamily="monospace";
    }
}