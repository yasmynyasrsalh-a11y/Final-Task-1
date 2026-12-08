function showWelcome() {
  const msg = "أهلاً بك في التقرير!";
  alert(msg);

  const box = document.getElementById("welcomeMsg");
  if (box) {
    box.innerText = msg;
  }
}
