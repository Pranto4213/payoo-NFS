document.getElementById('cash-btn').addEventListener('click', function(event){
event.preventDefault();
const amount =document.getElementById('aco-num').value;
const otp =document.getElementById('otp').value;
const pAmount = document.getElementById('p-amount').innerText;
const preAmount =parseInt(pAmount)
if(otp==='1212'){
    const amountNum =parseInt(amount)
     const total =preAmount - amountNum;
    console.log(total)
    document.getElementById('p-amount').innerText = total;
}
else{
    alert ("erro , Place try again")
}

})

document.getElementById('btn-add-money').addEventListener('click', function(){
document.getElementById('cash-out').classList.add('hidden')
document.getElementById('add-money').classList.remove('hidden')


})