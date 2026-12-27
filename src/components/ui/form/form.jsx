import styles from "./form.module.css";
import { useContext, useState } from "react";
import { ContextProvider } from "../../../context/context";
import { locations } from "../../../data/screens/locations";
import { lessons } from "../../../data/screens/lessons";
import { Caption, Subheader } from "../typography/typography";
import { Button } from "../button/button";

export function Form() {
  const [status, setStatus] = useState("idle");
  const { selectedLocation, selectedLesson } = useContext(ContextProvider);

  const onSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      className={styles.form}
      name="lesson-enquiry"
      method="POST"
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="lesson-enquiry" />

      <div hidden>
        <input name="bot-field" autoComplete="off" />
      </div>

      <Subheader>Lesson enquiry</Subheader>
      <div className={styles.container__client}>
        <div className={styles.item}>
          <label htmlFor="fullname">
            <Caption>Full name</Caption>
          </label>
          <input
            required
            type="text"
            name="fullname"
            id="fullname"
            placeholder="Your name"
          />
        </div>
        <div className={styles.item}>
          <label htmlFor="email">
            <Caption>Email address</Caption>
          </label>
          <input
            required
            type="email"
            name="email"
            id="email"
            placeholder="you@email.com"
          />
        </div>
        <div className={styles.item}>
          <label htmlFor="phone">
            <Caption>Phone number</Caption>
          </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder="Your phone number"
          />
        </div>
        <div className={styles.item}>
          <label htmlFor="location">
            <Caption>Your area</Caption>
          </label>
          <select
            required
            name="location"
            id="location"
            defaultValue={selectedLocation || ""}
          >
            {locations.map((loc) => (
              <option value={loc.name} key={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.container__driving}>
        <div className={styles.item}>
          <label htmlFor="lesson">
            <Caption>Lesson type</Caption>
          </label>
          <select
            name="lesson"
            id="lesson"
            defaultValue={selectedLesson || ""}
            required
          >
            {lessons.map((lesson) => (
              <option value={lesson.lesson} key={lesson.lesson}>
                {lesson.lesson}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.item}>
          <label htmlFor="comments">
            <Caption>Availability and questions</Caption>
          </label>
          <textarea
            name="comments"
            id="comments"
            placeholder="Tell us when you are available and anything else we should know."
          ></textarea>
        </div>
      </div>

      <div>
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting..." : "Submit enquiry"}
        </Button>

        <div aria-live="polite">
          {status === "success" && (
            <Caption>
              Thank you! Your enquiry has been submitted successfully.
            </Caption>
          )}

          {status === "error" && (
            <Caption>Unable to submit your enquiry. Please try again.</Caption>
          )}
        </div>
      </div>
    </form>
  );
}
