// script.js
document.addEventListener('DOMContentLoaded', function() {
    
    // Handle Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    const messageBox = document.getElementById('messageBox');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const ownerName = document.getElementById('ownerName').value;
            const phone = document.getElementById('phone').value;
            const dogName = document.getElementById('dogName').value;
            const checkin = document.getElementById('checkin').value;
            const checkout = document.getElementById('checkout').value;
            
            // Simple validation
            if (!ownerName || !phone || !dogName || !checkin || !checkout) {
                showMessage('الرجاء ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            // Date validation
            const today = new Date().toISOString().split('T')[0];
            if (checkin < today) {
                showMessage('تاريخ الوصول لا يمكن أن يكون في الماضي', 'error');
                return;
            }
            
            if (checkout <= checkin) {
                showMessage('تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول', 'error');
                return;
            }
            
            // Simulate successful submission
            showMessage('تم إرسال الحجز بنجاح! سنتصل بك قريباً للتأكيد.', 'success');
            bookingForm.reset();
        });
    }
    
    function showMessage(text, type) {
        if (messageBox) {
            messageBox.textContent = text;
            messageBox.className = 'message ' + type;
            
            // Auto hide after 5 seconds
            setTimeout(() => {
                messageBox.style.display = 'none';
            }, 5000);
        }
    }
    
    // Highlight active page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Gallery image click (optional enhancement)
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            // You could open a lightbox here
            console.log('Image clicked:', this.src);
        });
    });
});