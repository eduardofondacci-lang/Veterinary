function submitPetName() {
  const input = document.getElementById("petname");
  const message = document.getElementById("responseMessage");

  const petName = input.value.trim();

  if (petName === "") {
    message.textContent = "🐾 Please enter your pet's name.";
    message.style.color = "red";
    return;
  }

  message.textContent = `❤️ Thank you! We are ready to take care of ${petName}.`;
  message.style.color = "green";

  input.value = "";
}
