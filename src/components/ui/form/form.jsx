import styles from "./form.module.css";
import { useContext } from "react";
import { ContextProvider } from "../../../context/context";
import { locations } from "../../../data/screens/locations";
import { lessons } from "../../../data/screens/lessons";
import { Caption, Subheader } from "../typography/typography";
import { Button } from "../button/button";

export function Form() {
  const { selectedLocation, selectedLesson } = useContext(ContextProvider);

  const onSubmit = (e) => {
    e.preventDefault();
    alert("Submitted");
  };

  return (
    <form className={styles.form} onSubmit={(e) => onSubmit(e)}>
      <Subheader>Lesson enquiry</Subheader>
      <div className={styles.container__client}>
        <div className={styles.item}>
          <Caption>Full name</Caption>
          <input
            type="text"
            name="fullname"
            id="fullname"
            placeholder="Your name"
          />
        </div>
        <div className={styles.item}>
          <Caption>Email address</Caption>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@email.com"
          />
        </div>
        <div className={styles.item}>
          <Caption>Phone number</Caption>
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder="Your phone number"
          />
        </div>
        <div className={styles.item}>
          <Caption>Your area</Caption>
          <select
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
          <Caption>Lesson type</Caption>
          <select name="lesson" id="lesson" defaultValue={selectedLesson || ""}>
            {lessons.map((lesson) => (
              <option value={lesson.lesson} key={lesson.lesson}>
                {lesson.lesson}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.item}>
          <Caption>Availability and questions</Caption>
          <textarea
            name="comments"
            id="comments"
            placeholder="Tell us when you are available and anything else we should know."
          ></textarea>
        </div>
      </div>

      <div>
        <Button type="submit">Sumbit enquiry</Button>
      </div>
    </form>
  );
}
