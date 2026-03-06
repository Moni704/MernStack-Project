import { getUser } from "../utils/auth";

const ApplyInstitute = () => {
  const user = getUser();

  return (
    <div>
      <h2>Apply Institute Form</h2>
      <p>Welcome, {user?.name}!</p>
    </div>
  );
};

export default ApplyInstitute;
