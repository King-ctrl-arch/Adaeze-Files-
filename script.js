document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Background Animation (Floating Hearts) ---
    function createFloatingElement() {
        const symbols = ['❤️', '💕', '🌸', '✨', '💖'];
        const el = document.createElement('div');
        el.classList.add('floating-item');
        el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 5 + 5) + 's';
        el.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 10000);
    }
    setInterval(createFloatingElement, 800);

    // --- 2. HERO TYPEWRITER EFFECT ---
    const codeText = "while(heart.beating) {\n  love(Adaeze);\n}";
    const typeWriterElement = document.getElementById('typewriter');
    let i = 0;

    function typeCode() {
        if (i < codeText.length) {
            typeWriterElement.innerText += codeText.charAt(i);
            i++;
            setTimeout(typeCode, 100); 
        }
    }
    // Start typing after a short delay
    setTimeout(typeCode, 1000);

    // --- 3. Navigation Flow ---
    const enterBtn = document.getElementById('enter-btn');
    const sections = document.querySelectorAll('section');

    enterBtn.addEventListener('click', () => {
        const funFacts = document.getElementById('fun-facts');
        funFacts.classList.remove('hidden');
        funFacts.classList.add('visible');
        funFacts.scrollIntoView({ behavior: 'smooth' });
        
        sections.forEach(sec => {
            if(sec.id !== 'hero') sec.classList.remove('hidden');
        });
    });

    // --- 4. Modals Logic (Media) ---
    const heightCard = document.getElementById('height-card');
    const heightModal = document.getElementById('height-modal');
    const closeBtns = document.querySelectorAll('.close-modal');
    
    // Media Modal Elements
    const polaroids = document.querySelectorAll('.polaroid');
    const mediaModal = document.getElementById('media-modal');
    const modalImg = document.getElementById('modal-img');
    const modalVideo = document.getElementById('modal-video');
    const videoSource = document.getElementById('video-source');
    const modalCaption = document.getElementById('modal-caption');

    heightCard.addEventListener('click', () => {
        heightModal.style.display = 'flex';
    });

    polaroids.forEach(card => {
        card.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            const src = this.getAttribute('data-src');
            const caption = this.getAttribute('data-caption');
            
            modalCaption.innerText = caption;

            if (type === 'video') {
                // Show Video, Hide Image
                modalImg.classList.add('hide');
                modalVideo.classList.remove('hide');
                videoSource.src = src;
                modalVideo.load(); // Reload video with new source
                modalVideo.play(); // Auto play on open
            } else {
                // Show Image, Hide Video
                modalVideo.classList.add('hide');
                modalVideo.pause(); // Stop video if it was playing
                modalImg.classList.remove('hide');
                modalImg.src = src;
            }

            mediaModal.style.display = 'flex';
        });
    });

    // Close Modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            modal.style.display = 'none';
            // Stop video when closing modal
            if(modal.id === 'media-modal') {
                modalVideo.pause();
            }
        });
    });

    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
            // Stop video if clicking outside
            if(event.target.id === 'media-modal') {
                modalVideo.pause();
            }
        }
    }

    // --- 5. Quiz Logic ---
    const questions = [
        { q: "What is Jaden's favorite food?", options: ["Pizza", "Burgers", "You (Correct Answer)", "Tacos"], answer: 2 },
        { q: "Where did we first meet?", options: ["School", "Online", "Party", "Coffee Shop"], answer: 0 }, 
        { q: "What is my favorite thing about you?", options: ["Your height", "Your smile", "Your cooking", "Everything"], answer: 3 },
        { q: "What is our song?", options: ["Perfect", "All of Me", "Lover", "Thinking Out Loud"], answer: 2 }, 
        { q: "How much do I love you?", options: ["A lot", "To the moon", "Infinitely", "More than FIFA"], answer: 3 }
    ];

    let currentQ = 0;
    let score = 0;

    const quizBox = document.getElementById('quiz-question-box');
    const qText = document.getElementById('question-text');
    const optContainer = document.getElementById('options-container');
    const resultBox = document.getElementById('quiz-result');

    function loadQuiz() {
        const currentData = questions[currentQ];
        qText.innerText = currentData.q;
        optContainer.innerHTML = '';

        currentData.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerText = opt;
            btn.onclick = () => checkAnswer(index);
            optContainer.appendChild(btn);
        });
    }

    function checkAnswer(selectedIndex) {
        if(selectedIndex === questions[currentQ].answer) {
            score++;
            for(let i=0; i<10; i++) createFloatingElement(); 
        }
        currentQ++;
        if(currentQ < questions.length) {
            loadQuiz();
        } else {
            showResult();
        }
    }

    function showResult() {
        quizBox.classList.add('hide');
        resultBox.classList.remove('hide');
        const title = document.getElementById('result-title');
        const msg = document.getElementById('result-message');

        if(score === questions.length) {
            title.innerText = "Perfect Score! 💖";
            msg.innerText = "You know me better than I know myself.";
        } else if (score > 2) {
            title.innerText = "Not Bad! 💕";
            msg.innerText = "You definitely pay attention.";
        } else {
            title.innerText = "Oh no! 🙈";
            msg.innerText = "We might need another date to study.";
        }
    }
    loadQuiz();

    // --- 6. Finale Love Counter ---
    const loveBtn = document.getElementById('love-btn');
    const counterDisplay = document.getElementById('counter-display');
    const finalMsg = document.getElementById('final-message');

    loveBtn.addEventListener('click', () => {
        loveBtn.classList.add('hide');
        counterDisplay.classList.remove('hide');
        
        let count = 0;
        const interval = setInterval(() => {
            count += Math.floor(Math.random() * 50) + 10;
            counterDisplay.innerText = count.toLocaleString() + '%';
            
            if (count > 10000) {
                clearInterval(interval);
                triggerFinale();
            }
        }, 50);
    });

    function triggerFinale() {
        counterDisplay.classList.add('hide');
        finalMsg.classList.remove('hide');
        setInterval(createFloatingElement, 100);
    }

    // --- 7. Secret Letter Logic (NEW) ---
    // This handles opening the envelope and releasing sparkles
    const envelope = document.getElementById('envelope');
    
    if(envelope) { // Check if element exists to avoid errors
        envelope.addEventListener('click', () => {
            envelope.classList.toggle('open');
            
            // Add some sparkles when opened
            if(envelope.classList.contains('open')) {
                // Create a burst of 15 hearts/flowers
                for(let i=0; i<15; i++) {
                    setTimeout(createFloatingElement, i * 100);
                }
            }
        });
    }
});