(function() {
    'use strict';

    const SUPPLIERS = [
        '深圳华星光电技术有限公司',
        '东莞伟创力电子科技有限公司',
        '苏州三星电子有限公司',
        '上海鼎桥通信技术有限公司',
        '北京京东方显示技术有限公司',
        '广州视源电子科技股份有限公司',
        '成都芯源系统有限公司',
        '武汉天马微电子有限公司'
    ];

    const ORDERS = [
        { id: 'PO-2026-0528-001', status: '待审批', amount: '¥ 156,000', date: '2026-05-28' },
        { id: 'PO-2026-0528-002', status: '已审批', amount: '¥ 89,500', date: '2026-05-28' },
        { id: 'PO-2026-0527-003', status: '已审批', amount: '¥ 234,000', date: '2026-05-27' },
        { id: 'PO-2026-0527-004', status: '已驳回', amount: '¥ 67,800', date: '2026-05-27' },
        { id: 'PO-2026-0526-005', status: '已审批', amount: '¥ 178,200', date: '2026-05-26' }
    ];

    function getStatusClass(status) {
        switch (status) {
            case '待审批': return 'status-pending';
            case '已审批': return 'status-approved';
            case '已驳回': return 'status-rejected';
            default: return '';
        }
    }

    function renderOrderTable() {
        const tbody = document.getElementById('orderTableBody');
        if (!tbody) return;

        tbody.innerHTML = ORDERS.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${SUPPLIERS[Math.floor(Math.random() * SUPPLIERS.length)]}</td>
                <td>${order.amount}</td>
                <td><span class="status-badge ${getStatusClass(order.status)}">${order.status}</span></td>
                <td>${order.date}</td>
            </tr>
        `).join('');
    }

    function handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMsg = document.getElementById('errorMsg');

        if (username === 'admin' && password === 'admin123') {
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', username);
            window.location.href = 'dashboard.html';
        } else {
            errorMsg.textContent = '用户名或密码错误';
        }
    }

    function checkAuth() {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        const currentPage = window.location.pathname;

        if (!isLoggedIn && currentPage.includes('dashboard')) {
            window.location.href = 'index.html';
        } else if (isLoggedIn && currentPage.includes('index')) {
            window.location.href = 'dashboard.html';
        }
    }

    function handleLogout() {
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('username');
        window.location.href = 'index.html';
    }

    function init() {
        checkAuth();

        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }

        const logoutBtn = document.querySelector('.btn-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }

        renderOrderTable();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();