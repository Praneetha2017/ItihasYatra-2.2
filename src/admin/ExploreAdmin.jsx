import { useState } from "react";
import { usePortalData } from "../context/PortalDataContext";

const STATES = [
  "Telangana",
  "Andhra Pradesh",
  "Tamil Nadu",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Rajasthan",
  "Delhi",
  "Uttar Pradesh",
  "West Bengal",
];

const DOMAINS = [
  "Monuments",
  "Culture",
  "Speciality",
  "Foods",
  "Sacred Rivers",
  "Hotels",
];

export default function ExploreAdmin() {
  const {
    exploreData,
    addExploreItem,
    deleteExploreItem,
  } = usePortalData();

  const [form, setForm] = useState({
    state: "Telangana",
    domain: "Monuments",
    title: "",
    image: "",
    description: "",
  });

  const [editingIndex, setEditingIndex] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.title || !form.image)
      return alert("Fill all fields");

    if (editingIndex !== null) {
      // UPDATE
      deleteExploreItem(form.state, form.domain, editingIndex);
      addExploreItem(form);
      setEditingIndex(null);
    } else {
      // ADD
      addExploreItem(form);
    }

    setForm({
      state: "Telangana",
      domain: "Monuments",
      title: "",
      image: "",
      description: "",
    });
  };

  const handleEdit = (state, domain, item, index) => {
    setForm({
      state,
      domain,
      title: item.title,
      image: item.image,
      description: item.description,
    });
    setEditingIndex(index);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Explore Content</h2>

      {/* FORM */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select name="state" value={form.state} onChange={handleChange}>
          {STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select name="domain" value={form.domain} onChange={handleChange}>
          {DOMAINS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <input
          name="title"
          value={form.title}
          placeholder="Title"
          onChange={handleChange}
        />

        <input
          name="image"
          value={form.image}
          placeholder="Image URL"
          onChange={handleChange}
        />

        <input
          name="description"
          value={form.description}
          placeholder="Description"
          onChange={handleChange}
        />

        <button onClick={submit}>
          {editingIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <hr />

      {/* PREVIEW */}
      {exploreData &&
        Object.entries(exploreData).map(([state, domains]) =>
          Object.entries(domains || {}).map(([domain, items]) => {

            if (!Array.isArray(items)) return null;

            return (
              <div key={state + domain}>
                <h3>{state} – {domain}</h3>

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {items.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        width: "220px",
                        border: "1px solid #ccc",
                        padding: "10px",
                        borderRadius: "10px",
                        background: "#fff"
                      }}
                    >
                      <img
                        src={item.image}
                        alt=""
                        style={{
                          width: "100%",
                          height: "120px",
                          objectFit: "cover",
                        }}
                      />

                      <h4>{item.title}</h4>

                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          style={{
                            background: "#2563eb",
                            color: "white",
                            border: "none",
                            padding: "6px 10px",
                            borderRadius: "6px",
                            cursor: "pointer"
                          }}
                          onClick={() =>
                            handleEdit(state, domain, item, i)
                          }
                        >
                          Edit
                        </button>

                        <button
                          style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "6px 10px",
                            borderRadius: "6px",
                            cursor: "pointer"
                          }}
                          onClick={() =>
                            deleteExploreItem(state, domain, i)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
    </div>
  );
}