document.getElementById('login-btn').addEventListener('click', function(event){
    event.preventDefault();
    const pin = document.getElementById('pin-number').value;
    const conVertedpin= parseInt(pin);
    const account = document.getElementById('account-number').value;
    
if (account.length===11){
    if (conVertedpin===1234){
        window.location.href="main.html"
    }
    else{
        alert('enter a valid pin');
    }
    
}
else{
    alert('enter a valid account number');
}

})