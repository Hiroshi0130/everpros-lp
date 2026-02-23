document.addEventListener('DOMContentLoaded', () => {
    // スムーススクロールの実装
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // ヘッダーの高さを考慮したオフセット
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 簡単なフォーム送信イベントのモック
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // 簡単なバリデーションチェック
            const company = document.getElementById('company').value;
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            if (company && name && email) {
                // 本来はここでFetch APIなどで送信する
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerText;

                btn.innerText = '送信中...';
                btn.disabled = true;
                btn.style.opacity = '0.7';

                // シミュレーション
                setTimeout(() => {
                    alert('お問い合わせを受け付けました。担当者より2営業日以内にご連絡いたします。');
                    form.reset();
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }, 1000);
            }
        });
    }

    // スクロール時のヘッダースタイル変更
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // デモ用：ハンバーガーメニューのクリックイベント（今回はアラートのみ）
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            alert('スマートフォン用メニューを展開します（モックアップ）');
            // 本実装では.navにactiveクラスを付与するなどで開閉制御を行う
        });
    }
});
