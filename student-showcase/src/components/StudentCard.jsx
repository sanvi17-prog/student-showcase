function StudentCard({
  name,
  course,
  year,
  email,
  skills,
  interests,
  about,
}) {
  return (
    <div className="student-card">
      <div className="avatar">
        {name.charAt(0)}
      </div>

      <h2>{name}</h2>
      <p className="course">{course}</p>
      <p>{year}</p>
      <p className="email">{email}</p>

      <div className="student-info">
        <p className="about">{about}</p>

        <h4>Skills</h4>
        <p>{skills.join(" • ")}</p>

        <h4>Interests</h4>
        <p>{interests.join(" • ")}</p>
      </div>
    </div>
  );
}

export default StudentCard;