document.addEventListener('DOMContentLoaded', async () => {
    const statusBadge = document.getElementById('statusBadge');
    const summarizeBtn = document.getElementById('summarizeBtn');
    const inputText = document.getElementById('inputText');
    const outputGroup = document.getElementById('outputGroup');
    const summaryOutput = document.getElementById('summaryOutput');

    let isDemoMode = false;

    // 1. Check if window.ai is available
    try {
        if (!window.ai) {
            throw new Error('Chrome AI API not found');
        }

        const canCreate = await window.ai.canCreateTextSession();

        if (canCreate === 'no') {
            throw new Error('Model not available');
        } else if (canCreate === 'after-download') {
            statusBadge.textContent = 'Downloading Model...';
        } else {
            statusBadge.textContent = 'AI Ready';
            statusBadge.classList.add('ready');
            summarizeBtn.disabled = false;
        }

        session = await window.ai.createTextSession();

    } catch (error) {
        console.warn("AI API missing, switching to Demo Mode", error);
        isDemoMode = true;
        statusBadge.textContent = 'Demo Mode';
        statusBadge.classList.add('demo');
        statusBadge.title = "Real AI not found. Running in simulation mode.";
        summarizeBtn.disabled = false;
    }

    // 3. Handle Summarization
    summarizeBtn.addEventListener('click', async () => {
        const text = inputText.value.trim();
        if (!text) return;

        // UI Updates
        summarizeBtn.disabled = true;
        summarizeBtn.textContent = 'Summarizing...';
        outputGroup.classList.remove('hidden');
        summaryOutput.textContent = '';

        if (isDemoMode) {
            // SIMULATION LOGIC
            const demoSummary = "• This is a simulated summary because the AI API was not detected.\n• The extension is working in 'Demo Mode' to showcase the UI and functionality.\n• To use the real AI, ensure you are on Chrome Canary with flags enabled.";

            await typeWriterEffect(demoSummary, summaryOutput);

            summarizeBtn.disabled = false;
            summarizeBtn.textContent = 'Summarize';
            return;
        }

        if (!session) {
            try {
                session = await window.ai.createTextSession();
            } catch (e) {
                summaryOutput.textContent = "Failed to initialize AI session.";
                return;
            }
        }

        try {
            // 4. Prompt the Model
            const stream = session.promptStreaming(`Summarize the following text in 3 concise bullet points:\n\n${text}`);

            for await (const chunk of stream) {
                summaryOutput.textContent = chunk;
            }

        } catch (error) {
            summaryOutput.textContent = `Error generating summary: ${error.message}`;
        } finally {
            summarizeBtn.disabled = false;
            summarizeBtn.textContent = 'Summarize';
        }
    });

    async function typeWriterEffect(text, element) {
        const chars = text.split('');
        for (let i = 0; i < chars.length; i++) {
            element.textContent += chars[i];
            await new Promise(resolve => setTimeout(resolve, 20)); // Typing speed
        }
    }
});
