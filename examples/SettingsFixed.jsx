import { Activity, useRef, useState } from "react";
import { flushSync } from "react-dom";

export default function Settings() {
  const [tab, setTab] = useState("profile");
  const [values, setValues] = useState({ email: "", card: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const emailRef = useRef(null);
  const cardRef = useRef(null);

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
    setSaved(false);
  }

  function save(event) {
    event.preventDefault();
    const next = {};
    if (!values.email.includes("@")) next.email = "Enter a valid email";
    if (!/^\d{16}$/.test(values.card)) next.card = "Enter 16 digits";
    setErrors(next);

    // Send the user to the first invalid field, whichever tab it is on.
    const first = next.email
      ? { tab: "profile", ref: emailRef }
      : next.card
        ? { tab: "billing", ref: cardRef }
        : null;

    if (first) {
      flushSync(() => setTab(first.tab));
      first.ref.current?.focus();
      return;
    }
    setSaved(true);
  }

  return (
    <form onSubmit={save} noValidate>
      <button type="button" onClick={() => setTab("profile")}>
        Profile
      </button>
      <button type="button" onClick={() => setTab("billing")}>
        Billing
      </button>

      <Activity mode={tab === "profile" ? "visible" : "hidden"}>
        <label>
          Email
          <input
            ref={emailRef}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </label>
        {errors.email && <p role="alert">{errors.email}</p>}
      </Activity>

      <Activity mode={tab === "billing" ? "visible" : "hidden"}>
        <label>
          Card number
          <input
            ref={cardRef}
            value={values.card}
            onChange={(e) => update("card", e.target.value)}
          />
        </label>
        {errors.card && <p role="alert">{errors.card}</p>}
      </Activity>

      <button type="submit">Save</button>
      {saved && <p>Saved</p>}
    </form>
  );
}
