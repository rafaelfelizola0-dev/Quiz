const app = document.getElementById('app');
const notificationContainer = document.getElementById('notification-container');

let currentStep = 0;
const answers = {};

const steps = [
    {
        type: 'intro',
        title: '🚀 Mentoria SaaS – Acompanhamento FULL',
        subtitle: '"Antes de aprovar você, precisamos entender seu nível e se está apto aos requisitos."',
        cta: 'Começar Quiz ⚡️',
        requirements: [
            { icon: '📱', text: 'Celular' },
            { icon: '💻', text: 'Computador' },
            { icon: '💰', text: 'R$597 disponível' },
            { icon: '🔥', text: 'Vontade de mudar de vida' }
        ]
    },
    {
        type: 'text',
        emoji: '👤',
        question: 'Qual seu nome?',
        key: 'name',
        placeholder: 'Digite seu nome completo...',
        required: true
    },
    {
        type: 'number',
        emoji: '🎂',
        question: 'Qual sua idade?',
        key: 'age',
        placeholder: 'Ex: 25',
        required: true
    },
    {
        type: 'select',
        emoji: '📊',
        question: 'Qual seu nível no mercado digital?',
        key: 'level',
        options: [
            'Começando agora',
            'Já trabalho no mercado',
            'Não sei de nada'
        ],
        hasOther: true,
        required: true
    },
    {
        type: 'select',
        emoji: '⏱️',
        question: 'Qual sua disponibilidade diária?',
        key: 'availability',
        options: [
            '2h por dia',
            '2–4h por dia',
            '4h+'
        ],
        hasOther: true,
        required: true
    },
    {
        type: 'select',
        emoji: '💻',
        question: 'Você tem computador/notebook?',
        key: 'has_computer',
        options: [
            'Sim, tenho',
            'Não tenho'
        ],
        required: true
    },
    {
        type: 'text',
        emoji: '💸',
        question: 'Qual sua renda mensal atual?',
        key: 'income',
        placeholder: 'Ex: R$ 2.000,00',
        required: true
    },
    {
        type: 'select',
        emoji: '🎯',
        question: 'Você já tentou empreender antes?',
        key: 'tried_before',
        options: [
            'Sim',
            'Não',
            'Um pouco'
        ],
        required: true
    },
    {
        type: 'select',
        emoji: '<img src="https://i.ibb.co/4g83H35p/Design-sem-nome.png" style="width: 100%; max-width: 100%; height: auto; border-radius: 16px; margin-bottom: 24px; object-fit: cover; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);">',
        question: 'Está disposto a seguir uma estrutura de Saas validada para vender com estratégia de orgânico + lançamento?',
        key: 'willingness',
        options: [
            'Sim, topo',
            'Não',
            'Quero entender melhor'
        ],
        required: true
    },
    {
        type: 'text',
        emoji: `
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="insta-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#f09433;stop-opacity:1" />
                    <stop offset="25%" style="stop-color:#e6683c;stop-opacity:1" />
                    <stop offset="50%" style="stop-color:#dc2743;stop-opacity:1" />
                    <stop offset="75%" style="stop-color:#cc2366;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#bc1888;stop-opacity:1" />
                </linearGradient>
                <filter id="insta-shine" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="1.5"/>
                    <feOffset dx="1" dy="1" result="offsetblur"/>
                    <feFlood flood-color="rgba(255,255,255,0.3)"/>
                    <feComposite in2="offsetblur" operator="in"/>
                    <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="url(#insta-metallic)" filter="url(#insta-shine)"/>
        </svg>
        `,
        question: 'Coloque seu Instagram',
        key: 'instagram',
        placeholder: '@seuusuario',
        required: true
    },
    {
        type: 'text',
        emoji: `
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="whatsapp-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#4ade80;stop-opacity:1" />
                    <stop offset="50%" style="stop-color:#22c55e;stop-opacity:1" />
                    <stop offset="51%" style="stop-color:#16a34a;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#15803d;stop-opacity:1" />
                </linearGradient>
                <filter id="whatsapp-shine" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="1.5"/>
                    <feOffset dx="1" dy="1" result="offsetblur"/>
                    <feFlood flood-color="rgba(255,255,255,0.3)"/>
                    <feComposite in2="offsetblur" operator="in"/>
                    <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="url(#whatsapp-metallic)" filter="url(#whatsapp-shine)"/>
        </svg>
        `,
        question: 'Coloque seu WhatsApp (vou entrar em contato)',
        key: 'whatsapp',
        placeholder: '(XX) 9XXXX-XXXX',
        required: true
    },
    {
        type: 'finish',
        emoji: `
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="metallic-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#4ade80;stop-opacity:1" />
                    <stop offset="50%" style="stop-color:#22c55e;stop-opacity:1" />
                    <stop offset="51%" style="stop-color:#16a34a;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#15803d;stop-opacity:1" />
                </linearGradient>
                <filter id="drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                    <feOffset dx="2" dy="2" result="offsetblur"/>
                    <feFlood flood-color="rgba(0,0,0,0.5)"/>
                    <feComposite in2="offsetblur" operator="in"/>
                    <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <path fill="url(#metallic-grad)" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" filter="url(#drop-shadow)"/>
        </svg>
        `,
        title: 'Pronto! Vou analisar seus dados e te chamar no WhatsApp 🚀🔥',
        subtitle: 'Fique atento ao seu celular.'
    }
];

