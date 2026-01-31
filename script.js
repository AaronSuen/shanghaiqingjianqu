// 导航栏移动端菜单切换
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // 移动端菜单自动关闭
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// 联系表单提交处理
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    
    // 获取表单数据
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // 简单验证
    if (!name || !phone || !email || !message) {
        alert('请填写完整表单信息');
        return;
    }
    
    // 模拟表单提交
    alert(`感谢 ${name} 的留言！我们会尽快与您联系（电话：${phone}，邮箱：${email}）`);
    
    // 重置表单
    contactForm.reset();
});

// 页面滚动时导航栏样式变化
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// 图片加载失败处理
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
        this.src = 'https://picsum.photos/400/300';
        this.alt = '默认图片';
    });
});
