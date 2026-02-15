document.getElementById('btn-add')
.addEventListener('click', function(event){
    event.preventDefault;
    const amaount= document.getElementById('amaount').value;
    const convertedAmaount= parseFloat(amaount);
    const pin=document.getElementById('pin-number').value;
    const convertedPin = parseInt(pin);
    const mainBalance = document.getElementById('main-balance').innerText;
const convertedBalance =parseFloat(mainBalance);
    if (convertedPin===1234){
        const sum =convertedBalance+convertedAmaount;
        const mainBalance = document.getElementById('main-balance').innerText=sum;
    }
    else{
        console.log('invalid pin');
    }

})