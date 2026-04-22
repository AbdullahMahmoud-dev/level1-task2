const form = document.getElementById('registrationForm');
const successMsg = document.getElementById('successMessage');

// قواعد التحقق
const validate = {
    name: (val) => val.trim().length >= 3 || "يجب أن يكون الاسم 3 أحرف على الأقل",
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || "البريد الإلكتروني غير صالح",
    phone: (val) => /^[0-9]+$/.test(val) || "الرجاء إدخال أرقام فقط",,
    password: (val) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(val) || "كلمة المرور يجب أن تحتوي على 8 أحرف، حرف ورقم"
};

// وظيفة التحقق العامة
function validateField(input, errorElement) {
    const error = validate[input.id](input.value);
    if (error !== true) {
        errorElement.textContent = error;
        input.classList.add('invalid');
        return false;
    } else {
        errorElement.textContent = "";
        input.classList.remove('invalid');
        return true;
    }
}

// إضافة الأحداث (Events)
['name', 'email', 'phone', 'password'].forEach(id => {
    const input = document.getElementById(id);
    const error = document.getElementById(`${id}Error`);
    
    input.addEventListener('blur', () => validateField(input, error));
    input.addEventListener('focus', () => {
        input.classList.remove('invalid');
        document.getElementById(`${id}Error`).textContent = "";
    });
});

// التعامل مع الإرسال
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    
    ['name', 'email', 'phone', 'password'].forEach(id => {
        if (!validateField(document.getElementById(id), document.getElementById(`${id}Error`))) {
            isValid = false;
        }
    });

    if (isValid) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
    }
});