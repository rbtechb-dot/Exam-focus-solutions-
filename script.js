// --- Initial Data ---
const initialData = [
    {
        id: 1,
        type: 'WAEC',
        subject: 'General Mathematics (Obj & Theory)',
        content: '1a) Using the formula x = (-b ± √(b² - 4ac)) / 2a... The answer derived is X = 5 or X = -2. \n\n1b) The area of the triangle is calculated as 1/2 * base * height = 45cm².',
        time: '10 mins ago'
    },
    {
        id: 2,
        type: 'JAMB',
        subject: 'Physics Day 2 Questions',
        content: 'Q1: Which of the following is a scalar quantity?\nAnswer: Speed.\n\nQ2: The SI unit of force is?\nAnswer: Newton (N).',
        time: '1 hour ago'
    },
    {
        id: 3,
        type: 'NECO',
        subject: 'English Language (Essay)',
        content: 'Question 3: Write a letter to your friend in another school describing your last inter-house sports competition.\n\n(Summary Points): Introduction, Description of events (relay, high jump), Your houses position, Conclusion.',
        time: '3 hours ago'
    }
];

// --- State Management ---
// Simulating a backend with LocalStorage
let answers = JSON.parse(localStorage.getItem('answers')) || [...initialData];

// User Status: 'guest', 'pending', 'approved'
let userStatus = localStorage.getItem('userStatus') || 'guest';

// Admin Settings
let adminSettings = JSON.parse(localStorage.getItem('adminSettings')) || {
    bankName: 'Opay / Kuda',
    acctNum: '9012345678',
    acctName: 'Exam Admin',
    whatsapp: '2348012345678'
};

let clickCount = 0;

// --- DOM Elements ---
const answersGrid = document.getElementById('answers-grid');
const secretTrigger = document.getElementById('secret-trigger');
const adminPanel = document.getElementById('admin-panel');
const closeAdminBtn = document.getElementById('close-admin');
const postAnswerBtn = document.getElementById('post-answer-btn');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const paymentModal = document.getElementById('payment-modal');
const statusIndicator = document.getElementById('status-indicator');
const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
const heroCta = document.getElementById('hero-cta');

// --- Functions ---

function saveState() {
    localStorage.setItem('answers', JSON.stringify(answers));
    localStorage.setItem('userStatus', userStatus);
    localStorage.setItem('adminSettings', JSON.stringify(adminSettings));
}

function updateWhatsAppLinks() {
    const url = `https://wa.me/${adminSettings.whatsapp}`;
    document.getElementById('floating-whatsapp').href = url;
    document.getElementById('whatsapp-link').href = url;
}

function renderStatus() {
    // Navbar Status
    if (userStatus === 'guest') {
        statusIndicator.innerHTML = '<div class="w-2 h-2 rounded-full bg-gray-400"></div> Guest';
        heroCta.innerHTML = `
            <button onclick="openPaymentModal()" class="bg-red-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-700 transition">
                <i class="fa-solid fa-lock mr-2"></i> Unlock Answers Now
            </button>`;
    } else if (userStatus === 'pending') {
        statusIndicator.innerHTML = '<div class="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></div> Pending';
        heroCta.innerHTML = `
            <div class="bg-yellow-100 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-xl max-w-md">
                <p class="font-bold flex items-center justify-center gap-2"><i class="fa-regular fa-clock"></i> Payment Under Review</p>
                <p class="text-sm mt-1">Please wait for the admin to verify your payment. You can chat with us on WhatsApp to speed it up.</p>
            </div>`;
    } else if (userStatus === 'approved') {
        statusIndicator.innerHTML = '<div class="w-2 h-2 rounded-full bg-green-400"></div> Premium';
        heroCta.innerHTML = `
            <div class="text-green-600 bg-green-50 px-6 py-3 rounded-full font-bold border border-green-200">
                <i class="fa-solid fa-check-circle mr-2"></i> You have full access
            </div>`;
    }
}

function renderAnswers() {
    answersGrid.innerHTML = '';
    answers.forEach(item => {
        // Determine badge color
        let badgeClass = 'bg-gray-100 text-gray-800';
        if(item.type === 'WAEC') badgeClass = 'bg-red-100 text-red-700';
        if(item.type === 'JAMB') badgeClass = 'bg-blue-100 text-blue-700';
        if(item.type === 'NECO') badgeClass = 'bg-green-100 text-green-700';

        // Content Visibility Logic
        let contentHtml = '';
        let footerHtml = '';

        if (userStatus === 'approved') {
            // Full Content
            contentHtml = `
                <div class="text-gray-800 text-sm whitespace-pre-line bg-gray-50 p-3 rounded-lg border border-gray-100 font-mono">
                    ${item.content}
                </div>`;
            footerHtml = `<span class="text-xs font-medium text-green-600 flex items-center"><i class="fa-solid fa-check mr-1"></i> Verified & Visible</span>`;
        } else {
            // Locked Content
            contentHtml = `
                <div class="relative bg-gray-100 p-3 rounded-lg border border-gray-100 h-24 overflow-hidden">
                    <div class="blur-content text-gray-400 text-sm select-none">
                        lorem ipsum dolor sit amet answer is hidden verify payment to see x = -b +/- sqr(2)... hidden content...
                    </div>
                    <div class="absolute inset-0 flex items-center justify-center bg-gray-50/50">
                        <div class="text-red-600 font-bold text-xs uppercase border border-red-200 bg-white px-3 py-1 rounded shadow-sm">
                            <i class="fa-solid fa-lock"></i> Locked
                        </div>
                    </div>
                </div>`;
            
            const btnAction = userStatus === 'pending' ? "alert('Please wait for admin approval.')" : "openPaymentModal()";
            const btnText = userStatus === 'pending' ? "Pending Approval" : "Pay to View";
            
            footerHtml = `
                <button onclick="${btnAction}" class="w-full text-center bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold py-2 rounded transition">
                    ${btnText}
                </button>`;
        }

        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 fade-in flex flex-col';
        card.innerHTML = `
            <div class="p-5 flex-grow">
                <div class="flex justify-between items-start mb-3">
                    <span class="${badgeClass} text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">${item.type}</span>
                    <span class="text-xs text-gray-400 flex items-center gap-1">
                        <i class="fa-regular fa-clock"></i> ${item.time}
                    </span>
                </div>
                <h3 class="text-lg font-bold text-gray-900 mb-2">${item.subject}</h3>
                ${contentHtml}
            </div>
            <div class="bg-gray-50 px-5 py-3 border-t border-gray-100">
                ${footerHtml}
            </div>
        `;
        answersGrid.prepend(card);
    });
}

