function generate_otp() {
    let otp =1000+ Math.floor(Math.random()*9000);
    document.getElementById('otp').innerText ='Your OTP is: ' +otp;
    document.getElementById('otp').style.color='white';
}
generate_otp();