// document.getElementById('Sign-up').addEventListener('click', function(event){
// event.preventDefault();

//     // console.log('mona')
//     const phoneNum = document.getElementById('phone-number');
//     console.log(phoneNum.value)
//     const otp = document.getElementById('OTP')
//     console.log(otp.value)

// })


document.getElementById('Sign-up').addEventListener('click', function(event){
event.preventDefault();
const phoneNumber = document.getElementById('phone-number').value;

const pin = document.getElementById('OTP').value;
 console.log(phoneNumber, pin)
 if(phoneNumber.length===11 && pin.length === 4){
     console.log('mona tumi porer dhape jaite paro')
  window.location.href='home.html'
 }
 else{
     alert('eror')
 }
})