(() => {
    'use strict';

    const textInput = document.getElementById('text-input');
    const btnCopy = document.getElementById('btn-copy');
    const btnClear = document.getElementById('btn-clear');

    const statWords = document.getElementById('stat-words');
    const statChars = document.getElementById('stat-chars');
    const statCharsNoSpace = document.getElementById('stat-chars-no-space');
    const statSentences = document.getElementById('stat-sentences');
    const statParagraphs = document.getElementById('stat-paragraphs');
    const statReadTime = document.getElementById('stat-read-time');
    const statSpeakTime = document.getElementById('stat-speak-time');

    function countWords(text) {
        const trimmed = text.trim();
        if (!trimmed) return 0;
        return trimmed.split(/\s+/).length;
    }

    function countSentences(text) {
        const trimmed = text.trim();
        if (!trimmed) return 0;
        const matches = trimmed.match(/[.!?…]+[\s\n]+|[.!?…]+$/g);
        return matches ? matches.length : 0;
    }

    function countParagraphs(text) {
        const trimmed = text.trim();
        if (!trimmed) return 0;
        return trimmed.split(/\n\s*\n|\n/).filter(p => p.trim().length > 0).length;
    }

    function formatTime(minutes) {
        if (minutes < 1) return '< 1 min';
        if (minutes < 60) return Math.ceil(minutes) + ' min';
        const h = Math.floor(minutes / 60);
        const m = Math.ceil(minutes % 60);
        return h + ' h ' + m + ' min';
    }

    function updateStats() {
        const text = textInput.value;

        const words = countWords(text);
        const chars = text.length;
        const charsNoSpace = text.replace(/\s/g, '').length;
        const sentences = countSentences(text);
        const paragraphs = countParagraphs(text);
        const readTime = words / 200;
        const speakTime = words / 130;

        statWords.textContent = words.toLocaleString('pt-PT');
        statChars.textContent = chars.toLocaleString('pt-PT');
        statCharsNoSpace.textContent = charsNoSpace.toLocaleString('pt-PT');
        statSentences.textContent = sentences.toLocaleString('pt-PT');
        statParagraphs.textContent = paragraphs.toLocaleString('pt-PT');
        statReadTime.textContent = formatTime(readTime);
        statSpeakTime.textContent = formatTime(speakTime);
    }

    function showToast(message) {
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.remove('show');
        void toast.offsetWidth;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2200);
    }

    textInput.addEventListener('input', updateStats);

    btnClear.addEventListener('click', () => {
        textInput.value = '';
        updateStats();
        textInput.focus();
        showToast('Texto apagado');
    });

    btnCopy.addEventListener('click', () => {
        const text = textInput.value;
        if (!text.trim()) {
            showToast('Nada para copiar');
            return;
        }
        navigator.clipboard.writeText(text).then(() => {
            showToast('Texto copiado!');
        }).catch(() => {
            textInput.select();
            document.execCommand('copy');
            showToast('Texto copiado!');
        });
    });

    updateStats();
})();
