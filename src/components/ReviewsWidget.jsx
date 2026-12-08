import { useState } from "react";

export default function ReviewsWidget() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error("Reviews widget demo crash");
  }

  return (
    <section className="reviews-widget">
      <div>
        <h3>Customer reviews</h3>
        <p>This widget is protected by its own Error Boundary.</p>
      </div>
      <label className="crash-toggle">
        <input
          type="checkbox"
          checked={shouldCrash}
          onChange={(event) => setShouldCrash(event.target.checked)}
        />
        Test widget crash
      </label>
    </section>
  );
}
