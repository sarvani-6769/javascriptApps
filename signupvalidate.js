///validation logic
function validate() {
  //request data gathering logic
  let user_name = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/; //regular expressions
  let mbregex = /[0-9]{10}/;
  let email = document.getElementById("email");
  //validation logic
  if (user_name == "") {
    alert("please enter username:");
    return false;
  }
  if (password == "") {
    alert("please enter password");
    return false;
  }
  if (password.length < 8 || password.length > 12) {
    alert("password should be minimum 8 characters and maximum 12 characters");
    return false;
  }
  if (!regex.test(password)) {
    alert("password should be in capital leters and small letters");
    return false;
  }
  if (conform_password != password) {
    alert("password not matching");
    return false;
  }
  if (mobile_no != "") {
    alert("please enter mobile number");
    return false;
  }
  if (mobile_no.length < 10) {
    alert("mobile number should be 10");
    return false;
  }
  if (!mbregex.test(mobile_no)) {
    alert("mobile number should contain only 10 digits");
    return false;
  }
  if (email == "") {
    alert("please enter email");
    return false;
  }
  if (email.includes(".com")) {
    alert("enter valid email");
  }

  return true;
}
