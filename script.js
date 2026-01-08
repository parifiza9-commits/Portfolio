const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value;
  const email = form.querySelector("input[type='email']").value;
  const message = form.querySelector("textarea").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields");
  } else {
    alert("Message sent successfully!");
    form.reset();
  }
});
