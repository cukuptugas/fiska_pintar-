document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ Script Fisika Pintar by Fitri berhasil dimuat");

    // ==================== API KEY GROQ ====================
    const GROQ_API_KEY = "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";
    // ======================================================

    // ==================== AMBIL ELEMENT ====================
    const chatArea = document.getElementById('chatArea');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const clearBtn = document.getElementById('clearChat');
    const startQuizBtn = document.getElementById('startQuiz');

    // Sections
    const chatBoxSection    = document.querySelector('.chatbox');
    const profilSection     = document.getElementById('profilSection');
    const localVideoSection = document.getElementById('videoSection');
    const tujuanSection     = document.getElementById('tujuanSection');
    const modulSection      = document.getElementById('modulSection');
    const lkpdSection       = document.getElementById('lkpdSection');
    const linkSection       = document.getElementById('linkSection');

    // Menu Sidebar
    const menuTujuan = document.getElementById('menuTujuan');
    const menuModul  = document.getElementById('menuModul');
    const menuLKPD   = document.getElementById('menuLKPD');
    const menuVideo  = document.getElementById('menuVideo');
    const menuLink   = document.getElementById('menuLink');
    const menuProfil = document.getElementById('menuProfil');

    const menuNewton1 = document.querySelector('li[data-topic="newton1"]');
    const menuNewton2 = document.querySelector('li[data-topic="newton2"]');
    const menuNewton3 = document.querySelector('li[data-topic="newton3"]');

    let selectedTopic = "newton1";

    // ==================== FUNGSI HELPER ====================
    function hideAllSections() {
        if (chatBoxSection)    chatBoxSection.style.display = "none";
        if (profilSection)     profilSection.style.display = "none";
        if (localVideoSection) localVideoSection.style.display = "none";
        if (tujuanSection)     tujuanSection.style.display = "none";
        if (modulSection)      modulSection.style.display = "none";
        if (lkpdSection)       lkpdSection.style.display = "none";
        if (linkSection)       linkSection.style.display = "none";
    }

    function showChat() {
        hideAllSections();
        if (chatBoxSection) chatBoxSection.style.display = "block";
    }

    function addMessage(sender, text) {
        if (!chatArea) return;
        const div = document.createElement("div");
        div.className = `chat-bubble ${sender}`;
        div.innerHTML = text.replace(/\n/g, '<br>');
        chatArea.appendChild(div);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    // ==================== BOT REPLY PAKAI GROQ API ====================
    async function botReply(text) {
        const q = text.toLowerCase();

        // Deteksi topik
        if (q.includes("newton 1") || q.includes("inersia")) selectedTopic = "newton1";
        else if (q.includes("newton 2") || q.includes("gaya")) selectedTopic = "newton2";
        else if (q.includes("newton 3") || q.includes("aksi") || q.includes("reaksi")) selectedTopic = "newton3";

        // Tampilkan loading
        const loadingDiv = document.createElement("div");
        loadingDiv.className = "chat-bubble bot";
        loadingDiv.innerHTML = "⏳ Sedang berpikir...";
        chatArea.appendChild(loadingDiv);
        chatArea.scrollTop = chatArea.scrollHeight;

        try {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    max_tokens: 1000,
                    messages: [
                        {
                            role: "system",
                            content: `Kamu adalah asisten pembelajaran Fisika bernama Fitri Bot, 
dibuat untuk membantu siswa SMA belajar Hukum Newton I, II, dan III.
Jawab dengan bahasa Indonesia yang ramah, jelas, dan mudah dipahami oleh siswa.
Gunakan emoji agar lebih menarik dan menyenangkan.
Jawab secara singkat tapi lengkap dan mudah dimengerti.
Jika ada pertanyaan di luar topik fisika, tetap jawab dengan sopan dan helpful.`
                        },
                        {
                            role: "user",
                            content: text
                        }
                    ]
                })
            });

            const data = await response.json();

            // Hapus loading
            loadingDiv.remove();

            if (data.choices && data.choices[0]) {
                addMessage("bot", data.choices[0].message.content);
            } else {
                addMessage("bot", "❌ Maaf, tidak ada jawaban dari server. Coba lagi ya!");
                console.error("Response error:", data);
            }

        } catch (error) {
            loadingDiv.remove();
            addMessage("bot", "❌ Maaf, terjadi kesalahan koneksi. Pastikan API Key sudah benar dan coba lagi!");
            console.error("Error:", error);
        }
    }

    // ==================== KIRIM PESAN ====================
    function sendMessage() {
        if (!userInput) return;
        const text = userInput.value.trim();
        if (!text) return;
        addMessage("user", text);
        userInput.value = "";
        botReply(text);
    }

    // ==================== EVENT LISTENERS ====================
    if (sendBtn) sendBtn.addEventListener("click", sendMessage);
    if (userInput) userInput.addEventListener("keydown", e => {
        if (e.key === "Enter") sendMessage();
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            if (chatArea) chatArea.innerHTML = "";
            addMessage("bot", "Riwayat chat telah dibersihkan 🗑️");
        });
    }

    // ==================== TOMBOL MULAI KUIS ====================
    if (startQuizBtn) {
        startQuizBtn.addEventListener("click", () => {
            const quizLink = "https://dev.quizizz.com/join?gc=01527635&source=liveDashboard";
            addMessage("bot", "⚡ Membuka Kuis Hukum Newton...<br>Semoga berhasil!");
            window.open(quizLink, "_blank");
        });
    }

    // ==================== MENU NEWTON ====================
    if (menuNewton1) menuNewton1.addEventListener("click", () => { selectedTopic = "newton1"; showChat(); botReply("jelaskan hukum newton 1"); });
    if (menuNewton2) menuNewton2.addEventListener("click", () => { selectedTopic = "newton2"; showChat(); botReply("jelaskan hukum newton 2"); });
    if (menuNewton3) menuNewton3.addEventListener("click", () => { selectedTopic = "newton3"; showChat(); botReply("jelaskan hukum newton 3"); });

    // ==================== MENU SIDEBAR ====================
    if (menuTujuan) menuTujuan.addEventListener("click", () => {
        hideAllSections();
        if (tujuanSection) tujuanSection.style.display = "block";
    });

    if (menuModul) menuModul.addEventListener("click", () => {
        hideAllSections();
        if (modulSection) modulSection.style.display = "block";
    });

    if (menuLKPD) menuLKPD.addEventListener("click", () => {
        hideAllSections();
        if (lkpdSection) lkpdSection.style.display = "block";
    });

    if (menuLink) menuLink.addEventListener("click", () => {
        hideAllSections();
        if (linkSection) linkSection.style.display = "block";
    });

    if (menuVideo) menuVideo.addEventListener("click", () => {
        hideAllSections();
        if (localVideoSection) localVideoSection.style.display = "block";
    });

    if (menuProfil) menuProfil.addEventListener("click", () => {
        hideAllSections();
        if (profilSection) profilSection.style.display = "block";
    });

    // ==================== TOMBOL KEMBALI ====================
    document.getElementById("tutupModul")?.addEventListener("click", showChat);
    document.getElementById("tutupLKPD")?.addEventListener("click", showChat);
    document.getElementById("tutupLink")?.addEventListener("click", showChat);

    // ==================== WELCOME MESSAGE ====================
    addMessage("bot", "👋 Selamat datang di <b>Fisika Pintar by Fitri</b>!<br>Tanyakan apa saja tentang Hukum Newton, saya siap membantu! 😊<br>Atau klik <b>Mulai Kuis ⚡</b> untuk menguji pemahamanmu.");
});