// --- Admin Functions ---

function renderAdminRequests() {
    const list = document.getElementById('payment-requests-list');
    const count = document.getElementById('pending-count');
    list.innerHTML = '';

    if (userStatus === 'pending') {
        count.innerText = '1';
        count.classList.remove('hidden');
        
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between bg-gray-50 p-3 rounded border border-gray-200';
        row.innerHTML = `
            <div>
                <p class="font-bold text-sm text-gray-800">Current User (You)</p>
                <p class="text-xs text-gray-500">Requesting access...</p>
            </div>
            <button onclick="approveUser()" class="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-2 rounded font-bold shadow">
                Approve
            </button>
        `;
        list.appendChild(row);
    } else {
        count.innerText = '0';
        count.classList.add('hidden');
        list.innerHTML = '<p class="text-gray-400 text-sm italic text-center py-4">No pending requests.</p>';
    }
}

function approveUser() {
    userStatus = 'approved';
    saveState();
    renderStatus();
    renderAnswers();
    renderAdminRequests();
    alert('User approved! Reloading view...');
}

function populateAdminSettings() {
    document.getElementById('set-bank-name').value = adminSettings.bankName;
    document.getElementById('set-acct-num').value = adminSettings.acctNum;
    document.getElementById('set-acct-name').value = adminSettings.acctName;
    document.getElementById('set-whatsapp').value = adminSettings.whatsapp;
}

window.saveAdminSettings = function() {
    adminSettings.bankName = document.getElementById('set-bank-name').value;
    adminSettings.acctNum = document.getElementById('set-acct-num').value;
    adminSettings.acctName = document.getElementById('set-acct-name').value;
    adminSettings.whatsapp = document.getElementById('set-whatsapp').value;
    saveState();
    updateWhatsAppLinks();
    alert('Settings Saved!');
};

window.switchAdminTab = function(tabName) {
    document.getElementById('admin-tab-content').classList.add('hidden');
    document.getElementById('admin-tab-payments').classList.add('hidden');
    document.getElementById('admin-tab-settings').classList.add('hidden');
    
    // Reset Tab Styles
    ['content', 'payments', 'settings'].forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        btn.className = 'flex-1 py-3 text-center font-semibold text-gray-500 hover:bg-gray-50 border-b-2 border-transparent';
    });

    // Activate Tab
    document.getElementById(`admin-tab-${tabName}`).classList.remove('hidden');
    const activeBtn = document.getElementById(`tab-${tabName}`);
    activeBtn.className = 'flex-1 py-3 text-center font-semibold text-red-600 border-b-2 border-red-600 bg-red-50';

    if (tabName === 'payments') renderAdminRequests();
    if (tabName === 'settings') populateAdminSettings();
};

// --- UI Interaction Functions ---

window.openPaymentModal = function() {
    // Load latest settings into modal
    document.getElementById('display-bank-name').textContent = adminSettings.bankName;
    document.getElementById('display-acct-num').textContent = adminSettings.acctNum;
    document.getElementById('display-acct-name').textContent = adminSettings.acctName;
    paymentModal.classList.remove('hidden');
};

window.closePaymentModal = function() {
    paymentModal.classList.add('hidden');
};

// --- Event Listeners ---

// Mobile Menu
mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

// Secret Admin Trigger
secretTrigger.addEventListener('click', () => {
    clickCount++;
    if (clickCount === 10) {
        adminPanel.classList.remove('hidden');
        clickCount = 0;
        populateAdminSettings();
        renderAdminRequests();
    }
});

// Close Admin
closeAdminBtn.addEventListener('click', () => adminPanel.classList.add('hidden'));

// Confirm Payment
confirmPaymentBtn.addEventListener('click', () => {
    userStatus = 'pending';
    saveState();
    closePaymentModal();
    renderStatus();
    renderAnswers();
    alert("Payment marked as sent! Please wait for admin approval.");
});

// Post Answer
postAnswerBtn.addEventListener('click', () => {
    const type = document.getElementById('admin-exam-type').value;
    const subject = document.getElementById('admin-subject').value;
    const content = document.getElementById('admin-content').value;

    if (!subject || !content) { alert('Fill all fields'); return; }

    answers.push({ id: Date.now(), type, subject, content, time: 'Just now' });
    saveState();
    renderAnswers();
    
    document.getElementById('admin-subject').value = '';
    document.getElementById('admin-content').value = '';
    alert('Answer Posted!');
});

// --- Init ---
updateWhatsAppLinks();
renderStatus();
renderAnswers();