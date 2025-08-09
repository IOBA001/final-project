function showPassword(){
    let password = document.getElementById("inp2");
    if (password.type=="password"){
        password.type="text"
    }
    else {
        password.type="password";
    }
}

    function getCookie(name) {
      const value = "; " + document.cookie;
      const parts = value.split("; " + name + "=");
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    
    function setCookie(name, value, days) {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = name + "=" + value + "; expires=" + expires + "; path=/";
    }

    window.onload = function() {
      if (!getCookie('cookieConsent')) {
        document.getElementById('cookie-banner').style.display = 'block';
      }

      document.getElementById('accept-cookies').onclick = function() {
        setCookie('cookieConsent', 'true', 365);
        document.getElementById('cookie-banner').style.display = 'none';
      };
    };
   function getMethods(obj) {
      let methods = new Set();
      let current = obj;

      while (current !== Object.prototype) {
        Object.getOwnPropertyNames(current).forEach((prop) => {
          if (typeof obj[prop] === 'function') {
            methods.add(prop);
          }
        });
        current = Object.getPrototypeOf(current);
      }

      return Array.from(methods);
    }

    
    class Animal {
      gmail() {}
      phone() {}
    }

    class Dog extends Animal {
      twwiter() {}
      google() {}
    }

    const myDog = new Dog();

    function showMethods() {
      const methods = getMethods(myDog).filter(m => m !== 'constructor');
      const outputDiv = document.getElementById('output');
      outputDiv.innerHTML = `<strong>all to use</strong><br><code>${methods.join(', ')}</code>`;
    }
    const menu = document.querySelector(".menu");
const menuItems = document.querySelectorAll(".menuItem");
const hamburger= document.querySelector(".hamburger");
const closeIcon= document.querySelector(".closeIcon");
const menuIcon = document.querySelector(".menuIcon");

function toggleMenu() {
  if (menu.classList.contains("showMenu")) {
    menu.classList.remove("showMenu");
    closeIcon.style.display = "none";
    menuIcon.style.display = "block";
  } else {
    menu.classList.add("showMenu");
    closeIcon.style.display = "block";
    menuIcon.style.display = "none";
  }
}

hamburger.addEventListener("click", toggleMenu);

menuItems.forEach( 
  function(menuItem) { 
    menuItem.addEventListener("click", toggleMenu);
  }
)