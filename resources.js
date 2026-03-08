// ========================================
// GDG LMU Cyber Track — Slideshow & Resources
// ========================================

// ---------- Slide Navigation ----------
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const arrowLeft = document.getElementById("arrowLeft");
const arrowRight = document.getElementById("arrowRight");
const slideCounter = document.getElementById("slideCounter");
const dotsContainer = document.getElementById("slideDots");
let isTransitioning = false;

// Build dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("button");
  dot.className = "slide-dot" + (i === 0 ? " active" : "");
  dot.setAttribute("data-slide", i);
  dot.setAttribute("aria-label", "Go to slide " + (i + 1));
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function goToSlide(index) {
  if (index === currentSlide || isTransitioning || index < 0 || index >= totalSlides) return;
  isTransitioning = true;

  const direction = index > currentSlide ? 1 : -1;
  const outgoing = slides[currentSlide];
  const incoming = slides[index];

  // Set the starting transform for the incoming slide
  incoming.style.transform = direction > 0 ? "translateX(60px)" : "translateX(-60px)";
  incoming.classList.remove("exit-left");
  incoming.style.visibility = "visible";
  incoming.style.opacity = "0";

  // Force reflow
  incoming.offsetHeight;

  // Animate outgoing out
  outgoing.style.transform = direction > 0 ? "translateX(-60px)" : "translateX(60px)";
  outgoing.style.opacity = "0";
  outgoing.classList.remove("active");

  // Animate incoming in
  incoming.style.transform = "translateX(0)";
  incoming.style.opacity = "1";
  incoming.classList.add("active");

  // Reset scroll position on the incoming slide
  const scrollEl = incoming.querySelector(".slide-scroll");
  if (scrollEl) scrollEl.scrollTop = 0;

  // Cleanup after transition
  setTimeout(() => {
    outgoing.style.visibility = "hidden";
    isTransitioning = false;
  }, 460);

  currentSlide = index;
  updateUI();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function updateUI() {
  // Arrows
  arrowLeft.disabled = currentSlide === 0;
  arrowRight.disabled = currentSlide === totalSlides - 1;

  // Counter
  slideCounter.textContent = (currentSlide + 1) + " / " + totalSlides;

  // Dots
  dotsContainer.querySelectorAll(".slide-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  // Nav links
  document.querySelectorAll(".nav-links a[data-slide]").forEach(a => {
    a.classList.toggle("active", parseInt(a.dataset.slide) === currentSlide);
  });
}

// Arrow clicks
arrowLeft.addEventListener("click", prevSlide);
arrowRight.addEventListener("click", nextSlide);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); nextSlide(); }
  if (e.key === "ArrowLeft" || e.key === "ArrowUp")   { e.preventDefault(); prevSlide(); }
});

// Nav link clicks
document.querySelectorAll(".nav-links a[data-slide]").forEach(a => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    goToSlide(parseInt(a.dataset.slide));
    // Close mobile menu
    document.getElementById("hamburger").classList.remove("open");
    document.getElementById("navLinks").classList.remove("open");
  });
});

// Initial state
updateUI();

// ---------- Card Builder ----------
function buildCard(name, url, categories) {
  let html = `<div class="card">
    <h3>${name}</h3>
    <a class="visit" href="${url}" target="_blank" rel="noopener noreferrer">Visit Platform →</a>`;

  for (const cat of Object.keys(categories)) {
    html += `<div class="category">
      <div class="category-title">
        <span>${cat}</span>
        <span class="chevron">▶</span>
      </div>
      <ul class="category-content">
        ${categories[cat].map(item => `<li>${item}</li>`).join("")}
      </ul>
    </div>`;
  }

  html += `</div>`;
  return html;
}

// ---------- Foundations ----------
document.getElementById("foundationsGrid").innerHTML = [
  buildCard("TryHackMe", "https://tryhackme.com", {
    "Beginner / Fundamentals": ["Welcome", "OpenVPN", "Intro to Researching", "Learn Linux", "Linux Fundamentals Part 1", "Windows Fundamentals 1", "Network Fundamentals"]
  }),
  buildCard("Cybrary", "https://www.cybrary.it", {
    "Foundations": ["Entry-Level Cybersecurity Training", "IT & Cybersecurity Foundations"]
  }),
  buildCard("TCM Security", "https://academy.tcm-sec.com", {
    "Free Courses": ["Practical Security Fundamentals", "Practical Help Desk", "Linux 100: Fundamentals", "Programming 100: Fundamentals", "Soft Skills for the Job Market", "AI 100: Fundamentals"]
  }),
  buildCard("Security Blue Team", "https://securityblue.team", {
    "Free Courses": ["Introduction to PowerShell", "Introduction to Bash", "Introduction to Python", "Introduction to Virtual Machines", "Cybersecurity Interview Preparation", "Mental Health in Cybersecurity", "Introduction to Vulnerability Management", "Introduction to Threat Hunting", "Introduction to Dark Web Operations", "Introduction to Digital Forensics", "Introduction to OSINT"]
  })
].join("");

