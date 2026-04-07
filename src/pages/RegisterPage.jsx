import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterPage.css';

const REQUIRED_FIELDS = ['fullName', 'phone', 'email', 'password'];

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for field as soon as user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!form.email.trim()) newErrors.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email address.';
    if (!form.password.trim()) newErrors.password = 'Password is required.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    navigate('/account', { state: { user: form } });
  };

  return (
    <div className="page register-page">
      <div className="register-content">
        <h1 className="register-title">
          Create your<br />
          PopX account
        </h1>

        <form className="register-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-fullname">
              Full Name<span className="required">*</span>
            </label>
            <input
              id="reg-fullname"
              type="text"
              name="fullName"
              className={`form-input ${errors.fullName ? 'input-error' : ''}`}
              placeholder="Marry Doe"
              value={form.fullName}
              onChange={handleChange}
            />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-phone">
              Phone number<span className="required">*</span>
            </label>
            <input
              id="reg-phone"
              type="tel"
              name="phone"
              className={`form-input ${errors.phone ? 'input-error' : ''}`}
              placeholder="Marry Doe"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">
              Email address<span className="required">*</span>
            </label>
            <input
              id="reg-email"
              type="email"
              name="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="Marry Doe"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">
              Password <span className="required">*</span>
            </label>
            <input
              id="reg-password"
              type="password"
              name="password"
              className={`form-input ${errors.password ? 'input-error' : ''}`}
              placeholder="Marry Doe"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reg-company">
              Company name
            </label>
            <input
              id="reg-company"
              type="text"
              name="companyName"
              className="form-input"
              placeholder="Marry Doe"
              value={form.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group agency-group">
            <p className="agency-question">
              Are you an Agency?<span className="required">*</span>
            </p>
            <div className="radio-group">
              <label className="radio-option" htmlFor="agency-yes">
                <input
                  id="agency-yes"
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={form.isAgency === 'yes'}
                  onChange={handleChange}
                />
                Yes
              </label>
              <label className="radio-option" htmlFor="agency-no">
                <input
                  id="agency-no"
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={form.isAgency === 'no'}
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>

          <div className="register-footer">
            <button
              id="btn-create-account-submit"
              type="submit"
              className="btn btn-primary"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
