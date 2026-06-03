// ============================================================
//  validation.js  –  Client-Side Validation + Timing Events
// ============================================================


// -----------------------------------------------------------
//  Helper functions: showError / clearError
//
//  These are extracted into their own functions rather than
//  repeated inline because the same two actions (write a
//  message + colour the border, or undo both) happen for
//  every field. Centralising them means if the error style
//  ever changes we update one place, not four.
// -----------------------------------------------------------
function showError(inputEl, spanEl, message) {
  // textContent is used instead of innerHTML to avoid any risk
  // of injecting executable markup into the page.
  spanEl.textContent = message;
  // The red border gives an immediate visual cue without relying
  // solely on text, which also helps colour-blind users who may
  // rely on the position of the message rather than the colour.
  inputEl.style.borderColor = "#e53e3e";
}

function clearError(inputEl, spanEl) {
  spanEl.textContent = "";
  // Resetting to an empty string lets the element fall back to
  // whatever the stylesheet defines, so we don't hard-code a
  // "valid" colour here that might conflict with the CSS later.
  inputEl.style.borderColor = "";
}


// -----------------------------------------------------------
//  DOM references — collected once at the top
//
//  Querying the DOM is not free; each getElementById call
//  forces the browser to traverse the document tree. By storing
//  references in constants at startup we pay that cost once and
//  reuse the cached node for every subsequent read or write.
// -----------------------------------------------------------
const form          = document.getElementById("signupForm");
const usernameInput = document.getElementById("username");
const emailInput    = document.getElementById("email");
const passwordInput = document.getElementById("password");
const termsInput    = document.getElementById("terms");

const usernameError = document.getElementById("usernameError");
const emailError    = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const termsError    = document.getElementById("termsError");
const successMsg    = document.getElementById("successMessage");

// The regex is compiled once here rather than inside the submit
// handler so it isn't re-compiled on every keystroke or submit.
// This pattern accepts anything@anything.something — it is
// intentionally loose because strict email validation belongs
// on the server, not the client. The client-side check is just
// a quick sanity filter to catch obvious typos.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// -----------------------------------------------------------
//  Part 2 – Form Validation
// -----------------------------------------------------------
form.addEventListener("submit", function (event) {
  // Prevent the browser's default behaviour of sending a GET/POST
  // request and reloading the tab. We want to handle the data
  // ourselves in JavaScript before anything leaves the client.
  event.preventDefault();

  // A single flag tracks overall form validity so we can run
  // every check before deciding whether to show success or not.
  // This is preferable to returning early on the first error
  // because users can then see all problems at once rather than
  // fixing them one at a time.
  let isValid = true;

  // — Username ————————————————————————————————————————————————
  // .trim() strips leading/trailing whitespace so a user cannot
  // satisfy the "required" check with spaces alone.
  if (usernameInput.value.trim() === "") {
    showError(usernameInput, usernameError, "Username is required.");
    isValid = false;
  } else {
    clearError(usernameInput, usernameError);
  }

  // — Email ————————————————————————————————————————————————————
  // We check for emptiness separately from the pattern so we can
  // give a more specific message ("required" vs "invalid format").
  // A missing value and a malformed value are different problems
  // and deserve different feedback.
  if (emailInput.value.trim() === "") {
    showError(emailInput, emailError, "Email address is required.");
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // — Password ————————————————————————————————————————————————
  // We do NOT trim the password — leading/trailing spaces are
  // legitimate characters in a password and stripping them would
  // silently mismatch what the user typed vs what gets stored.
  // The 8-character minimum is a baseline security heuristic;
  // short passwords are statistically easier to brute-force.
  if (passwordInput.value === "") {
    showError(passwordInput, passwordError, "Password is required.");
    isValid = false;
  } else if (passwordInput.value.length < 8) {
    showError(passwordInput, passwordError, "Password must be at least 8 characters.");
    isValid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  // — Terms checkbox ——————————————————————————————————————————
  // Legal acceptance must be an explicit opt-in; we cannot assume
  // the user agrees by default, so the checkbox must be checked.
  if (!termsInput.checked) {
    termsError.textContent = "You must accept the Terms & Conditions.";
    isValid = false;
  } else {
    termsError.textContent = "";
  }

  // — All fields passed ————————————————————————————————————————
  if (isValid) {
    successMsg.textContent = "🎉 Account created successfully! Please check your email.";
    successMsg.style.display = "block";
    // form.reset() clears every input back to its default state.
    // We call it after displaying the success message so the user
    // sees confirmation before the fields go blank.
    form.reset();
  } else {
    // Hide any previously shown success message if the user
    // re-submits the form while errors are still present.
    successMsg.style.display = "none";
  }
});


// -----------------------------------------------------------
//  Part 3 – Timing Events (Resend Verification Button)
//
//  The resend button is intentionally locked for 10 seconds on
//  page load. This mirrors real-world email flows where sending
//  a second verification immediately would be pointless — the
//  first email may still be in transit. The countdown also gives
//  the user clear feedback instead of leaving them wondering
//  why the button is greyed out.
// -----------------------------------------------------------
const resendBtn    = document.getElementById("resendBtn");
const timerDisplay = document.getElementById("timerDisplay");

let countdown = 10;

// Disable the button before the interval starts so there is no
// window — even a fraction of a second — where it is clickable.
resendBtn.disabled = true;
resendBtn.textContent = `Resend Verification (${countdown}s)`;

const countdownInterval = setInterval(function () {
  // Decrement first so the display jumps from 10 → 9 on the
  // first tick rather than staying at 10 for a full second.
  countdown--;

  if (countdown > 0) {
    // Update both the button label and the descriptive text on
    // every tick so the user has two visual cues of the timer.
    resendBtn.textContent = `Resend Verification (${countdown}s)`;
    // Ternary handles the singular/plural "second" vs "seconds"
    // edge case so the UI copy reads naturally at 1 second left.
    timerDisplay.textContent = `Resend available in ${countdown} second${countdown !== 1 ? "s" : ""}…`;
  } else {
    // clearInterval stops the loop — without this, the callback
    // would keep firing indefinitely, decrementing countdown into
    // negative numbers and corrupting the button text.
    clearInterval(countdownInterval);
    resendBtn.disabled = false;
    resendBtn.textContent = "Resend Verification";
    timerDisplay.textContent = "You can now resend the verification email.";
  }
}, 1000);

resendBtn.addEventListener("click", function () {
  if (!resendBtn.disabled) {
    timerDisplay.textContent = "Verification email sent!";
    // Re-disable after clicking so the user can't spam the button.
    // In a real app this would also trigger an API call to the
    // email service and potentially restart the countdown.
    resendBtn.disabled = true;
    resendBtn.textContent = "Email Sent ✓";
  }
});
