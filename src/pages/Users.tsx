import SignupForm from "../features/authentication/SignupForm";

function NewUsers() {
  return (
    <>
      <h1 className="text-3xl font-semibold leading-snug">Create a new user</h1>
      <SignupForm />
    </>
  );
}

export default NewUsers;
