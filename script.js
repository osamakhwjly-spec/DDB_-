// ===== تبديل المحاضرتين =====
const tabBtns = document.querySelectorAll('.tab-btn');
const lectureSections = {
    lecture1: document.getElementById('lecture1'),
    lecture2: document.getElementById('lecture2')
};

tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // إزالة التفعيل من جميع الأزرار
        tabBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // إخفاء كل المحتويات
        Object.values(lectureSections).forEach(section => {
            section.classList.remove('active');
        });

        // إظهار المحتوى المختار
        const lectureId = this.dataset.lecture;
        lectureSections[lectureId].classList.add('active');

        // إعادة تحميل المصطلحات (لأن البطاقات قد تكون تفاعلت)
        initVocab();
    });
});

// ===== تهيئة المصطلحات =====
function initVocab() {
    // المصطلحات المحاضرة الأولى
    const vocab1 = [
        { en: 'Distributed Database (DDB)', ar: 'قاعدة بيانات موزعة' },
        { en: 'Distributed DBMS (DDBMS)', ar: 'نظام إدارة قواعد بيانات موزعة' },
        { en: 'Transparency', ar: 'شفافية' },
        { en: 'Location Transparency', ar: 'شفافية المكان' },
        { en: 'Naming Transparency', ar: 'شفافية التسمية' },
        { en: 'Replication Transparency', ar: 'شفافية التكرار' },
        { en: 'Fragmentation Transparency', ar: 'شفافية التجزئة' },
        { en: 'Reliability', ar: 'موثوقية' },
        { en: 'Scalability', ar: 'قابلية التوسع' },
        { en: 'Eager Replication', ar: 'تكرار فوري (متزامن)' },
        { en: 'Lazy Replication', ar: 'تكرار كسول (غير متزامن)' },
        { en: 'Pull', ar: 'سحب (طلب)' },
        { en: 'Push', ar: 'دفع (إرسال بدون طلب)' },
        { en: 'Unicast', ar: 'أحادي الإرسال' },
        { en: 'Multicast', ar: 'متعدد الإرسال' },
        { en: 'Broadcast', ar: 'بث شامل' }
    ];

    // المصطلحات المحاضرة الثانية
    const vocab2 = [
        { en: 'Autonomy', ar: 'استقلالية' },
        { en: 'Distribution', ar: 'توزيع' },
        { en: 'Heterogeneity', ar: 'تغاير' },
        { en: 'Tight Integration', ar: 'تكامل محكم' },
        { en: 'Federated System', ar: 'نظام اتحادي (شبه مستقل)' },
        { en: 'Total Isolation', ar: 'عزلة تامة' },
        { en: 'Client/Server', ar: 'عميل/خادم' },
        { en: 'Peer-to-Peer', ar: 'ند لند' },
        { en: 'User Processor', ar: 'معالج المستخدم' },
        { en: 'Data Processor', ar: 'معالج البيانات' },
        { en: 'Mediator', ar: 'وسيط' },
        { en: 'Wrapper', ar: 'مغلف' },
        { en: 'MDBS', ar: 'نظام قواعد بيانات متعددة' },
        { en: 'Cloud Computing', ar: 'حوسبة سحابية' },
        { en: 'IaaS', ar: 'بنية تحتية كخدمة' },
        { en: 'PaaS', ar: 'منصة كخدمة' },
        { en: 'SaaS', ar: 'برمجيات كخدمة' },
        { en: 'DaaS', ar: 'قاعدة بيانات كخدمة' },
        { en: 'Elasticity', ar: 'مرونة (تمدد/انكماش)' }
    ];

    renderVocab('vocab1', vocab1);
    renderVocab('vocab2', vocab2);
}

function renderVocab(containerId, terms) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    terms.forEach(term => {
        const card = document.createElement('div');
        card.className = 'vocab-card';
        card.innerHTML = `
            <span class="en">${term.en}</span>
            <span class="ar">${term.ar}</span>
        `;
        // عند النقر تقلب البطاقة (تظهر الترجمة فقط أو العكس) - نطبق تأثير بسيط
        card.addEventListener('click', function() {
            const enSpan = this.querySelector('.en');
            const arSpan = this.querySelector('.ar');
            if (enSpan.style.display === 'none') {
                enSpan.style.display = 'block';
                arSpan.style.display = 'block';
                this.style.background = '#eef3f9';
            } else {
                enSpan.style.display = 'none';
                arSpan.style.display = 'block';
                arSpan.style.fontSize = '1.2rem';
                arSpan.style.fontWeight = 'bold';
                this.style.background = '#d4e0f0';
            }
        });
        container.appendChild(card);
    });
}

// ===== تحميل المصطلحات عند بدء الصفحة =====
document.addEventListener('DOMContentLoaded', initVocab);

