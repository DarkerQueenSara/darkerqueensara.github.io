export default function SkillTab(props: { skills: string[] }) {
  const skills = props.skills.sort((a, b) => a.localeCompare(b, 'en', {'sensitivity': 'base'})).map((skill, index) => {
    return (
      <li key={index} className="skill-tag">
        {skill}
      </li>
    );
  });

  return <ul className="skill-list">{skills}</ul>;
}
