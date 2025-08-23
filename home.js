document.getElementById('add-btn').addEventListener('click', function(event){
event.preventDefault();
const amount =document.getElementById('ac-num').value;
const otp =document.getElementById('pin').value;
const pAmount = document.getElementById('p-amount').innerText;
const preAmount =parseInt(pAmount)
if(otp==='1212'){
    const amountNum =parseInt(amount)
     const total =preAmount + amountNum;
    console.log(total)
    document.getElementById('p-amount').innerText = total;
}
else{
    alert ("erro , Place try again")
}

})
