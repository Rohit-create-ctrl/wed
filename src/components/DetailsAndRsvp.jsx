import React, { useState } from 'react';
import {
  Bus,
  Building2,
  Clock,
  ExternalLink,
  Gift,
  Heart,
  MailOpen,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { StylisedVenueMap } from './OrnamentSVGs';

function InfoIcon({ name }) {
  if (name === 'bus') return <Bus size={22} strokeWidth={1.5} />;
  if (name === 'hotel') return <Building2 size={22} strokeWidth={1.5} />;
  return <Gift size={22} strokeWidth={1.5} />;
}

export default function DetailsAndRsvp({ config }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    attending: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.attending) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Program Timeline */}
      <section className="inv-section" id="timeline-section">
        <div className="section-icon-badge">
          <Clock size={22} strokeWidth={1.5} />
        </div>
        <h2 className="section-script-title">{config.timeline.heading}</h2>
        <div className="timeline-list">
          {config.timeline.items.map((item) => (
            <div className="timeline-item" key={item.title}>
              <span className="timeline-dot" />
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-time">{item.dateTime}</div>
              <div className="timeline-note">{item.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Venue & Map */}
      <section className="inv-section" id="venue-section">
        <div className="section-icon-badge">
          <MapPin size={22} strokeWidth={1.5} />
        </div>
        <h2 className="section-script-title">{config.venue.heading}</h2>
        <div className="venue-name">{config.venue.name}</div>
        <div className="venue-address">{config.venue.address}</div>

        <StylisedVenueMap
          venueName={config.venue.name}
          address={config.venue.address}
          coordinatesLabel={config.venue.coordinatesLabel}
        />

        <a
          href={config.venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-sage-pill"
          style={{ textDecoration: 'none' }}
        >
          <ExternalLink size={13} />
          View in Google Maps
        </a>
      </section>

      {/* Dress Code */}
      <section className="inv-section" id="dresscode-section">
        <div className="section-icon-badge">
          <Shirt size={22} strokeWidth={1.5} />
        </div>
        <h2 className="section-script-title">{config.dressCode.heading}</h2>
        <div className="editorial-card">
          <div style={{ marginBottom: '16px' }}>
            <div className="sub-heading">{config.dressCode.women.title}</div>
            <p className="sub-body">{config.dressCode.women.description}</p>
          </div>
          <div className="ornament-divider" style={{ margin: '12px auto' }}>
            <span className="line" />
            <Heart size={10} fill="#9C7C46" color="#9C7C46" />
            <span className="line" />
          </div>
          <div style={{ marginTop: '14px' }}>
            <div className="sub-heading">{config.dressCode.men.title}</div>
            <p className="sub-body">{config.dressCode.men.description}</p>
          </div>
        </div>
      </section>

      {/* Pre-Wedding Events */}
      <section className="inv-section" id="prewedding-section">
        <div className="section-icon-badge">
          <Sparkles size={22} strokeWidth={1.5} />
        </div>
        <h2 className="section-script-title">{config.preWedding.heading}</h2>
        <div className="event-stack">
          {config.preWedding.events.map((ev) => (
            <div className="editorial-card" key={ev.title} style={{ padding: '18px 18px' }}>
              <div className="sub-heading">{ev.title}</div>
              <div
                className="font-sans"
                style={{ fontSize: '12px', color: '#6C6257', marginBottom: '3px' }}
              >
                {ev.dateTime}
              </div>
              <div className="sub-body" style={{ fontStyle: 'italic' }}>
                {ev.location}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transportation, Accommodation, Gifts */}
      {config.infoCards.map((card) => (
        <section className="inv-section" key={card.id} id={`${card.id}-section`}>
          <div className="section-icon-badge">
            <InfoIcon name={card.icon} />
          </div>
          <h2 className="section-script-title">{card.heading}</h2>
          <p className="sub-body" style={{ maxWidth: '320px', margin: '0 auto' }}>
            {card.text}
          </p>
        </section>
      ))}

      {/* RSVP */}
      <section className="inv-section" id="rsvp-section">
        <div className="section-icon-badge">
          <MailOpen size={22} strokeWidth={1.5} />
        </div>
        <h2 className="section-script-title">{config.rsvp.heading}</h2>

        {submitted ? (
          <div className="editorial-card" style={{ maxWidth: '340px', margin: '0 auto' }}>
            <div className="sub-heading">{config.rsvp.confirmedTitle}</div>
            <p className="sub-body" style={{ marginTop: '6px' }}>
              {config.rsvp.confirmedNote}
            </p>
          </div>
        ) : (
          <form className="rsvp-form" onSubmit={handleSubmit}>
            <div className="rsvp-field">
              <label htmlFor="rsvp-name">Your Name *</label>
              <input
                id="rsvp-name"
                type="text"
                required
                placeholder={config.rsvp.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="rsvp-field">
              <label htmlFor="rsvp-email">Email *</label>
              <input
                id="rsvp-email"
                type="email"
                required
                placeholder={config.rsvp.emailPlaceholder}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="rsvp-field">
              <label htmlFor="rsvp-attending">Will you be attending? *</label>
              <select
                id="rsvp-attending"
                required
                value={form.attending}
                onChange={(e) => setForm({ ...form, attending: e.target.value })}
              >
                <option value="">Select</option>
                <option value="yes">Joyfully Accepts</option>
                <option value="no">Regretfully Declines</option>
              </select>
            </div>

            <div className="rsvp-field">
              <label htmlFor="rsvp-message">Your Message</label>
              <textarea
                id="rsvp-message"
                rows={3}
                placeholder={config.rsvp.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-sage-pill" style={{ width: '100%', marginTop: '6px' }}>
              {config.rsvp.submitText}
            </button>
          </form>
        )}
      </section>

      <footer className="footer-credit">
        With love · {config.hero.groom.firstName} &amp; {config.hero.bride.firstName}
      </footer>
    </>
  );
}
