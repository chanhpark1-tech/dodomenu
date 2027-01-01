
/* ========================================
   dodomenu - main.js
   시스템 초기화 및 페이지 전환
   ======================================== */


/* 0. 모듈 불러오기 */

import { initOrderPage } from './order.js';


/* 1. 페이지 목록 */

const pages = {
    order: './pages/order.html',
    menu: './pages/menu.html',
    settings: './pages/settings.html'
};


/* 2. 화면 요소 */

const mainContent =
    document.getElementById('mainContent');

const menuButtons =
    document.querySelectorAll('.menu-button');


/* 3. 페이지 불러오기 */

async function loadPage(pageName) {

    if (!pages[pageName]) {
        return;
    }

    try {

        const response = await fetch(pages[pageName]);

        if (!response.ok) {
            throw new Error('페이지 로딩 실패');
        }

        const html = await response.text();

        mainContent.innerHTML = html;

        updateMenu(pageName);

        initPage(pageName);

    } catch (error) {

        mainContent.textContent =
            '페이지를 불러올 수 없습니다.';

        console.error(error);
    }
}


/* 4. 페이지별 초기화 */

function initPage(pageName) {

    switch (pageName) {

        case 'order':
            initOrderPage();
            break;

        case 'menu':
            // 메뉴 관리 초기화 예정
            break;

        case 'settings':
            // 설정 초기화 예정
            break;
    }
}


/* 5. 선택된 메뉴 표시 */

function updateMenu(pageName) {

    menuButtons.forEach(button => {

        button.classList.toggle(
            'active',
            button.dataset.page === pageName
        );

    });
}


/* 6. 메뉴 버튼 이벤트 등록 */

function initMenuButtons() {

    menuButtons.forEach(button => {

        button.addEventListener('click', () => {

            loadPage(button.dataset.page);

        });

    });
}


/* 7. 시스템 초기화 */

function init() {

    initMenuButtons();

    // 기본 화면: 오더 관리
    loadPage('order');

}


/* 8. 시스템 시작 */

init();
