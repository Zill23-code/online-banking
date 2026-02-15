document.getElementById('cash-out').style.display='none';

document.getElementById('add-money-box').addEventListener
('click', function(){
    document.getElementById('addmoney-section').style.display='block';
    document.getElementById('cash-out').style.display='none';
})
document.getElementById('cash-out-box').addEventListener
('click', function(){
    document.getElementById('addmoney-section').style.display='none';
    document.getElementById('cash-out').style.display='block';
})

document.getElementById('btn-add').
addEventListener('click', function(event){
    event.preventDefault;

    const accountNumber= document.getElementById('account').value;
    const pin = document.getElementById('pin-number').value;
    const conVertedpin= parseInt(pin);
    const amount = document.getElementById('amount').value;
    const converTedAmount= parseFloat(amount);
    const mainBalance= document.getElementById('main-balance').innerText;
    const converTedBalance= parseFloat(mainBalance);
    if (accountNumber.length===11){
        if (conVertedpin===1234){
            const sum = converTedBalance + converTedAmount;
            document.getElementById('main-balance').innerText=sum;

        }
        else{
            alert('put a valid pin')
        }

    }

    else{
        alert('put a valid account')
    }

})