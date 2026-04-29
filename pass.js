function passcheck() {
  const password = document.getElementById("pass1").value;

  if (password === "give code") {
    // store login state
    localStorage.setItem("loggedIn", "true");

    // redirect manually
    window.location.href = "choose.html";
    return false;
  } else {
    alert("Wrong Password");
    return false;
  }
}