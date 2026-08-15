// Copies the code inside a .code-card's <pre> to the clipboard.
// Kept separate from pass.js so the login logic file is never touched.
function copyCode(btn) {
  var card = btn.closest(".code-card");
  var pre = card ? card.querySelector("pre") : null;
  if (!pre) return;

  var text = pre.innerText;

  function showCopied() {
    var original = btn.getAttribute("data-label") || "Copy";
    btn.classList.add("copied");
    btn.querySelector(".copy-label").textContent = "Copied!";
    setTimeout(function () {
      btn.classList.remove("copied");
      btn.querySelector(".copy-label").textContent = original;
    }, 1500);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showCopied, function () {
      fallbackCopy(text, showCopied);
    });
  } else {
    fallbackCopy(text, showCopied);
  }
}

function fallbackCopy(text, onDone) {
  var temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.focus();
  temp.select();
  try {
    document.execCommand("copy");
  } catch (e) {}
  document.body.removeChild(temp);
  if (onDone) onDone();
}
