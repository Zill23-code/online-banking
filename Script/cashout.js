document.getElementById('cashout-btn').addEventListener('click',function(event){

    event.preventDefault();
    const accountNumber = document.getElementById('account-number').value;
    const amount =getInputValue('cashout-amount');
    const pinNumber = getInputValue('cashout-pin');
    const mainBalance= getInnerTextByid('main-balance');
    
if (amount>mainBalance){
    alert('insufficient balance')
    return;
}


    if (accountNumber.length===11){
if (pinNumber===1234){
    const sum = mainBalance-amount;
    setInnerTextByIdandValue('main-balance',sum);

    const container = document.getElementById('transaction-container')
        
    const p= document.createElement('p');
    p.innerText=`
cashout ${amount} from ${accountNumber} account

`
container.appendChild(p);

}
else{
    alert('pin is not correct');
}
    }
    else{
        alert('account is not valid pin');
    }


})