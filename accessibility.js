// accessibility.js - بدون لغة

(function() {
    // ===== الإعدادات المحفوظة =====
    const Settings = {
        get: function(key, defaultValue) {
            return localStorage.getItem(key) || defaultValue;
        },
        set: function(key, value) {
            localStorage.setItem(key, value);
        },
        
        // تطبيق الإعدادات على الصفحة
        apply: function() {
            // الوضع الليلي
            if (this.get('darkMode', 'false') === 'true') {
                document.body.classList.add('dark-mode');
                const darkBtn = document.getElementById('dark-mode');
                if (darkBtn) darkBtn.innerHTML = '<i class="fas fa-sun"></i> نهاري';
            }
            
            // حجم الخط
            const fontSize = this.get('fontSize', 'medium');
            document.body.classList.add(`font-${fontSize}`);
        }
    };

    // ===== قارئ الشاشة =====
    const Reader = {
        active: false,
        
        toggle: function() {
            this.active = !this.active;
            
            document.body.classList.toggle('reading-mode', this.active);
            
            if (this.active) {
                this.speak('بدأت قراءة الصفحة');
            } else {
                this.stop();
            }
            
            // تحديث أزرار القارئ
            document.querySelectorAll('.screen-reader-btn').forEach(btn => {
                btn.innerHTML = this.active ? 
                    '<i class="fas fa-volume-off"></i> إيقاف' : 
                    '<i class="fas fa-volume-up"></i> اقرأ لي';
            });
        },
        
        speak: function(text) {
            if (!window.speechSynthesis) return;
            this.stop();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ar-SA';
            window.speechSynthesis.speak(utterance);
        },
        
        stop: function() {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        }
    };

    // ===== النقر للقراءة =====
    document.addEventListener('click', function(e) {
        if (Reader.active) {
            const el = e.target.closest('[data-read], p, h1, h2, h3, .card, .service-card, .price-card, .gallery-item, a, button, label');
            if (el) {
                e.preventDefault();
                const text = el.getAttribute('data-read') || el.textContent || '';
                if (window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = 'ar-SA';
                    window.speechSynthesis.speak(utterance);
                }
            }
        }
    });

    // ===== تشغيل الموقع =====
    document.addEventListener('DOMContentLoaded', function() {
        
        // تطبيق الإعدادات
        Settings.apply();
        
        // ===== أزرار حجم الخط =====
        document.getElementById('font-small')?.addEventListener('click', function() {
            document.body.className = document.body.className.replace(/font-\w+/g, '');
            document.body.classList.add('font-small');
            Settings.set('fontSize', 'small');
            showMessage('تم تغيير حجم الخط إلى صغير');
        });
        
        document.getElementById('font-medium')?.addEventListener('click', function() {
            document.body.className = document.body.className.replace(/font-\w+/g, '');
            document.body.classList.add('font-medium');
            Settings.set('fontSize', 'medium');
            showMessage('تم تغيير حجم الخط إلى متوسط');
        });
        
        document.getElementById('font-large')?.addEventListener('click', function() {
            document.body.className = document.body.className.replace(/font-\w+/g, '');
            document.body.classList.add('font-large');
            Settings.set('fontSize', 'large');
            showMessage('تم تغيير حجم الخط إلى كبير');
        });
        
        document.getElementById('font-xlarge')?.addEventListener('click', function() {
            document.body.className = document.body.className.replace(/font-\w+/g, '');
            document.body.classList.add('font-xlarge');
            Settings.set('fontSize', 'xlarge');
            showMessage('تم تغيير حجم الخط إلى كبير جداً');
        });
        
        // ===== الوضع الليلي =====
        document.getElementById('dark-mode')?.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            Settings.set('darkMode', isDark);
            
            this.innerHTML = isDark ? 
                '<i class="fas fa-sun"></i> نهاري' : 
                '<i class="fas fa-moon"></i> ليلي';
            
            showMessage(isDark ? 'الوضع الليلي مفعل' : 'الوضع النهاري مفعل');
        });
        
        // ===== قارئ الشاشة =====
        document.querySelectorAll('.screen-reader-btn').forEach(btn => {
            btn.addEventListener('click', () => Reader.toggle());
        });
        
        document.getElementById('stop-speech')?.addEventListener('click', function() {
            Reader.stop();
            if (Reader.active) {
                Reader.toggle();
            } else {
                showMessage('تم إيقاف القراءة');
            }
        });
        
        // ===== العودة للأعلى =====
        const scrollBtn = document.getElementById('scroll-top');
        if (scrollBtn) {
            window.addEventListener('scroll', () => {
                scrollBtn.classList.toggle('show', window.scrollY > 300);
            });
            
            scrollBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
        
        // ===== تفعيل النقر على العناصر =====
        document.querySelectorAll('.card, .service-card, .price-card, .gallery-item').forEach(el => {
            el.addEventListener('click', function() {
                if (!Reader.active) {
                    const text = this.querySelector('h3')?.textContent || 
                                this.querySelector('.gallery-caption')?.textContent || 
                                'فندق الكلاب';
                    showMessage('✨ ' + text);
                }
            });
        });
        
        // ===== نموذج الحجز =====
        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) {
            bookingForm.addEventListener('submit', function(e) {
                e.preventDefault();
                showMessage('✅ تم إرسال الحجز بنجاح');
                this.reset();
            });
        }
    });

    // ===== دالة إظهار الرسائل =====
    function showMessage(text) {
        const popup = document.getElementById('popup');
        if (popup) {
            popup.querySelector('p').textContent = text;
            popup.classList.add('show');
            setTimeout(() => popup.classList.remove('show'), 1500);
        }
    }
})();