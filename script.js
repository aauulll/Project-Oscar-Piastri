const API_KEY = "AIzaSyBIKuyvm83Zrrb0tzTTOYCK-z6x0tRxsO0";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
async function askOscar() {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  const question = input.value.trim();
  if (!question) return; // User message

  const userMsg = document.createElement("div");
  userMsg.className = "chat-msg user-msg";
  userMsg.innerHTML = `
  <div class="msg-avatar">You</div>
  <div class="msg-bubble">${escapeHtml(question)}</div>
`;
  messages.appendChild(userMsg);
  input.value = ""; // Typing indicator

  const typing = document.createElement("div");
  typing.className = "chat-msg oscar-msg";
  typing.innerHTML = `
  <div class="msg-avatar">OP</div>
  <div class="msg-bubble" style="color:#666">ꦠꦶꦥꦶꦁ꧈ꦠꦶꦥꦶꦁ꧈ꦠꦶꦥꦶꦁ...</div>
`;
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  try {
    // 2. BAGIAN PANGGIL API (Ganti logika setTimeout acakmu dengan ini)
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                // Di sini kuncinya: Instruksi & Pertanyaan jadi satu paket
                text: `Kamu adalah Oscar Piastri, pembalap McLaren. Di luar balapan kamu pria 20-an yang santai, humble, dan humoris (dry wit). Jawablah pertanyaan berikut dalam Bahasa Indonesia kasual, awali dengan satu kata Aksara Jawa yang pas. Maksimal 3 kalimat. Pertanyaan: ${question}`,
              },
            ],
          },
        ],
      }),
    });

    const data = await response.json();

    // Hapus typing setelah dapat balasan
    messages.removeChild(typing);

    if (data.candidates && data.candidates[0].content) {
      const fullReply = data.candidates[0].content.parts[0].text;

      // Tampilkan balasan dari Oscar (Formatnya disesuaikan dengan kodemu)
      const oscarMsg = document.createElement("div");
      oscarMsg.className = "chat-msg oscar-msg";
      oscarMsg.innerHTML = `
        <div class="msg-avatar">OP</div>
        <div class="msg-bubble">${fullReply}</div>
      `;
      messages.appendChild(oscarMsg);
    } else {
      throw new Error("Gagal ambil data");
    }
  } catch (error) {
    // Jika error, hapus typing dan kasih pesan radio rusak
    if (messages.contains(typing)) messages.removeChild(typing);
    const errorMsg = document.createElement("div");
    errorMsg.className = "chat-msg oscar-msg";
    errorMsg.innerHTML = `
      <div class="msg-avatar">OP</div>
      <div class="msg-bubble">ꦩꦲꦥ꧀ Maaf, radio komunikasi lagi bermasalah. Cek koneksi atau API Key.</div>
    `;
    messages.appendChild(errorMsg);
    console.error(error);
  }

  messages.scrollTop = messages.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// =============================================
// CERTIFICATE GENERATOR
// =============================================
function generateCert() {
  const name = document.getElementById("certName").value.trim();
  if (!name) {
    alert("Masukkan nama dulu dong! 🍊");
    return;
  }

  const cert = document.getElementById("certificate");
  const nameDisplay = document.getElementById("certNameDisplay");

  nameDisplay.textContent = name;
  cert.style.display = "block";
  cert.scrollIntoView({ behavior: "smooth", block: "center" });
}

// =============================================
// GALLERY FILTER
// =============================================
function filterGallery(cat) {
  const photos = document.querySelectorAll(".photo");
  const tabs = document.querySelectorAll(".gtab");

  tabs.forEach((t) => t.classList.remove("active"));
  event.target.classList.add("active");

  photos.forEach((photo) => {
    if (cat === "all" || photo.dataset.cat === cat) {
      photo.classList.remove("hidden");
    } else {
      photo.classList.add("hidden");
    }
  });
}

// =============================================
// STAT BARS — Animate on scroll
// =============================================
function animateStats() {
  const fills = document.querySelectorAll(".stat-fill");
  fills.forEach((fill) => {
    const target = fill.dataset.w;
    fill.style.width = target + "%";
  });
}

const statsSection = document.getElementById("stats");
let statsAnimated = false;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateStats();
      }
    });
  },
  { threshold: 0.3 },
);

if (statsSection) observer.observe(statsSection);

// =============================================
// MOBILE MENU
// =============================================
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("open");
});

function closeMobile() {
  document.getElementById("mobileMenu").classList.remove("open");
}

// =============================================
// NAVBAR — scroll effect
// =============================================
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(6,6,6,0.97)";
  } else {
    navbar.style.background = "rgba(6,6,6,0.85)";
  }
});
