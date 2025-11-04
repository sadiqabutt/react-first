
// import React, { useState } from 'react'

// import './App.css'
// const App = () => {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="main">
//       <div className="card">
//         <h1>Hello World</h1>
//         <p>Welcome to the React application</p>
//         <button className="btn" onClick={() => setCount(count + 1)}>
//           Click me
//         </button>
//         <p>Count: {count}</p>
//       </div>
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [showForm, setShowForm] = useState(false);
  const [count, setCount] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "" });

  // Counter Button
  const handleCount = () => {
    const newCount = count + 1;
    setCount(newCount);
    console.log(`Counter clicked ${newCount} times`);
    alert(`🔢 Counter clicked ${newCount} times`);
  };

  // Toggle Form Button
  const toggleForm = () => {
    setShowForm(!showForm);
    console.log(showForm ? "Form hidden" : "Form displayed");
  };

  // Input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Form Data Saved:", formData);
    alert(`🎉 Data saved successfully!\nName: ${formData.name}\nEmail: ${formData.email}`);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="main">
      <div className="card">
        <h1>Dialog Box</h1>
        <p>Welcome to the React Application</p>

        <div className="buttons">
          <button className="btn" onClick={handleCount}>Increase Counter</button>
          <button className="btn toggle" onClick={toggleForm}>
            {showForm ? "Hide Form" : "Show Form"}
          </button>
        </div>

        <p className="counter">Counter Value: {count}</p>

        {showForm && (
          <form className="form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn save">Save</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default App;
