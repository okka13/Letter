const message = `I don’t even know if you’ll ever read this.\nBut if you do… I just wanted to wish you a happy birthday.\n\nMay you get everything you want, and may God always protect you.\n\nJust a simple greeting and a little prayer, sorry… I'm not good at putting sentences together.\n\nAnyway,sorry if this is too late, but whatever happens, I hope you're okay.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
