function login(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

 
  if (email === "admin@example.com" && password === "123456") {
    alert("Login realizado com sucesso!");
  } else {
    alert("Email ou senha incorretos.");
  }
}