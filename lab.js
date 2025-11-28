// pages/department.js

export async function getStaticProps() {
  const data = {
    dept: "CSE Department",
    faculty: ["Dr. Kumar", "Prof. Reddy", "Dr. Mehta"],
    email: "cse@kluniversity.in",
    phone: "9876543210"
  };

  return {
    props: { data }
  };
}

export default function Department({ data }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>{data.dept}</h1>

      <h2>Faculty</h2>
      <ul>
        {data.faculty.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>

      <h2>Contact</h2>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
    </div>
  );
}
