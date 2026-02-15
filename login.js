document.getElementById('login-btn')
.addEventListener('click', function(event){
    event.preventDefault();
    const accountNumber = document.getElementById('account-number').value;
    const pin = document.getElementById('pin-number').value;
    const convertedPin = parseInt(pin);

    if (accountNumber.length===11){
        
        if (convertedPin===1234){
            window.location.href="main.html"
        }
        else {
            console.log('wrong pin')
        }

    }
    else{
        console.log('put a valid account')
    }

})