document.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById('promoBanner');
    const reopenBtn = document.getElementById('reopenBtn');
    const closeBtn = document.getElementById('closeBannerBtn');
    const timerProgress = document.getElementById('timerProgress');
    const countdownEl = document.getElementById('countdown');

    const DURATION = 10000; // 10 seconds in milliseconds
    let startTime;
    let timerId;
    let remainingTime = DURATION;
    let isPaused = false;

    // --- Core Functions ---

    function startTimer() {
        startTime = Date.now();
        
        // Reset progress bar animation
        timerProgress.style.transition = 'none';
        timerProgress.style.transform = 'scaleX(1)';
        
        // Force reflow
        void timerProgress.offsetWidth;

        // Start animation
        timerProgress.style.transition = `transform ${DURATION}ms linear`;
        timerProgress.style.transform = 'scaleX(0)';

        updateCountdown();
    }

    function updateCountdown() {
        if (isPaused) return;

        timerId = requestAnimationFrame(() => {
            const elapsed = Date.now() - startTime;
            const left = Math.max(0, DURATION - elapsed);
            
            // Update Text (seconds)
            countdownEl.textContent = Math.ceil(left / 1000);

            if (left > 0) {
                updateCountdown();
            } else {
                hideBanner();
            }
        });
    }

    function hideBanner() {
        cancelAnimationFrame(timerId);
        banner.classList.add('hidden');
        reopenBtn.classList.remove('hidden');
    }

    function showBanner() {
        banner.classList.remove('hidden');
        reopenBtn.classList.add('hidden');
        startTimer();
    }

    // --- Event Listeners ---

    // Manual Close
    closeBtn.addEventListener('click', () => {
        hideBanner();
    });

    // Reopen Button
    reopenBtn.addEventListener('click', () => {
        showBanner();
    });

    // Optional: Pause on hover (User Experience best practice)
    // banner.addEventListener('mouseenter', () => {
    //     isPaused = true;
    //     timerProgress.style.transitionPlayState = 'paused';
    // });
    // banner.addEventListener('mouseleave', () => {
    //     isPaused = false;
    //     // Note: A true resume would need more complex math for standard CSS transitions, 
    //     // keeping it simple as per "exactly 10 seconds" requirement unless interacted.
    // });

    // --- Initialization ---
    // Start immediately on load
    startTimer();
});
