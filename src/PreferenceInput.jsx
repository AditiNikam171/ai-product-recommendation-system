import React, { useState } from "react";

const PreferenceInput = ({ getRecommendation }) => {
  const [preference, setPreference] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    getRecommendation(preference);
  };

  return (
    <div className="input-section">

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Example: phone under 500"
          value={preference}
          onChange={(e) => setPreference(e.target.value)}
        />

        <button type="submit">Recommend</button>

      </form>

    </div>
  );
};

export default PreferenceInput;