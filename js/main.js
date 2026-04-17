(function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

(function () {
  var form = document.getElementById("member-signup-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var name = (form.querySelector("#signup-name") || {}).value || "";
    var email = (form.querySelector("#signup-email") || {}).value || "";
    var nea = (form.querySelector("#signup-nea") || {}).value || "";
    var role = (form.querySelector("#signup-role") || {}).value || "";
    var state = (form.querySelector("#signup-state") || {}).value || "";
    var affiliate = (form.querySelector("#signup-affiliate") || {}).value || "";
    var notes = (form.querySelector("#signup-notes") || {}).value || "";

    var lines = [
      "NEA LGBTQ+ Caucus — member signup",
      "",
      "Full name: " + name.trim(),
      "Email: " + email.trim(),
      "NEA membership: " + nea,
    ];
    if (role) lines.push("Role: " + role);
    if (state.trim()) lines.push("State: " + state.trim().toUpperCase());
    if (affiliate.trim()) lines.push("Local / affiliate: " + affiliate.trim());
    if (notes.trim()) {
      lines.push("");
      lines.push("Notes:");
      lines.push(notes.trim());
    }

    var subject = "Member signup — NEA LGBTQ+ Caucus";
    var body = lines.join("\n");
    var href =
      "mailto:iealgbtqcaucus@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = href;
  });
})();
