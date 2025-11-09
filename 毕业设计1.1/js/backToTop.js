// backToTop.js - 返回顶部功能
(function() {
    'use strict';
    
    // 创建返回顶部按钮
    const backToTopButton = document.createElement('button');
    backToTopButton.id = 'backToTop';
    backToTopButton.className = 'back-to-top';
    backToTopButton.title = '返回顶部';
    backToTopButton.innerHTML = '↑';
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 1000;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: #0d6efd;
            color: white;
            border: none;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
        }
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        .back-to-top:hover {
            background-color: #0b5ed7;
            transform: translateY(-3px);
        }
    `;
    
    // 将样式和按钮添加到页面
    document.head.appendChild(style);
    document.body.appendChild(backToTopButton);
    
    // 根据当前页面导航栏颜色调整按钮颜色
    function adjustButtonColor() {
        const nav = document.querySelector('.navbar');
        if (nav) {
            const navClass = nav.className;
            if (navClass.includes('bg-success')) {
                backToTopButton.style.backgroundColor = '#198754';
                backToTopButton.addEventListener('mouseover', function() {
                    this.style.backgroundColor = '#157347';
                });
                backToTopButton.addEventListener('mouseout', function() {
                    this.style.backgroundColor = '#198754';
                });
            } else if (navClass.includes('bg-info')) {
                backToTopButton.style.backgroundColor = '#17a2b8';
                backToTopButton.addEventListener('mouseover', function() {
                    this.style.backgroundColor = '#138496';
                });
                backToTopButton.addEventListener('mouseout', function() {
                    this.style.backgroundColor = '#17a2b8';
                });
            }
            // 默认使用 primary 颜色
        }
    }
    
    // 显示/隐藏返回顶部按钮
    function toggleBackToTop() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    }
    
    // 平滑滚动到顶部
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // 初始化
    function init() {
        adjustButtonColor();
        
        // 监听滚动事件
        window.addEventListener('scroll', toggleBackToTop);
        
        // 点击事件
        backToTopButton.addEventListener('click', scrollToTop);
        
        // 初始检查
        toggleBackToTop();
    }
    
    // 当DOM加载完成时初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
