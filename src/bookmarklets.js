// bookmarklets.js
const Bookmarklets = {

    // Universal Translator Bookmarklet
    whatsAppTelegramTranslator: `javascript:(function(){ 
        let sourceLang = 'auto'; 
        let targetLang = localStorage.getItem('translator-target-lang') || 'fr'; 
        const sourceLanguages = {'auto': '🔍 Auto'}; 
        const targetLanguages = {'fr': '🇫🇷 Français', 'en': '🇺🇸 English', 'es': '🇪🇸 Español', 'de': '🇩🇪 Deutsch', 'it': '🇮🇹 Italiano', 'ru': '🇷🇺 Русский', 'zh': '🇨🇳 中文', 'ja': '🇯🇵 日本語', 'ko': '🇰🇷 한국어', 'ar': '🇸🇦 العربية', 'hi': '🇮🇳 हिन्दी', 'tr': '🇹🇷 Türkçe', 'pl': '🇵🇱 Polski', 'nl': '🇳🇱 Nederlands', 'pt': '🇧🇷 Português', 'sv': '🇸🇪 Svenska'}; 
        function removeAllButtons() { 
            document.querySelectorAll('[data-has-button="true"]').forEach(msg => { 
                let translateBtn = msg.querySelector('button'); 
                if (translateBtn && translateBtn.innerText && translateBtn.innerText.includes('🌍')) { 
                    translateBtn.remove(); 
                } 
                msg.removeAttribute('data-has-button'); 
            }); 
            if (observer) { 
                observer.disconnect(); 
                observer = null; 
            } 
        } 
        function createMenu() { 
            if (document.getElementById('lang-menu')) return; 
            let menu = document.createElement('div'); 
            menu.id = 'lang-menu'; 
            menu.style.cssText = 'position:fixed;top:15px;right:15px;background:linear-gradient(135deg,#667eea,#764ba2);border:none;padding:0;z-index:99999;border-radius:12px;box-shadow:0 8px 25px rgba(0,0,0,0.3);font-family:Arial,sans-serif;min-width:280px;color:white;'; 
            menu.innerHTML = '<div style="background:rgba(255,255,255,0.95);color:#333;padding:12px;border-radius:12px;margin:3px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;"><span style="font-size:16px;font-weight:bold;color:#333;">🌐 WhatsApp | Telegram Translator </span><button id="close-menu-btn" style="background:#ff4757;color:white;border:none;width:24px;height:24px;border-radius:50%;cursor:pointer;font-size:14px;font-weight:bold;display:flex;align-items:center;justify-content:center;margin: 5px;">×</button></div><div style="margin-bottom:12px;"><label style="display:block;font-size:13px;font-weight:600;color:#555;margin-bottom:5px;">🔤 Source language:</label><select id="src-lang" style="width:100%;padding:8px;border:2px solid #e1e8ed;border-radius:8px;font-size:14px;background:white;color:#333;">' + Object.entries(sourceLanguages).map(([k,v]) => '<option value="'+k+'"'+(k===sourceLang?' selected':'')+'>'+v+'</option>').join('') + '</select></div><div><label style="display:block;font-size:13px;font-weight:600;color:#555;margin-bottom:5px;">🎯 Target language:</label><select id="tgt-lang" style="width:100%;padding:8px;border:2px solid #e1e8ed;border-radius:8px;font-size:14px;background:white;color:#333;">' + Object.entries(targetLanguages).map(([k,v]) => '<option value="'+k+'"'+(k===targetLang?' selected':'')+'>'+v+'</option>').join('') + '</select></div></div>'; 
            document.body.appendChild(menu); 
            document.getElementById('close-menu-btn').onclick = () => { 
                removeAllButtons(); 
                menu.remove(); 
            }; 
            document.getElementById('src-lang').onchange = (e) => sourceLang = e.target.value; 
            document.getElementById('tgt-lang').onchange = (e) => { 
                targetLang = e.target.value; 
                localStorage.setItem('translator-target-lang', targetLang); 
            }; 
        } 
        function addButtons() { 
            let isTelegram = window.location.href.includes('telegram'); 
            let isWhatsApp = window.location.href.includes('whatsapp'); 
            let messages; 
            if (isTelegram) { 
                messages = document.querySelectorAll('.message-content-wrapper'); 
            } else { 
                messages = document.querySelectorAll('div[class*="message-in"]'); 
            } 
            messages.forEach(msg => { 
                if (!msg.dataset.hasButton) { 
                    let isOwnMessage = msg.closest('.message-out') || msg.closest('.own') || msg.classList.contains('own') || msg.querySelector('.message-out'); 
                    if (isOwnMessage) return; 
                    let existingTranslateBtn; 
                    if (isTelegram) { 
                        existingTranslateBtn = Array.from(msg.querySelectorAll('button')).find(btn => btn.innerText && btn.innerText.includes('🌍')); 
                    } else { 
                        existingTranslateBtn = Array.from(msg.querySelectorAll('button')).find(btn => btn.innerText && btn.innerText.includes('🌍')); 
                    } 
                    if (existingTranslateBtn) return; 
                    let hasAudio = msg.querySelector('audio, [data-testid*="audio"], [class*="audio"], [aria-label*="audio"], [title*="audio"], [data-icon="audio-play"], span[data-icon="audio-play"], .audio-player, .voice-message, [class*="voice"], .media-audio'); 
                    let hasVideo = msg.querySelector('video, [data-testid*="video"], [class*="video"], .media-video, .video-player, [class*="Video"]'); 
                    let textContent = (msg.innerText || msg.textContent || '').trim(); 
                    let hasText = textContent.length > 10; 
                    if (hasText && !hasAudio && !hasVideo) { 
                        let btn = document.createElement('button'); 
                        btn.innerText = '🌍'; 
                        btn.style.cssText = 'margin-left:8px;padding:6px 12px;font-size:12px;cursor:pointer;border:2px solid #667eea;border-radius:20px;background:linear-gradient(135deg,#667eea,#764ba2);color:white;font-weight:600;transition:all 0.3s ease;'; 
                        btn.onmouseover = () => btn.style.transform = 'scale(1.05)'; 
                        btn.onmouseout = () => btn.style.transform = 'scale(1)'; 
                        btn.onclick = () => { 
                            let text = msg.innerText || msg.textContent || ''; 
                            text = text.replace('🌍', '').trim(); 
                            text = text.replace(/\\d{1,2}:\\d{2}/g, ''); 
                            text = text.replace(/\\b(modifié|modified|editado|bearbeitet|modificato|изменено)\\b/gi, ''); 
                            text = text.replace(/\\s+/g, ' ').trim(); 
                            if(text.length > 0) { 
                                let googleUrl = \`https://translate.google.com/?sl=\${sourceLang}&tl=\${targetLang}&text=\${encodeURIComponent(text)}&op=translate\`; 
                                window.open(googleUrl, 'translator', 'width=800,height=600,scrollbars=yes,resizable=yes'); 
                            } 
                        }; 
                        msg.appendChild(btn); 
                    } 
                    msg.dataset.hasButton = 'true'; 
                } 
            }); 
        } 
        createMenu(); 
        addButtons(); 
        let observer = new MutationObserver(addButtons); 
        observer.observe(document.body, {childList: true, subtree: true}); 
    })();`,

    // Text Automator Bookmarklet
    chatgptAutoPrompt: `javascript:(function(){
        const container=document.createElement("div");
        container.style.position="fixed";
        container.style.top="20px";
        container.style.right="20px";
        container.style.zIndex=9999;
        container.style.display="flex";
        container.style.flexDirection="column";
        container.style.alignItems="flex-end";
        container.style.gap="10px";
        document.body.appendChild(container);
        const textarea1=document.createElement("textarea");
        textarea1.style.width="300px";
        textarea1.style.maxWidth="30vw";
        textarea1.style.height="80px";
        textarea1.style.fontSize="16px";
        textarea1.style.padding="10px";
        textarea1.style.borderRadius="10px";
        textarea1.style.border="1px solid #ccc";
        textarea1.style.color="black";
        textarea1.placeholder="Text 1...";
        textarea1.value=JSON.parse(localStorage.getItem("bookmarkletTexte1")||'""');
        container.appendChild(textarea1);
        const textarea2=document.createElement("textarea");
        textarea2.style.width="300px";
        textarea2.style.maxWidth="30vw";
        textarea2.style.height="80px";
        textarea2.style.fontSize="16px";
        textarea2.style.padding="10px";
        textarea2.style.borderRadius="10px";
        textarea2.style.border="1px solid #ccc";
        textarea2.style.color="black";
        textarea2.placeholder="Text 2...";
        textarea2.value=JSON.parse(localStorage.getItem("bookmarkletTexte2")||'""');
        container.appendChild(textarea2);
        const btnContainer=document.createElement("div");
        btnContainer.style.display="flex";
        btnContainer.style.gap="10px";
        container.appendChild(btnContainer);
        const closeBtn=document.createElement("button");
        closeBtn.innerText="🞬";
        closeBtn.style.padding="10px 20px";
        closeBtn.style.fontSize="20px";
        closeBtn.style.backgroundColor="#ff6666";
        closeBtn.style.color="white";
        closeBtn.style.border="none";
        closeBtn.style.borderRadius="10px";
        closeBtn.style.cursor="pointer";
        btnContainer.appendChild(closeBtn);
        const btn=document.createElement("button");
        btn.innerText="🡆";
        btn.style.padding="10px 20px";
        btn.style.fontSize="20px";
        btn.style.backgroundColor="#10a37f";
        btn.style.color="white";
        btn.style.border="none";
        btn.style.borderRadius="10px";
        btn.style.cursor="pointer";
        btnContainer.appendChild(btn);
        textarea1.addEventListener("input",()=>{
            localStorage.setItem("bookmarkletTexte1",JSON.stringify(textarea1.value));
        });
        textarea2.addEventListener("input",()=>{
            localStorage.setItem("bookmarkletTexte2",JSON.stringify(textarea2.value));
        });
        let interval;
        btn.addEventListener("click",()=>{
            const target=document.querySelector(".placeholder");
            if(target){
                const combinedText=textarea1.value+"\\n"+textarea2.value;
                target.innerText=combinedText;
                localStorage.setItem("bookmarkletTexte1",JSON.stringify(textarea1.value));
                localStorage.setItem("bookmarkletTexte2",JSON.stringify(textarea2.value));
            }
            interval=setInterval(()=>{
                const submitBtn=document.querySelector("#composer-submit-button");
                if(submitBtn){
                    submitBtn.click();
                    clearInterval(interval);
                }
            },100);
        });
        closeBtn.addEventListener("click",()=>{
            container.remove();
            if(interval)clearInterval(interval);
        });
    })();`,

    // Méthode utilitaire pour récupérer un bookmarklet
    get(name) {
        return this[name] || null;
    },

    // Méthode pour lister tous les bookmarklets disponibles
    list() {
        return Object.keys(this).filter(key => typeof this[key] === 'string' && this[key].startsWith('javascript:'));
    }
};

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Bookmarklets;
}

// Rendre disponible globalement dans le navigateur
if (typeof window !== 'undefined') {
    window.Bookmarklets = Bookmarklets;
}