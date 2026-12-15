import Roles from "@/public/roles.json";

export default function ResumeItem(props: { id: number }) {
  const role = Roles.Roles[props.id - 1];

  let title = role.title;
  let location = role.location;
  let timespan = role.timespan;
  let link = role.link ? role.link : "";

  let bullets = null;
  if (role.bullets != null && role.bullets.length > 0) {
    bullets = role.bullets.map((bullet) => {
      return (
        <li key={bullet.id} className="resume-list-item">
          {bullet.text}
        </li>
      );
    });
  }

  let locationElement = role.link ? (
    <h5>
      <a href={role.link}>{role.location}</a>
    </h5>
  ) : (
    <h5>{role.location}</h5>
  );

  return (
    <li>
      <h4>{title}</h4>
      {locationElement}
      <h6>{timespan}</h6>
      {bullets != null} <ul>{bullets}</ul>
    </li>
  );
}
