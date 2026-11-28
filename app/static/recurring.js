// Recurring expenses: the "Last payment" field's ✕ Remove button (date pickers have no clear way
// to empty them). Emptying it means "no last payment"; the note says what saving will fill in.
(function () {
  document.querySelectorAll("[data-clear-date]").forEach(function (btn) {
    var input = document.getElementById(btn.getAttribute("data-clear-date"));
    var note = document.getElementById("end-date-fill");
    if (!input) return;
    function sync() {
      btn.hidden = !input.value;
      if (note) note.hidden = !!input.value;
    }
    btn.addEventListener("click", function () {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      sync();
      input.focus();
    });
    input.addEventListener("input", sync);
    input.addEventListener("change", sync);
  });
})();
