function sumbmitForm(){

 if ( document.getElementById("n2").value== "") {
    alert("Name must be filled out");
    return false;
  }
   if ( document.getElementById("n3").value== "") {
    alert("last name must be filled out");
    return false;
  }
   if ( document.getElementById("n4").value== "") {
    alert("phone must be filled out");
    return false;
  }
   if ( document.getElementById("area").value== "") {
    alert("text must be filled out");
    return false;
  }
  alert(" Success ");
   clearForm();
}
function clearForm(){
    document.getElementById("n2").value="";
    document.getElementById("n3").value="";
    document.getElementById("n4").value="";
    document.getElementById("area").value="";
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