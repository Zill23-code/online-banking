document.getElementById('btn-add')
.addEventListener('click', function(event){
    event.preventDefault();
    const amount = getInputValue('amount');
    const pin = getInputValue('pin-number');
    const account= document.getElementById('account').value;
    const mainBalance = getInnerTextByid('main-balance');
    const selectedBank = document.getElementById('all-bank').value;
    console.log(selectedBank);

    
    if(amount<0){
        alert('put a positive number')
        return;
    }

   if (account.length===11){
    if(pin===1234){
        const sum = mainBalance + amount;
        //document.getElementById('main-balance').innerText=sum;
        setInnerTextByIdandValue('main-balance',sum);
        const container = document.getElementById('transaction-container')
        
       // const p= document.createElement('p');
        //p.innerText=`
        //added ${amount} from ${account} account
        
       // `
       // container.appendChild(p);
       //other method to add 
       const div= document.createElement('div');
       div.classList.add('bg-red-400')
       div.innerHTML=`
       <h1 class="text-yellow-300"> Added Money from ${selectedBank} </h1>
       <h3> ${amount} </h3>
       <p> account number: ${account} </p>
       
       
       `
       container.appendChild(div);
        







    }
    else{
        alert('block');
    }
console.log('valid account');
   }
   else{
    alert ('invalid account');
   }
    
    

})
