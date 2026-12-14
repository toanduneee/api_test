// ==========================================================
// NUOI TOI · BLOG INTERACTIONS
// ==========================================================

const HEART_STORAGE_KEY = "nuoitoi_free_hearts_v1";
const BASE_HEARTS = 128;

const toastEl = document.getElementById("toast");
const tierChips = document.querySelectorAll(".tier-chip");
const memoTextEl = document.getElementById("memoText");
const selectedAmountEl = document.getElementById("selectedAmount");
const copyMemoBtn = document.getElementById("copyMemoBtn");

const freeHeartBtn = document.getElementById("freeHeartBtn");
const heartCountEl = document.getElementById("heartCount");

const qrModal = document.getElementById("qrModal");
const openQrModalBtn = document.getElementById("openQrModalBtn");
const zoomQrBtn = document.getElementById("zoomQrBtn");
const closeQrModalBtn = document.getElementById("closeQrModalBtn");

const filterTabBtns = document.querySelectorAll(".tab-btn");
const journalEntries = document.querySelectorAll(".journal-entry");

let toastTimer = null;

function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove("show");
    }, 2800);
}

// 1. Chọn gói nuôi -> cập nhật nội dung chuyển khoản gợi ý
tierChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        tierChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");

        const memo = chip.dataset.memo || "NUOI TOAN - CHUC DEV KHOE MANH";
        const amount = chip.dataset.amount || "Tùy tâm";

        if (memoTextEl) memoTextEl.textContent = memo;
        if (selectedAmountEl) selectedAmountEl.textContent = amount;
    });
});

// 2. Copy nội dung chuyển khoản
if (copyMemoBtn && memoTextEl) {
    copyMemoBtn.addEventListener("click", () => {
        const text = memoTextEl.textContent.trim();
        if (!navigator.clipboard) {
            showToast("Trình duyệt không hỗ trợ copy tự động.");
            return;
        }
        navigator.clipboard.writeText(text)
            .then(() => {
                copyMemoBtn.textContent = "Đã copy!";
                showToast(`Đã copy nội dung CK: "${text}"`);
                setTimeout(() => {
                    copyMemoBtn.textContent = "Copy";
                }, 2000);
            })
            .catch(() => {
                showToast("Không thể copy tự động, bạn bôi đen copy giúp mình nhé!");
            });
    });
}

// 3. Nút ủng hộ 0đ (thả tim động viên)
function loadHeartCount() {
    try {
        const saved = parseInt(localStorage.getItem(HEART_STORAGE_KEY), 10);
        return Number.isFinite(saved) && saved >= BASE_HEARTS ? saved : BASE_HEARTS;
    } catch {
        return BASE_HEARTS;
    }
}

let currentHearts = loadHeartCount();
if (heartCountEl) heartCountEl.textContent = currentHearts;

const cheerMessages = [
    "Cảm ơn tấm lòng 0đ nhưng đầy năng lượng của bạn!",
    "Đã nhận được 1 tim động viên, dev tăng thêm +10% tốc độ fix bug!",
    "Đói bụng nhưng ấm lòng! Cảm ơn bạn nhiều nha!",
    "Chuyển khoản 0đ thành công — biên lai: 1 lời chúc ngày mới vui vẻ!"
];

if (freeHeartBtn) {
    freeHeartBtn.addEventListener("click", () => {
        currentHearts += 1;
        if (heartCountEl) heartCountEl.textContent = currentHearts;
        try {
            localStorage.setItem(HEART_STORAGE_KEY, String(currentHearts));
        } catch {
            // Ignore storage errors
        }
        const msg = cheerMessages[currentHearts % cheerMessages.length];
        showToast(msg);
    });
}

// 4. Lọc bài viết trong Nhật ký & Sao kê
filterTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterTabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter || "all";
        journalEntries.forEach((entry) => {
            const match = filter === "all" || entry.dataset.category === filter;
            entry.classList.toggle("hidden", !match);
        });
    });
});

// 5. Modal phóng to mã QR
function openQrModal() {
    if (qrModal) qrModal.classList.add("open");
}

function closeQrModal() {
    if (qrModal) qrModal.classList.remove("open");
}

if (openQrModalBtn) openQrModalBtn.addEventListener("click", openQrModal);
if (zoomQrBtn) zoomQrBtn.addEventListener("click", openQrModal);
if (closeQrModalBtn) closeQrModalBtn.addEventListener("click", closeQrModal);

if (qrModal) {
    qrModal.addEventListener("click", (e) => {
        if (e.target === qrModal) closeQrModal();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && qrModal && qrModal.classList.contains("open")) {
        closeQrModal();
    }
});
