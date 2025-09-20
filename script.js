// تبديل الداكن والفاتح
const toggleBtn = document.querySelector(".mode-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  toggleBtn.innerHTML = body.classList.contains("light-mode")
    ? '<i class="fas fa-sun"></i>'
    : '<i class="fas fa-moon"></i>';
});


// تفعيل تبويبات المشاريع
const filterButtons = document.querySelectorAll('.projects-tabs .tab-btn');
const projectItems = document.querySelectorAll('.project-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');

        // إزالة حالة التفعيل من جميع الأزرار
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // إضافة حالة التفعيل للزر الذي تم النقر عليه
        button.classList.add('active');

        // إظهار أو إخفاء المشاريع بناءً على الفلتر
        projectItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});