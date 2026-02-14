function clearScreen(){
    document.getElementById("result").value="";

}
function setScreenValue(value) {
    const r = document.getElementById("result");
    if(r.value ==="Enter an expression"|| r.value === "Invalid expression") r.value="";
    r.value +=value;


}
function calculateResult() {
    const resultElement =document.getElementById("result");
    const expression =resultElement.value.trim();
}