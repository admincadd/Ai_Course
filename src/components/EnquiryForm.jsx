import { useEffect, useRef, useState } from 'react';
import { WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzFoTEzYLmxISulUKH81gaRIy8xl0CrX-x4NakfSfxEOhXFZLL5L5Vltgypemut6rb9/exec';

const INITIAL_VALUES = {
  name: '',
  mobile: '',
  email: '',
  qualification: '',
  profession: '',
};

const PROFESSION_OPTIONS = [
  'Student',
  'Job Seeker',
  'Working Professional',
  'Freelancer',
  'Entrepreneur',
  'Other',
];

function validate(values) {
  const errors = {};
  const mobileDigits = values.mobile.replace(/\D/g, '');

  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^\+?[\d\s().-]+$/.test(values.mobile.trim()) || mobileDigits.length < 10 || mobileDigits.length > 15) {
    errors.mobile = 'Enter a valid mobile number with 10 to 15 digits.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.profession) errors.profession = 'Please select an option.';

  return errors;
}

export function EnquiryForm({ open, onClose, inline = false }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const submittingRef = useRef(false);

  useEffect(() => {
    if (inline || !open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !submittingRef.current) onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inline, open, onClose]);

  if (!inline && !open) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus('idle');

    if (Object.keys(nextErrors).length) {
      event.currentTarget.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const formData = new URLSearchParams();
    formData.append('name', values.name.trim());
    formData.append('mobile', values.mobile.trim());
    formData.append('email', values.email.trim());
    formData.append('qualification', values.qualification.trim());
    formData.append('profession', values.profession);
    formData.append('course', 'AI Power Skills');
    formData.append('source', 'Website Enquiry');
    formData.append('website', '');

    submittingRef.current = true;
    setStatus('submitting');

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: formData.toString(),
      });
      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus('submitted');
    } catch {
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  const fieldError = (name) => errors[name] && `${name}-error`;

  const formDialog = (
    <section
      className={`enquiry-dialog${inline ? ' enquiry-dialog--inline' : ''}`}
      role={inline ? undefined : 'dialog'}
      aria-modal={inline ? undefined : true}
      aria-labelledby="enquiry-title"
    >
      {!inline && (
        <button
          className="enquiry-dialog__close"
          type="button"
          aria-label="Close enquiry form"
          onClick={onClose}
          disabled={status === 'submitting'}
        >
          <Icon name="x" size={20} />
        </button>
      )}

      <span className="enquiry-dialog__eyebrow">CADD MANTRA / ADMISSIONS</span>
      <h2 className="enquiry-dialog__title" id="enquiry-title">Enquire about AI Power Skills</h2>
      <p className="enquiry-dialog__intro">Share your details and our team will be in touch.</p>

      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="enquiry-form__field">
          <label htmlFor="enquiry-name">Full Name <span aria-hidden="true">*</span></label>
          <input
            autoComplete="name"
            id="enquiry-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={fieldError('name')}
            disabled={status === 'submitting'}
            required
          />
          {errors.name && <span className="enquiry-form__error" id="name-error">{errors.name}</span>}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="enquiry-mobile">Mobile Number <span aria-hidden="true">*</span></label>
          <input
            autoComplete="tel"
            id="enquiry-mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            value={values.mobile}
            onChange={handleChange}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={fieldError('mobile')}
            disabled={status === 'submitting'}
            required
          />
          {errors.mobile && <span className="enquiry-form__error" id="mobile-error">{errors.mobile}</span>}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="enquiry-email">Email Address <span aria-hidden="true">*</span></label>
          <input
            autoComplete="email"
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={fieldError('email')}
            disabled={status === 'submitting'}
            required
          />
          {errors.email && <span className="enquiry-form__error" id="email-error">{errors.email}</span>}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="enquiry-qualification">Qualification <span>(optional)</span></label>
          <input
            autoComplete="organization-title"
            id="enquiry-qualification"
            name="qualification"
            value={values.qualification}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="enquiry-profession">I am a <span aria-hidden="true">*</span></label>
          <select
            id="enquiry-profession"
            name="profession"
            value={values.profession}
            onChange={handleChange}
            aria-invalid={Boolean(errors.profession)}
            aria-describedby={fieldError('profession')}
            disabled={status === 'submitting'}
            required
          >
            <option value="">Select an option</option>
            {PROFESSION_OPTIONS.map((profession) => (
              <option key={profession} value={profession}>{profession}</option>
            ))}
          </select>
          {errors.profession && <span className="enquiry-form__error" id="profession-error">{errors.profession}</span>}
        </div>

        <div className="enquiry-form__honeypot" aria-hidden="true">
          <label htmlFor="enquiry-website">Website</label>
          <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" value="" readOnly />
        </div>

        {status === 'submitting' && (
          <p className="enquiry-form__status" role="status">Submitting Enquiry...</p>
        )}
        {status === 'submitted' && (
          <div className="enquiry-form__status enquiry-form__status--success" role="status">
            <p>Thank you! Your enquiry has been submitted. Our team will contact you soon.</p>
            <p className="enquiry-form__delivery-note">
              Delivery confirmation is unavailable from the Apps Script response.
            </p>
          </div>
        )}
        {status === 'error' && (
          <p className="enquiry-form__status enquiry-form__status--error" role="alert">
            Unable to submit your enquiry right now. Please try again or contact us on{' '}
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
          </p>
        )}

        <button className="btn btn--primary enquiry-form__submit" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting Enquiry...' : 'Submit Enquiry'}
        </button>
      </form>
    </section>
  );

  return (
    <div
      id={inline ? 'hero-enquiry' : undefined}
      className={inline ? 'hero-enquiry' : 'enquiry-modal'}
      role={inline ? undefined : 'presentation'}
      onMouseDown={
        inline
          ? undefined
          : (event) => {
              if (event.target === event.currentTarget && !submittingRef.current) onClose();
            }
      }
    >
      {formDialog}
    </div>
  );
}