// ---------- Red Team ----------
document.getElementById("redteamGrid").innerHTML = [
  buildCard("TryHackMe", "https://tryhackme.com", {
    "OSINT / Recon": ["Google Dorking", "OHsint", "Shodan.io", "Passive Reconnaissance", "Active Reconnaissance", "WebOSINT", "Searchlight IMINT", "Geolocating Images"],
    "Web & Security Basics": ["OWASP Top 10", "Burp Suite Basics", "HTTP in Detail", "Nmap", "Hydra", "Metasploit Introduction"],
    "Other Popular Rooms": ["tmux", "tomghost", "DLL Hijacking", "Printer Hacking 101", "Intro to IoT Pentesting"]
  }),
  buildCard("TCM Security", "https://academy.tcm-sec.com", {
    "Free Learning Series": ["Practical Ethical Hacking (intro series)", "OSINT Fundamentals", "Linux for Hackers"]
  }),
  buildCard("Root Me", "https://www.root-me.org", {
    "Web Security": ["SQL Injection", "XSS", "File Upload Vulnerabilities", "Command Injection"],
    "Cryptography": ["Basic Crypto", "Hash Cracking", "RSA Challenges"],
    "Reverse Engineering": ["Crackme Challenges", "Assembly Basics"],
    "Network": ["Packet Analysis", "Network Forensics"],
    "Steganography": ["Hidden Data in Images", "Metadata Extraction"]
  })
].join("");

// ---------- Blue Team ----------
document.getElementById("blueteamGrid").innerHTML = [
  buildCard("Cybrary", "https://www.cybrary.it", {
    "Blue Team": ["SOC Analyst (intro modules)", "Defensive Security and Cyber Risk"],
    "Tools": ["Kali Linux Fundamentals"],
    "Certification Prep": ["CompTIA Security+ Certification Prep (intro modules)", "CISSP Certification Prep (intro modules)"]
  }),
  buildCard("Security Blue Team", "https://securityblue.team", {
    "Demo Courses": ["Blue Team Level 1 (demo)", "Blue Team Level 2 (demo)", "Certified Security Operations Manager (demo)"]
  }),
  buildCard("LetsDefend", "https://letsdefend.io", {
    "Free Training": ["SOC Analyst Learning Path", "Alert Investigation Labs", "Malware Analysis Basics", "SIEM Alert Analysis", "Phishing Investigation", "Threat Intelligence Basics", "Log Analysis", "Incident Response Basics"]
  })
].join("");

// ---------- YouTube Channels ----------
const ytChannels = [
  ["NetworkChuck", "General cybersecurity & networking tutorials"],
  ["Hak5", "General cybersecurity coverage"],
  ["The XSS Rat", "Everything bounty hunting"],
  ["ITProTV", "General cybersecurity coverage"],
  ["Infosec Institute", "Cybersecurity awareness"],
  ["Cyrill Gössi", "Extensive cryptography videos"],
  ["DC CyberSec", "Generic cybersecurity coverage"],
  ["Black Hat", "Technical cybersecurity conferences"],
  ["Outpost Gray", "Cybersecurity career development"],
  ["Bugcrowd", "Bug bounty methodology & interviews"],
  ["Cyberspatial", "Cybersecurity education & training"],
  ["OWASP Foundation", "Web-application security content"],
  ["InfoSec Live", "Tutorials to interviews"],
  ["InsiderPHD", "Getting started with bug bounty hunting"],
  ["Cyber CDH", "Cybersecurity tools, tactics & techniques"],
  ["SANS Offensive Operations", "Technical cybersecurity videos"],
  ["Z-winK University", "Bug bounty education & demonstrations"],
  ["John Hammond", "Malware analysis, scripting & career advice"],
  ["IppSec", "HackTheBox walkthroughs & CTF strategies"],
  ["HackerSploit", "Penetration testing & hacking tutorials"],
  ["LiveOverflow", "Deep hacking explanations & CTF content"],
  ["Professor Messer", "Certification prep (Security+, Network+, etc.)"],
  ["Nahamsec", "Bug bounty tutorials"],
  ["David Bombal", "Networking, cybersecurity & tools"],
  ["Black Hills InfoSec", "Professional security research & talks"],
  ["Simply Cyber", "Cybersecurity career guidance"],
  ["Computerphile", "Fundamental computer science concepts"],
  ["13Cubed", "Digital forensics & incident response"]
];

