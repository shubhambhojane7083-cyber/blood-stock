document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.querySelector('.sidebar');
  const mobileToggle = document.querySelector('.mobile-toggle');

  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  const pageKey = document.body?.dataset?.page;
  if (pageKey) {
    document.querySelectorAll('.nav-link').forEach((link) => {
      if (link.dataset.page === pageKey) {
        link.classList.add('active');
      }
    });
  }

  const modalTriggers = document.querySelectorAll('[data-modal-target]');
  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = document.querySelector(trigger.dataset.modalTarget);
      if (target) {
        target.classList.add('active');
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal')?.classList.remove('active');
    });
  });

  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.classList.remove('active');
      }
    });
  });

  const chartCanvas = document.getElementById('bloodStockChart');
  if (chartCanvas && window.Chart) {
    // eslint-disable-next-line no-undef
    new Chart(chartCanvas, {
      type: 'bar',
      data: {
        labels: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
        datasets: [
          {
            label: 'Units Available',
            data: [52, 24, 40, 18, 12, 8, 70, 28],
            backgroundColor: [
              '#1c6dd0',
              '#1251a3',
              '#00b4d8',
              '#1c6dd0',
              '#1251a3',
              '#00b4d8',
              '#1c6dd0',
              '#1251a3',
            ],
            borderRadius: 8,
          },
        ],
      },
      options: {
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: '#e5e7eb' },
            ticks: { color: '#64748b' },
          },
          x: {
            grid: { display: false },
            ticks: { color: '#1f2a37' },
          },
        },
      },
    });
  }

  document.querySelectorAll('form[data-demo]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const original = btn.textContent;
        btn.textContent = 'Saved';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
        }, 1500);
      }
    });
  });

  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const statusCell = btn.closest('tr')?.querySelector('.request-status');
      if (!statusCell) return;

      const action = btn.dataset.action;
      statusCell.textContent = action === 'approve' ? 'Approved' : 'Rejected';
      statusCell.className = `request-status status-pill ${
        action === 'approve' ? 'approved' : 'rejected'
      }`;
    });
  });
});

