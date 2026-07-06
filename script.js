const container = document.createElement("div");
container.className = "container mt-5";

document.body.append(container);

const calculator = document.createElement("div");
calculator.className = "calculator";

container.append(calculator);

const display = document.createElement("input");

display.type = "text";
display.id = "display";
display.readOnly = true;

calculator.append(display);

const buttons = [
"C","←","%",
"/",
"7","8","9","*",
"4","5","6","-",
"1","2","3","+",
"0","00",".","="
];

const buttonContainer = document.createElement("div");

buttonContainer.className = "buttons";

calculator.append(buttonContainer);

buttons.forEach(text => {

    const btn = document.createElement("button");

    btn.innerText = text;

    buttonContainer.append(btn);

});

const allButtons = document.querySelectorAll("button");

allButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

let value = btn.innerText;

});
});

if(value==="C"){
display.value="";
}

else if(value==="←"){
display.value=display.value.slice(0,-1);
}

else if(value==="="){

try{

display.value=eval(display.value);

}
catch{

display.value="Error";

}

}

else{

display.value+=value;

}

document.addEventListener("keydown",(event)=>{

const key=event.key;

});

if(!isNaN(key)){
display.value+=key;
}

else if(["+","-","*","/","%","."].includes(key)){
display.value+=key;
}

else if(key==="Enter"){

event.preventDefault();

display.value=eval(display.value);

}

else if(key==="Backspace"){

display.value=display.value.slice(0,-1);

}

else if(key==="Escape"){

display.value="";

}

else{

alert("Only numbers are allowed");

event.preventDefault();

}