function playSound() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const now = ctx.currentTime;

        // "Cha-ching" Effect

        // 1. High-pitched metallic "coin" sounds (multiple for richness)
        const coinFreqs = [1200, 1500, 2000];
        coinFreqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + (i * 0.05));
            osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.2 + (i * 0.05));

            gain.gain.setValueAtTime(0, now + (i * 0.05));
            gain.gain.linearRampToValueAtTime(0.1, now + 0.02 + (i * 0.05));
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5 + (i * 0.05));

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now + (i * 0.05));
            osc.stop(now + 0.6);
        });

        // 2. Register Drawer "Ka-chunk" (Mechanical)
        const drawerOsc = ctx.createOscillator();
        const drawerGain = ctx.createGain();
        drawerOsc.type = 'square';
        drawerOsc.frequency.setValueAtTime(150, now);
        drawerOsc.frequency.linearRampToValueAtTime(100, now + 0.1);

        drawerGain.gain.setValueAtTime(0.1, now);
        drawerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        drawerOsc.connect(drawerGain);
        drawerGain.connect(ctx.destination);
        drawerOsc.start(now);
        drawerOsc.stop(now + 0.2);

        // 3. Final "Ding" (Sustain)
        const dingOsc = ctx.createOscillator();
        const dingGain = ctx.createGain();
        dingOsc.type = 'triangle';
        dingOsc.frequency.setValueAtTime(2500, now + 0.15);

        dingGain.gain.setValueAtTime(0, now + 0.15);
        dingGain.gain.linearRampToValueAtTime(0.2, now + 0.16);
        dingGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

        dingOsc.connect(dingGain);
        dingGain.connect(ctx.destination);
        dingOsc.start(now + 0.15);
        dingOsc.stop(now + 1.5);

    } catch (e) {
        console.error("Audio play failed", e);
    }
}

function showNotification() {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.innerHTML = `
        <img src="logo.png" class="notif-logo" alt="Logo">
        <div class="notif-content">
            <div class="notif-title">Venda realizada</div>
            <div class="notif-text">Valor: <span style="color: #4ade80; font-weight: bold;">R$ 57,00</span></div>
        </div>
    `;
    notificationContainer.appendChild(notif);

    // Remove after animation
    setTimeout(() => {
        if (notif.parentNode) notif.remove();
    }, 2500);
}

function nextStep(data) {
    if (data) {
        Object.assign(answers, data);
    }

    playSound();
    showNotification();

    currentStep++;
    render();
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        render();
    }
}

