// Footer year
const year = document.getElementById("y");
if (year) year.textContent = new Date().getFullYear();
// Mobile menu: 
const burger = document.querySelector(".burger");
const menu = document.getElementById("m");
if (burger && menu) {
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () =>
    setOpen(!menu.classList.contains("open"))
  );
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}
// Contact form
const FORM_ENDPOINT = "";
const form = document.getElementById("cform");
if (form) {
  const note = document.createElement("p");
  note.className = "form-status";
  note.setAttribute("role", "status");
  note.hidden = true;
  const trap = document.createElement("input");
  trap.type = "text";
  trap.name = "_gotcha";
  trap.tabIndex = -1;
  trap.autocomplete = "off";
  trap.hidden = true;
  form.append(trap, note);
  const show = (text, ok) => {
    note.textContent = text;
    note.className = "form-status " + (ok ? "ok" : "err");
    note.hidden = false;
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (!FORM_ENDPOINT) {
      const subject = "Project enquiry: " + data.get("service");
      const body =
        data.get("msg") + "\n\n" + data.get("name") + "\n" + data.get("email");
      location.href =
        "mailto:fatimatujjuhraa332@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      return;
    }
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed: " + res.status);
      form.reset();
      show("Thanks, your message is on its way. I’ll reply within 24 hours.", true);
    } catch {
      show(
        "Something went wrong. Please email fatimatujjuhraa332@gmail.com directly.",
        false
      );
    } finally {
      button.disabled = false;
    }
  });
}
