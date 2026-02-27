import { useState } from "react";

export default function ContactAdmin() {
  const [contact, setContact] = useState(
    JSON.parse(localStorage.getItem("contactInfo")) || {
      teamEmail: "",
      owner: "",
      headquarters: "",
      branches: "",
      phone: "",
      landline: "",
      office: "",
    }
  );

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const saveContact = () => {
    localStorage.setItem("contactInfo", JSON.stringify(contact));
    alert("Contact details updated successfully");
  };

  return (
    <>
      <style>{`
        .contact-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .contact-form input,
        .contact-form textarea {
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #cbd5f5;
          width: 100%;
        }

        .contact-form textarea {
          grid-column: span 2;
          resize: none;
          height: 80px;
        }

        .save-btn {
          grid-column: span 2;
          background: #1e3a8a;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 20px;
          cursor: pointer;
        }
      `}</style>

      <h1>Contact Management</h1>

      <div className="contact-form">
        <input name="teamEmail" placeholder="Team Email" value={contact.teamEmail} onChange={handleChange} />
        <input name="owner" placeholder="Owner Name" value={contact.owner} onChange={handleChange} />
        <input name="headquarters" placeholder="Headquarters" value={contact.headquarters} onChange={handleChange} />
        <input name="branches" placeholder="Branches Details" value={contact.branches} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={contact.phone} onChange={handleChange} />
        <input name="landline" placeholder="Landline Number" value={contact.landline} onChange={handleChange} />
        <input name="office" placeholder="Office Number" value={contact.office} onChange={handleChange} />

        <button className="save-btn" onClick={saveContact}>
          Save Contact Details
        </button>
      </div>
    </>
  );
}