function render() {
    app.innerHTML = '';
    const step = steps[currentStep];

    const card = document.createElement('div');
    card.className = 'card fade-in';

    // Progress Bar
    if (currentStep > 0 && currentStep < steps.length - 1) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';
        const progress = ((currentStep) / (steps.length - 2)) * 100;
        progressContainer.innerHTML = `<div class="progress-bar" style="width: ${progress}%"></div>`;
        card.appendChild(progressContainer);
    }

    // Back Button (only if not intro and not finish)
    if (currentStep > 0 && step.type !== 'finish') {
        const backBtn = document.createElement('button');
        backBtn.className = 'back-btn';
        backBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`;
        backBtn.addEventListener('click', prevStep);
        card.appendChild(backBtn);
    }

    if (step.type === 'intro') {
        renderIntro(card, step);
    } else if (step.type === 'finish') {
        renderFinish(card, step);
    } else {
        renderQuestion(card, step);
    }

    app.appendChild(card);
}

function renderIntro(card, step) {
    card.innerHTML = `
        <img src="https://i.ibb.co/kscyp575/388534562-o-lobo-de-wall-er-financiado-com-dinheiro-roubado-divulgacao.jpg" class="hero-image" alt="Hero">
        
        <div class="card-header">
            <h1>${step.title}</h1>
            <p class="subtitle">${step.subtitle}</p>
        </div>
        
        <div class="requirements-list">
            <div class="req-title">📌 Requisitos Obrigatórios:</div>
            ${step.requirements.map(req => `
                <div class="req-item">
                    <span>${req.icon}</span>
                    <span>${req.text}</span>
                </div>
            `).join('')}
        </div>
        
        <button class="btn" id="start-btn">
            ${step.cta}
        </button>
    `;

    card.querySelector('#start-btn').addEventListener('click', () => nextStep());
}

function renderQuestion(card, step) {
    const content = document.createElement('div');
    content.innerHTML = `
        <span class="emoji-icon">${step.emoji}</span>
        <h2>${step.question}</h2>
    `;

    const inputGroup = document.createElement('div');
    inputGroup.className = 'input-group';

    let nextBtn = document.createElement('button');
    nextBtn.className = 'btn';
    nextBtn.innerText = 'Próxima etapa';
    nextBtn.style.marginTop = '20px';

    if (step.type === 'text' || step.type === 'number') {
        const input = document.createElement('input');
        input.type = step.type;
        input.placeholder = step.placeholder || '';
        if (step.key === 'whatsapp') {
            input.type = 'tel';
            input.maxLength = 15; // (XX) XXXXX-XXXX
        }

        // Pre-fill if answer exists (when going back)
        if (answers[step.key]) {
            input.value = answers[step.key];
        }

        inputGroup.appendChild(input);
        content.appendChild(inputGroup);
        content.appendChild(nextBtn);

        // Validation Logic
        nextBtn.addEventListener('click', () => {
            const val = input.value.trim();
            if (step.required && !val) {
                input.classList.add('error');
                input.focus();
                setTimeout(() => input.classList.remove('error'), 500);
                return;
            }
            nextStep({ [step.key]: val });
        });

        input.addEventListener('input', (e) => {
            if (input.value.trim()) {
                input.classList.remove('error');
            }

            // WhatsApp Mask
            if (step.key === 'whatsapp') {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);

                if (value.length > 2) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                }
                if (value.length > 9) {
                    value = `${value.slice(0, 10)}-${value.slice(10)}`;
                }
                e.target.value = value;
            }
        });

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') nextBtn.click();
        });

    } else if (step.type === 'select') {
        step.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-option';
            btn.innerText = opt;
            btn.addEventListener('click', () => {
                nextStep({ [step.key]: opt });
            });
            inputGroup.appendChild(btn);
        });

        if (step.hasOther) {
            const otherBtn = document.createElement('button');
            otherBtn.className = 'btn btn-option';
            otherBtn.innerText = 'Outro...';

            const otherInput = document.createElement('input');
            otherInput.type = 'text';
            otherInput.placeholder = 'Digite aqui...';
            otherInput.style.display = 'none';

            const confirmBtn = document.createElement('button');
            confirmBtn.className = 'btn';
            confirmBtn.innerText = 'Confirmar';
            confirmBtn.style.display = 'none';
            confirmBtn.style.marginTop = '10px';

            otherBtn.addEventListener('click', () => {
                otherBtn.style.display = 'none';
                otherInput.style.display = 'block';
                confirmBtn.style.display = 'flex';
                otherInput.focus();
            });

            confirmBtn.addEventListener('click', () => {
                if (!otherInput.value.trim()) {
                    otherInput.classList.add('error');
                    return;
                }
                nextStep({ [step.key]: otherInput.value });
            });

            inputGroup.appendChild(otherBtn);
            inputGroup.appendChild(otherInput);
            inputGroup.appendChild(confirmBtn);
        }

        content.appendChild(inputGroup);
    }

    card.appendChild(content);
}

function renderFinish(card, step) {
    card.innerHTML = `
        <span class="emoji-icon">${step.emoji}</span>
        <h2>${step.title}</h2>
        <p class="subtitle" style="margin-top: 10px;">${step.subtitle}</p>
    `;
    console.log('Final Answers:', answers);
}

// Initialize
render();
