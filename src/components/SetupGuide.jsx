import attendeeIcon from "../assets/icons/attendee.svg";
import plusIcon from "../assets/icons/plus.svg";
import arrowIcon from "../assets/icons/arrow.svg";

const registrationCards = [
  "Attendee Registration",
  "Attendee Registration",
  "Attendee Registration",
];

function SetupGuide() {
  return (
    <section className="setup-guide">
      <div className="setup-guide__intro">
        <h2>Event setup guide</h2>
        <p>
          See the available list of modules below. We suggest that you start
          with the attendee module.
        </p>
      </div>
    <div className="setup-guide__module-heading">
        <img
            className="setup-guide__module-icon"
            src={attendeeIcon}
            alt=""
            aria-hidden="true"
        />

        <h3>Attendee</h3>
     </div>

      <section className="setup-step">
        <p className="setup-step__label">
          <strong>Step 1:</strong> Base settings.
        </p>

        <div className="setup-step__base-card">
          <strong>General</strong>
          <strong>Title</strong>
          <strong>Title</strong>
        </div>
      </section>

      <section className="setup-step">
        <p className="setup-step__label">
          <strong>Step 2:</strong> Build registration workflows.
        </p>

        <div className="registration-grid">
          {registrationCards.map((title, index) => (
            <article className="registration-card" key={`${title}-${index}`}>
              <strong>{title}</strong>
            </article>
          ))}

            <button
                className="registration-card registration-card--add"
                type="button"
            >
                <img
                    className="registration-card__plus-icon"
                    src={plusIcon}
                    alt=""
                    aria-hidden="true"
                />
                <span>Add Registration Workflow</span>
            </button>

            <article className="registration-card registration-card--staff">
                <div className="registration-card__header">
                    <img
                    className="registration-card__arrow-icon"
                    src={arrowIcon}
                    alt=""
                    aria-hidden="true"
                    />

                    <strong>Staff</strong>
                </div>

                <p>
                    Description that explains the value of this tool and how it can
                    be used to accomplish your event goals.
                </p>
            </article>
                        <article className="registration-card registration-card--staff">
                <div className="registration-card__header">
                    <img
                    className="registration-card__arrow-icon"
                    src={arrowIcon}
                    alt=""
                    aria-hidden="true"
                    />

                    <strong>Staff</strong>
                </div>

                <p>
                    Description that explains the value of this tool and how it can
                    be used to accomplish your event goals.
                </p>
            </article>
        </div>
      </section>

      <section className="setup-step">
        <p className="setup-step__label">
          <strong>Step 3:</strong> Design post-registration experiences.
        </p>

        <article className="registration-card registration-card--portal">
        <div className="registration-card__header">
            <img
            className="registration-card__arrow-icon"
            src={arrowIcon}
            alt=""
            aria-hidden="true"
            />

            <strong>Attendee Portal</strong>
        </div>
        </article>
      </section>
    </section>
  );
}

export default SetupGuide;