// ===== تهيئة الاختبارات =====
function initQuizzes() {
    // أسئلة المحاضرة الأولى
    const quiz1Questions = [
        {
            q: 'ما هو تعريف نظام إدارة قواعد البيانات الموزعة (DDBMS)؟',
            options: [
                'مجموعة من قواعد البيانات المترابطة منطقياً.',
                'البرنامج الذي يدير DDB ويوفر شفافية التوزيع.',
                'شبكة حاسوبية تربط مواقع متعددة.',
                'نظام مركزي لتخزين البيانات.'
            ],
            correct: 1
        },
        {
            q: 'أي من التالي ليس من أنواع الشفافية في الأنظمة الموزعة؟',
            options: [
                'شفافية الشبكة',
                'شفافية المكان',
                'شفافية التكرار',
                'شفافية الأداء'
            ],
            correct: 3
        },
        {
            q: 'ما الفرق بين التحديث الفوري (Eager) والكسول (Lazy)؟',
            options: [
                'Eager أسرع و Lazy أبطأ.',
                'Eager يضمن تناسقاً قوياً، Lazy يعطي أداءً أعلى.',
                'Eager يستخدم في شبكات WAN، Lazy في LAN.',
                'لا فرق بينهما.'
            ],
            correct: 1
        },
        {
            q: 'أي من طرق الإرسال تعني "مرسل واحد ومجموعة مستقبلين"؟',
            options: [
                'Unicast',
                'Multicast',
                'Broadcast',
                'Pull'
            ],
            correct: 1
        }
    ];

    // أسئلة المحاضرة الثانية
    const quiz2Questions = [
        {
            q: 'ما هي الأبعاد الثلاثة لمعمارية الأنظمة الموزعة؟',
            options: [
                'الاستقلالية، التوزيع، التغاير',
                'الشفافية، الموثوقية، الأداء',
                'التكرار، التجزئة، التوزيع',
                'العميل، الخادم، الند'
            ],
            correct: 0
        },
        {
            q: 'أي من التالي يمثل نظاماً تكون فيه كل عقدة لها وظائف DBMS كاملة؟',
            options: [
                'عميل/خادم',
                'ند لند',
                'مركزي',
                'اتحادي'
            ],
            correct: 1
        },
        {
            q: 'في أنظمة MDBS، ما هو دور المُغلف (Wrapper)؟',
            options: [
                'يوفر رؤية موحدة للبيانات.',
                'يترجم بين الرؤية الموحدة والنظام المحلي.',
                'يدير المعاملات الموزعة.',
                'يخزن البيانات مؤقتاً.'
            ],
            correct: 1
        },
        {
            q: 'أي من التالي ليس من مزايا الحوسبة السحابية؟',
            options: [
                'المرونة (Elasticity)',
                'تقليل التكلفة',
                'السيطرة الكاملة على البنية التحتية',
                'سهولة الاستخدام'
            ],
            correct: 2
        }
    ];

    renderQuiz('quiz1-container', quiz1Questions);
    renderQuiz('quiz2-container', quiz2Questions);

    // ربط أزرار التحقق
    document.querySelectorAll('.check-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const quizId = this.dataset.quiz; // 'quiz1' أو 'quiz2'
            const container = document.getElementById(quizId + '-container');
            const resultDiv = document.getElementById(quizId + '-result');
            if (!container || !resultDiv) return;

            const questions = (quizId === 'quiz1') ? quiz1Questions : quiz2Questions;
            let score = 0;
            const radioGroups = container.querySelectorAll('.quiz-question');

            radioGroups.forEach((group, index) => {
                const selected = group.querySelector('input[type="radio"]:checked');
                if (selected) {
                    const userAnswer = parseInt(selected.value);
                    if (userAnswer === questions[index].correct) {
                        score++;
                        // تمييز الإجابة الصحيحة (اختياري)
                    }
                }
            });

            const total = questions.length;
            resultDiv.innerHTML = `✅ حصلت على <span class="score">${score}</span> من ${total} صحيحاً.`;
            resultDiv.classList.add('show');
        });
    });
}

function renderQuiz(containerId, questions) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    questions.forEach((q, idx) => {
        const div = document.createElement('div');
        div.className = 'quiz-question';
        let optionsHtml = '';
        q.options.forEach((opt, optIdx) => {
            optionsHtml += `
                <label>
                    <input type="radio" name="q${idx}" value="${optIdx}">
                    ${opt}
                </label>
            `;
        });
        div.innerHTML = `
            <p>${idx+1}. ${q.q}</p>
            ${optionsHtml}
        `;
        container.appendChild(div);
    });
}

// ===== بدء الاختبارات عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', initQuizzes);

// ===== إعادة تهيئة الاختبارات عند تبديل المحاضرة (لتحديث radio) =====
// لكن التبديل لا يعيد إنشاء العناصر، لذا نعيد تهيئة فقط عند التحميل الأول.
// ولتحديث إذا أردنا إعادة ضبط، نضيف إعادة تهيئة عند التبديل (اختياري)
// سنقوم بإعادة تعيين الاختبارات عند التبديل لمسح الإجابات السابقة
// نضيف مستمع للتبديل لإعادة تحميل الاختبارات (لكننا نحتاج لحفظ حالة الأسئلة)
// سنقوم بإعادة تهيئة الاختبارات في كل مرة نضغط فيها على التبويب
// ولكن لتجنب فقدان الإجابات المعلمة، سنقوم فقط بإعادة التهيئة إذا أردنا مسح الإجابات.
// لكن الأفضل أن تبقى الإجابات كما هي. سنكتفي بتهيئة أولية.