import { useState } from 'react';
import { CalendarDays, Check, MapPin, Ticket, X } from 'lucide-react';
import { formatPrice, membershipPlans, paymentMethods, tickets } from '../data.js';

function TicketModal({ ticket, onClose }) {
  if (!ticket) return null;

  function handleSubmit(event) {
    event.preventDefault();
    onClose(true);
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="ticket-modal-title">
        <button className="icon-button modal-close" type="button" onClick={() => onClose(false)} aria-label="Cerrar">
          <X size={20} aria-hidden="true" />
        </button>
        <p className="eyebrow">Entrada</p>
        <h2 id="ticket-modal-title">{ticket.sector}</h2>
        <p className="modal-total">
          {ticket.rival} · {formatPrice(ticket.price)}
        </p>
        <form className="payment-form" onSubmit={handleSubmit}>
          <label>
            <span>Nombre</span>
            <input required autoComplete="name" />
          </label>
          <label>
            <span>Correo</span>
            <input type="email" required autoComplete="email" />
          </label>
          <label>
            <span>Método de pago</span>
            <select defaultValue={paymentMethods[1]}>
              {paymentMethods.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary full" type="submit">
            Confirmar compra
          </button>
        </form>
      </section>
    </div>
  );
}

export default function Tickets() {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [message, setMessage] = useState('');

  function closeTicketModal(wasConfirmed) {
    setSelectedTicket(null);
    if (wasConfirmed) {
      setMessage('Entrada confirmada. El código QR fue enviado al correo registrado.');
    }
  }

  return (
    <section className="page-shell tickets-page" aria-labelledby="tickets-title">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Entradas</p>
          <h1 id="tickets-title">Compra para el próximo partido</h1>
          <p>Elige sector, confirma tus datos y asegura tu lugar en el Estadio Chinquihue.</p>
        </div>

        {message && (
          <div className="success-message" role="status">
            {message}
          </div>
        )}

        <div className="ticket-grid">
          {tickets.map((ticket) => (
            <article className="ticket-card reveal" key={ticket.id}>
              <div className="ticket-icon" aria-hidden="true">
                <Ticket size={26} />
              </div>
              <h2>Deportes Puerto Montt vs {ticket.rival}</h2>
              <dl>
                <div>
                  <CalendarDays size={17} aria-hidden="true" />
                  <dt>Fecha</dt>
                  <dd>{ticket.date}</dd>
                </div>
                <div>
                  <MapPin size={17} aria-hidden="true" />
                  <dt>Estadio</dt>
                  <dd>{ticket.stadium}</dd>
                </div>
                <div>
                  <dt>Sector</dt>
                  <dd>{ticket.sector}</dd>
                </div>
                <div>
                  <dt>Precio</dt>
                  <dd>{formatPrice(ticket.price)}</dd>
                </div>
              </dl>
              <button className="btn btn-primary full" type="button" onClick={() => setSelectedTicket(ticket)}>
                Comprar
              </button>
            </article>
          ))}
        </div>

        <section className="section membership-section" aria-labelledby="membership-title">
          <div className="section-heading">
            <p className="eyebrow">Socios</p>
            <h2 id="membership-title">Planes para estar más cerca del club</h2>
          </div>
          <div className="membership-grid">
            {membershipPlans.map((plan) => (
              <article className="plan-card reveal" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="plan-price">{formatPrice(plan.price)} / mes</p>
                <ul>
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check size={17} aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a className="btn btn-secondary full" href="#/entradas">
                  Hacerme socio
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>

      <TicketModal ticket={selectedTicket} onClose={closeTicketModal} />
    </section>
  );
}
