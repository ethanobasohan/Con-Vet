//originally created on the 11th by joseph
//edited on the 16th by Joseph.
//new additions include login being saved.
//also created a logout function
//information is stored localy FOR NOW. will be changed soon
//forms and ids for signup and login
//both are able to be used interchangably
//edited on the 27th by Joseph
//Backend Available.
const form = document.getElementById('form');
const loginform = document.getElementById('loginform');
const usernameInput = document.getElementById('usernameinput');
const passwordInput = document.getElementById('passwordinput');
const repeatPasswordInput = document.getElementById('repeatpasswordinput');
const errorMessage = document.getElementById('errormessage');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const repeatPassword = repeatPasswordInput.value;
    console.log(username, password, repeatPassword);

    //sends information to the back end
    //waits for response
    try {
      const response = await fetch('/signup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ username, password, repeatPassword })
      });
      const result = await response.json();

      if (response.ok) {
        localStorage.setItem('currentuser', username);
        alert("Your account has been created!");
        window.location.href = 'main_page.html';
      } else {
        errorMessage.innerText = result.error;
      }
    } catch (error) {
      console.error(error);
      errorMessage.innerText = 'Something went wrong.';
    }
  });
}



if (loginform) {
  loginform.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    try {
      const response = await fetch('/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('currentuser', username);
        alert("Successfuly Logged in!");
        window.location.href = 'main_page.html';
      } else {
        errorMessage.innerText = data.error;
      }
    } catch (error) {
      console.error("Something went Wrong", error);
      errorMessage.innerText = 'Something went wrong.';
    }
  });
}
//removed signup errors function and moved it to back end

if (usernameInput && passwordInput && repeatPasswordInput) {
  const inputs = [usernameInput, passwordInput, repeatPasswordInput];
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      input.parentElement.classList.remove('incorrect');
      errorMessage.innerText = '';
    });
  });
}


document.addEventListener("DOMContentLoaded", () => {
//LOG IN MESSAGE GOES HERE
  const logincontainerbutton = document.getElementById('logincontainer');
  const loggedcontainerbutton = document.getElementById('loggedcontainer');
  const usernametexts = document.getElementById('usernametext');
  const currentuser =  localStorage.getItem('currentuser');
  const logmeoutbutton = document.getElementById('logmeoutcontainer')
  const avatarSrc = localStorage.getItem('userAvatar');
  const profileImg = document.getElementById('userpfp');

  if (avatarSrc && profileImg ) {
    profileImg.src = avatarSrc;
  }

 if (logmeoutbutton) {
    logmeoutbutton.addEventListener('click', () => {
     localStorage.removeItem('currentuser');
     window.location.href='main_page.html';
    })
 }


  if (currentuser) {
   logincontainerbutton.style.display = 'none';
   loggedcontainerbutton.style.display = 'block';
   logmeoutbutton.style.display = 'block';

    usernametexts.textContent = `Hello ${currentuser}`;
  }
  else {
  logincontainerbutton.style.display = 'block';
   loggedcontainerbutton.style.display = 'none';
   logmeoutbutton.style.display = 'none';

 }



})