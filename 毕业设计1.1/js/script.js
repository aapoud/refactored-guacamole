// 简单的JavaScript交互功能

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('海洋保护网站加载完成！');
    
    // 简单的滚动效果
    const scrollToTop = document.querySelector('.scroll-top');
    if (scrollToTop) {
        scrollToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // 导航栏激活状态（如果需要的话）
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// 简单的表单提交处理（只是演示，不会真的提交）
function handlePromiseSubmit(event) {
    event.preventDefault();
    alert('感谢您承诺保护海洋！每一份努力都很重要！');
    event.target.reset();
    return false;
}