document.getElementById("youtubeGrid").innerHTML = ytChannels.map(([name, desc]) =>
  `<div class="yt-card"><strong>${name}</strong><span>${desc}</span></div>`
).join("");

// ---------- Additional Resources ----------
document.getElementById("resourcesGrid").innerHTML = `
<div class="resource-card">
  <h3>Cybersec Beginner to Advanced Guide</h3>
  <ul>
    <li><a class="resource-link" href="https://drive.google.com/drive/folders/14w_eRZ6y2-36vVQ3VZrjDy7g0_uruLO6" target="_blank" rel="noopener noreferrer">📁 Google Drive — Link 1</a></li>
    <li><a class="resource-link" href="https://drive.google.com/drive/folders/14w_eRZ6y2-36vVQ3VZrjDy7g0_uruLO6" target="_blank" rel="noopener noreferrer">📁 Google Drive — Link 2</a></li>
    <li><a class="resource-link" href="https://drive.google.com/drive/u/0/folders/1ecjqC6uBOv-Dx0s1laGsSjkmV9vbPB4l" target="_blank" rel="noopener noreferrer">📁 Google Drive — Link 3</a></li>
  </ul>
</div>

<div class="resource-card">
  <h3>Cybersecurity Red Teaming</h3>
  <ul>
    <li><a class="resource-link" href="https://drive.google.com/drive/u/0/folders/1DqvFPxC3ROZgRndVYsfpX7C7Nqx1CnmL" target="_blank" rel="noopener noreferrer">📁 Google Drive</a></li>
    <li><a class="resource-link" href="https://mega.nz/folder/Ro9zna5I#BwWk-iQnI8JjGTIahNQUpQ" target="_blank" rel="noopener noreferrer">📁 Mega Collection</a></li>
    <li><a class="resource-link" href="https://x.com/Mawg0ud/status/1581576969283506177" target="_blank" rel="noopener noreferrer">🔗 Curated Thread</a></li>
  </ul>
</div>

<div class="resource-card">
  <h3>Simulated Practice Platforms</h3>
  <ul>
    <li><a class="resource-link" href="https://blueteamlabs.online/" target="_blank" rel="noopener noreferrer">🔬 BlueTeamLabsOnline</a></li>
    <li><a class="resource-link" href="https://overthewire.org/wargames/" target="_blank" rel="noopener noreferrer">🎮 OverTheWire</a></li>
    <li><a class="resource-link" href="https://cyberdefenders.org/" target="_blank" rel="noopener noreferrer">🛡️ CyberDefenders</a></li>
    <li><a class="resource-link" href="https://app.hackthebox.com/sherlocks" target="_blank" rel="noopener noreferrer">📦 HackTheBox</a></li>
  </ul>
</div>
`;

// ---------- Path Toggle ----------
function showPath(team) {
  const redSection = document.getElementById("redteamSection");
  const blueSection = document.getElementById("blueteamSection");
  const btnRed = document.getElementById("btnRedTeam");
  const btnBlue = document.getElementById("btnBlueTeam");

  if (team === "red") {
    redSection.style.display = "block";
    blueSection.style.display = "none";
    btnRed.classList.add("active");
    btnBlue.classList.remove("active");
  } else {
    redSection.style.display = "none";
    blueSection.style.display = "block";
    btnBlue.classList.add("active");
    btnRed.classList.remove("active");
  }
}

// ---------- Category Collapse / Expand ----------
document.addEventListener("click", function (e) {
  const title = e.target.closest(".category-title");
  if (!title) return;
  title.classList.toggle("open");
  const content = title.nextElementSibling;
  content.classList.toggle("open");
});

// ---------- Mobile Menu ----------
document.getElementById("hamburger").addEventListener("click", function () {
  this.classList.toggle("open");
  document.getElementById("navLinks").classList.toggle("open");
});