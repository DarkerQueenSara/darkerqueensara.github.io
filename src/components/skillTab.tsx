export default function SkillTab(props: { skills: string[] }) {
  const skills = props.skills.sort().map((skill, index) => {
    return (
      <li key={index} className="skill-tag">
        {skill}
      </li>
    );
  });

  return <ul className="skill-list">{skills}</ul>;
}
