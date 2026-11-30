/**
 * VH Training Center - Appointment Modal & Direct WhatsApp Dispatcher
 */

class BookingModal {
  constructor() {
    this.modal = document.getElementById('bookingModal');
    if (!this.modal) return;

    this.closeBtn = this.modal.querySelector('.modal-close-btn');
    this.form = this.modal.querySelector('#bookingForm');
    this.serviceSelect = this.modal.querySelector('#serviceSelect');
    
    // Default WhatsApp contact number for VH Training Center (clean placeholder format)
    this.whatsappNumber = "5511999999999"; 

    this.init();
  }

  init() {
    // Open triggers
    document.querySelectorAll('[data-open-modal="booking"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const preselectedService = btn.getAttribute('data-service');
        this.open(preselectedService);
      });
    });

    // Close trigger
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    // Click outside to close
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });

    // ESC to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('active')) {
        this.close();
      }
    });

    // Form submission
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  open(serviceName = null) {
    if (serviceName && this.serviceSelect) {
      this.serviceSelect.value = serviceName;
    }
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  handleSubmit(e) {
    e.preventDefault();
    const name = this.modal.querySelector('#athleteName').value.trim();
    const phone = this.modal.querySelector('#athletePhone').value.trim();
    const service = this.modal.querySelector('#serviceSelect').value;
    const period = this.modal.querySelector('#preferredPeriod').value;
    const notes = this.modal.querySelector('#athleteNotes').value.trim();

    if (!name || !phone) {
      alert('Por favor, preencha seu nome e telefone.');
      return;
    }

    // Format clean message for WhatsApp
    const message = 
`⚡ *NOVO AGENDAMENTO DE AVALIAÇÃO | VH TRAINING CENTER*

👤 *Atleta:* ${name}
📱 *Contato:* ${phone}
🎯 *Serviço de Interesse:* ${service}
⏰ *Melhor Período:* ${period}
${notes ? `📝 *Observações:* ${notes}` : ''}

_Enviado pelo site oficial VH Training Center_`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${this.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(waUrl, '_blank');
    this.close();
    this.form.reset();
  }
}

window.BookingModal = BookingModal;
