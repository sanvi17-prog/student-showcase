/**
 * Displays an individual student's profile.
 *
 * @param {Object} props
 * @param {string} props.name - Student's name
 * @param {string} props.course - Student's course
 * @param {string} props.year - Student's academic year
 * @param {string} props.email - Student's email
 * @param {string[]} props.skills - Student's skills
 * @param {string[]} props.interests - Student's interests
 * @param {string} props.about - Student's introduction
 */
function StudentCard({
  name,
  course,
  year,
  email,
  skills,
  interests,
  about,
}) {
  // Your existing JSX
}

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