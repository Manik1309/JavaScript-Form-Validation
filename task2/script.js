
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;
    const aadhar = document.getElementById('aadhar').value;
    const pan = document.getElementById('pan').value;
    const password = document.getElementById('password').value;

  
   function nameValidation(name) {
    const errorEl = document.getElementById('nameError');
    errorEl.innerText = ''; 
     if (!/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(name)) {
    errorEl.innerText = 'Name should contain only letters and spaces';
    return false;
  }
  return true;
}
 nameValidation(name);

function emailValidation(email) {
    const errorEl = document.getElementById('emailError');
    errorEl.innerText = ''; 
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        errorEl.innerText = 'Invalid email format';
        return false;
    }
    return true;
}
emailValidation(email);

function mobileValidation(mobile) {
    const errorEl = document.getElementById('mobileError');
    errorEl.innerText = ''; 
    if (!/^\d{10}$/.test(mobile)) {
        errorEl.innerText = 'Mobile number must be 10 digits';
        return false;
    }
    return true;
}
mobileValidation(mobile);


function aadharValidation(aadhar) {
    const errorEl = document.getElementById('aadharError');
    errorEl.innerText = ''; 
    if (!/^\d{12}$/.test(aadhar)) {
        errorEl.innerText = 'Aadhar number must be 12 digits';
        return false;
    }
    return true;
}

aadharValidation(aadhar);

function panValidation(pan) {
    const errorEl = document.getElementById('panError');
    errorEl.innerText = ''; 
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
        errorEl.innerText = 'PAN must be in the format ABCDE1234F';
        return false;
    }
    return true;
}

panValidation(pan);

function passwordValidation(password) {
    const errorEl = document.getElementById('passwordError');
    errorEl.innerText = ''; 
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/.test(password)) {
        errorEl.innerText = 'Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number';
        return false;
    }
   return true;
}

passwordValidation(password);

    if (nameValidation(name) && emailValidation(email) && mobileValidation(mobile) && aadharValidation(aadhar) && panValidation(pan) && passwordValidation(password)) {
        alert('Form submitted successfully!');
        return true;
    } else {
        alert('Please correct the errors in the form.');
        return false;
    }
}