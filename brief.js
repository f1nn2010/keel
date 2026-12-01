(function () {
  var INBOX = "ffff64646464@gmail.com";
  var form = document.getElementById("brief-form");
  var result = document.getElementById("result");
  var resultLead = document.getElementById("result-lead");
  var resultBody = document.getElementById("result-body");
  var sendLink = document.getElementById("send-link");
  var copyBtn = document.getElementById("copy-btn");
  var editBtn = document.getElementById("edit-btn");
  var copyStatus = document.getElementById("copy-status");
  var workflow = document.getElementById("workflow");
  var count = document.getElementById("count");

  function showError(id, message) {
    var el = document.getElementById(id);
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = message;
  }

  function selectedRate() {
    var picked = form.querySelector('input[name="rate"]:checked');
    return picked ? picked.value : "";
  }

  function compose() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var org = document.getElementById("org").value.trim();
    var rate = selectedRate();
    var job = workflow.value.trim();
    var lines = [
      "Keel brief",
      "",
      "Name: " + name,
      "Email: " + email,
      "Organisation: " + (org || "—"),
      "Rate: " + rate,
      "",
      "Workflow:",
      job,
      "",
      "Sent from the Keel site. Reply within two business days if the job fits a rate."
    ];
    return {
      name: name,
      email: email,
      rate: rate,
      text: lines.join("\n")
    };
  }

  function validate() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var job = workflow.value.trim();
    var ok = document.getElementById("ok").checked;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var valid = true;

    showError("err-name", name.length >= 2 ? "" : "Add your name.");
    showError("err-email", emailOk ? "" : "Add a real email so Keel can reply.");
    showError("err-rate", selectedRate() ? "" : "Choose a rate, or “not sure”.");
    showError("err-workflow", job.length >= 40 ? "" : "Describe the workflow in at least a sentence or two.");
    showError("err-ok", ok ? "" : "Confirm you know a reply is not a yes.");

    if (name.length < 2 || !emailOk || !selectedRate() || job.length < 40 || !ok) valid = false;
    return valid;
  }

  function mailto(brief) {
    var subject = "Keel brief: " + brief.name + " (" + brief.rate + ")";
    return "mailto:" + INBOX + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(brief.text);
  }

  workflow.addEventListener("input", function () {
    count.textContent = String(workflow.value.length);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validate()) return;
    var brief = compose();
    resultBody.textContent = brief.text;
    sendLink.href = mailto(brief);
    resultLead.textContent = "Nothing has been sent yet. Open it in your email app, or copy it and send it yourself. Keel reads briefs at " + INBOX + ".";
    form.hidden = true;
    result.hidden = false;
    copyStatus.textContent = "";
    result.scrollIntoView({ block: "start" });
  });

  copyBtn.addEventListener("click", function () {
    var text = resultBody.textContent;
    function done() {
      copyStatus.textContent = "Copied.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        copyStatus.textContent = "Select the brief above and copy it manually.";
      });
    } else {
      copyStatus.textContent = "Select the brief above and copy it manually.";
    }
  });

  editBtn.addEventListener("click", function () {
    result.hidden = true;
    form.hidden = false;
    document.getElementById("name").focus();
  });
})();
