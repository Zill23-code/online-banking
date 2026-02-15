function getInputValue(id){
    const value = document.getElementById(id).value;
    const conVertedValue= parseFloat(value);
    return conVertedValue;
}

function getInnerTextByid(id){
    const amountValue = document.getElementById(id).innerText;
    const converTedAmount=parseFloat(amountValue);
    return converTedAmount;
}

function setInnerTextByIdandValue(id,value){
    document.getElementById(id).innerText= value;
}
function handletoggle (id,status){
    document.getElementById(id).style.display=status;
}