/**
 * Premium Online Coaching Platform - Dashboard JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initDashboardSidebar();
    initPerformanceCharts();
});

function initDashboardSidebar() {
    const sidebarToggle = document.querySelector('.js-sidebar-toggle');
    const sidebar = document.querySelector('.dashboard-sidebar');
    const mainContent = document.querySelector('.dashboard-main');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            if (window.innerWidth <= 1024) {
                sidebar.classList.toggle('mobile-open');
            }
        });
    }
}

function initPerformanceCharts() {
    // Only initialize if Chart.js is loaded and canvas exists
    if (typeof Chart !== 'undefined') {
        const perfCtx = document.getElementById('performanceChart');
        if (perfCtx) {
            new Chart(perfCtx, {
                type: 'line',
                data: {
                    labels: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'],
                    datasets: [{
                        label: 'Mock Test Score',
                        data: [110, 115, 108, 120, 124],
                        borderColor: '#3157D5',
                        backgroundColor: 'rgba(49, 87, 213, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: false }
                    }
                }
            });
        }
    }
}
