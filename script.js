// Put the owner's Gmail here to switch on email messages
const OWNER_EMAIL = "";
const OWNER_WHATSAPP = "917365049611";
const d = document.getElementById("d");
document.querySelectorAll(".pic").forEach(b => b.onclick = () => {
  d.querySelector("img").src = b.querySelector("img").src;
  d.querySelector("img").alt = b.dataset.t;
  d.querySelector("h2").textContent = b.dataset.t;
  d.querySelector("p").textContent = b.dataset.p;
  d.showModal();
});
const f = document.getElementById("f");
if (f) f.onsubmit = async e => {
  e.preventDefault();
  const x = Object.fromEntries(new FormData(f)), s = document.getElementById("s");
  if (e.submitter.value === "wa") {
    const text = `Name: ${x.name}\nPhone: ${x.phone}\nWork: ${x.message}`;
    window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
    s.textContent = "WhatsApp is opening. Press send there to deliver your message.";
    return;
  }
  if (!OWNER_EMAIL) { s.textContent = "Email is not set up yet. Please use WhatsApp."; return; }
  s.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + OWNER_EMAIL, {
      method: "POST",
      headers: {"Content-Type": "application/json", Accept: "application/json"},
      body: JSON.stringify(x)
    });
    const j = await r.json();
    if (!r.ok || String(j.success) !== "true") throw 0;
    f.reset();
    s.textContent = "Thank you! Your message has been sent.";
  } catch { s.textContent = "Could not send. Please use WhatsApp or call us."; }
};