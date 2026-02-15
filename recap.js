document.getElementById('btn-add').addEventListener('click',function(event){
    event.preventDefault();
    const pin = document.getElementById('pin-number').value;
    const converTedPin = parseInt(pin);
    const amount = document.getElementById('amount').value;
    const converTedAmount = parseFloat(amount);
    const mainBalance =document.getElementById('main-balance').innerText;
    const converTedBalance = parseFloat(mainBalance);
if (amount && pin){
    if(converTedPin===1234){
        const sum = converTedAmount + converTedBalance;
        document.getElementById('main-balance').innerText = sum;

        console.log('get entry')
    }
    else{
        alert('enter valid pin');
    }

}
else{
    alert('enter amount');
}

})