import { useState } from "react";

const emptyForm = { name: "", specialty: "", weight: "", medal: "", image: "", greased: false };

function HogForm({ onAddHog }) {
  const [form, setForm] = useState(emptyForm);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    onAddHog(form);
    setForm(emptyForm);
  }

  return (
    <form className="ui form" onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <h2>Add a hog</h2>
      <div className="two fields">
        <div className="field">
          <label htmlFor="name">Name:</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="specialty">Specialty:</label>
          <input id="specialty" name="specialty" value={form.specialty} onChange={handleChange} />
        </div>
      </div>
      <div className="two fields">
        <div className="field">
          <label htmlFor="weight">Weight:</label>
          <input id="weight" name="weight" type="number" step="any" value={form.weight} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="medal">Highest Medal Achieved:</label>
          <input id="medal" name="medal" value={form.medal} onChange={handleChange} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="image">Image:</label>
        <input id="image" name="image" value={form.image} onChange={handleChange} />
      </div>
      <div className="field">
        <div className="ui checkbox">
          <input id="greased" name="greased" type="checkbox" checked={form.greased} onChange={handleChange} />
          <label htmlFor="greased">Greased?</label>
        </div>
      </div>
      <button className="ui primary button" type="submit">Add Hog</button>
    </form>
  );
}

export default HogForm;
