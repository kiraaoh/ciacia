
const mailboxScreen = document.querySelector("#mailboxScreen");
const mailboxButton = document.querySelector("#mailboxButton");
const letterScreen = document.querySelector("#letterScreen");

mailboxButton.addEventListener("click", () => {

  // Start the mailbox zoom animation
  mailboxScreen.classList.add("mailbox-zoom");

  // Darken the screen and reveal the letter
  setTimeout(() => {
    mailboxScreen.hidden = true;
    letterScreen.hidden = false;
    letterScreen.classList.add("letter-reveal");
  }, 900);

});
