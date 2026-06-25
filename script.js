/**
 * script.js
 * アシタカ・ラ・ホン・キダス ポートフォリオ
 *
 * 機能:
 *   1. スクロールアニメーション（Intersection Observer）
 *   2. タイムラインナビゲーション — アクティブセクション追跡
 *   3. ライトボックス — 画像クリックで拡大表示
 *   4. スムーズスクロール — アンカーリンク
 */

'use strict';

// =============================================
// 1. スクロールアニメーション
//    data-animate 属性を持つ要素がビューポートに
//    入ったとき in-view クラスを付与する
// =============================================

const animatedElements = document.querySelectorAll('[data-animate]');

const animationObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                // 一度表示したら監視を解除（パフォーマンス向上）
                animationObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
    }
);

animatedElements.forEach((el) => animationObserver.observe(el));


// =============================================
// 2. タイムラインナビゲーション
//    現在表示中のセクションに対応するドットを active にする
// =============================================

const navDots = document.querySelectorAll('.nav-dot');

// ナビゲーションの href からセクション ID を取得してマップを作成
const navMap = new Map();
navDots.forEach((dot) => {
    const id = dot.getAttribute('href').replace('#', '');
    navMap.set(id, dot);
});

// セクションが画面中央付近に来たとき active を更新
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // 全ドットから active を除去
                navDots.forEach((dot) => dot.classList.remove('active'));
                // 対応するドットに active を付与
                const activeDot = navMap.get(entry.target.id);
                if (activeDot) {
                    activeDot.classList.add('active');
                }
            }
        });
    },
    {
        threshold: 0.35,
    }
);

// id 属性を持つ主要セクションを監視対象にする
document.querySelectorAll('[id]').forEach((section) => {
    sectionObserver.observe(section);
});


// =============================================
// 3. ライトボックス
//    .frame 内の img をクリックすると拡大表示
// =============================================

const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxOverlay = document.querySelector('.lightbox-overlay');
const lightboxClose = document.querySelector('.lightbox-close');

// 全作品画像にクリックイベントを登録
document.querySelectorAll('.frame img').forEach((img) => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // 背景スクロールを停止
    });
});

// ライトボックスを閉じる
function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    // 表示が消えた後に src をクリア（次回表示時のちらつき防止）
    setTimeout(() => {
        lightboxImg.src = '';
    }, 300);
}

lightboxOverlay.addEventListener('click', closeLightbox);
lightboxClose.addEventListener('click', closeLightbox);

// Esc キーでも閉じる
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});


// =============================================
// 4. スムーズスクロール（アンカーリンク）
//    CSS の scroll-behavior: smooth に加えて
//    JS でもハンドリングすることで確実に動作させる
// =============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
