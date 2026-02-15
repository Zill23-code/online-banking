document.getElementById('cash-out').style.display='none';

document.getElementById('add-money-box').addEventListener('click', function(){
    handletoggle('addmoney-section', 'block');
    handletoggle('cash-out', 'none');
    handletoggle('transaction-history', 'none');
   // document.getElementById('addmoney-section').style.display='block';
   // document.getElementById('cash-out').style.display='none';
})
document.getElementById('cash-out-box').addEventListener('click',function(){
    handletoggle('addmoney-section','none');
    handletoggle('cash-out','block');
    handletoggle('transaction-history', 'none');

})
