// select display using exacyt id
const display = document.getElementById("display");

//Append clicked button value to the screen
function appendToDisplay(value){
    display.value += value;
}
// Clear everything
function clearDisplay(){
    display.value = "";
}
//Delete the last character
function deleteLast(){
    display.value = display.value.slice(0, -1);
}
//toggle between + and -
function toggleSign(){
    if (display.value.startsWith("-")){
        display.value =
        display.value.substring(1);
    }else if(display.value.length > 0){
        display.value = "-" + display.value;
    }
}
//convert to percentage
function percentage(){
    try{
        display.value = (parseFloat(display.value) / 100).toString();
    } catch {
      display.value = "Error;"
    }
}
//Handle parentheses smartly
function addParentheses(){
    const value = display.value;
    const openCount = (value.match(/\(/g) || []).length;

    if (openCount === closeCount || value.endsWith("(")){
        display.value += "(";
    }else {
        display.value += ")";
    }
}
//Evcaluate the mathematical expression
function calculateResult() {
     const display = document.getElementById("display");
     try {
        // Evaluate the expression in the display
        display.value = eval(display.value);
     } catch (error) {
        display.value = "Error;"
     }
}

   let justCalculated = false;

   function appendValue(val){
    const display = document.getElementById("display");

    if (justCalculated){
        display.value = "";
        justCalculated = false;
    }
    display.value += val;
   }

   function calculateResult(){
    const display = document.getElementById("display");

    const input = display.value;

    if (!/^[0-9+\-*/.()]+$/.test(input)){
        display.value = "Error";
        justCalculated = true;
        return;
    }

    try {
        display.value = Function(' "use strict"; return (' + input +') ')();
        justCalculated = true;
    } catch(error){
            display.value = "Error";
            justCalculated = true;
    }
   }
