import UpdatePasswordForm from "../features/authentication/UpdatePasswordForm";
import UpdateUserDataForm from "../features/authentication/UpdateUserDataForm";

function Account() {
  return (
    <>
      <h1 className="text-3xl font-semibold leading-snug">
        Update your account
      </h1>

      <div>
        <h3 className="text-xl font-medium leading-snug">Update user data</h3>
        <UpdateUserDataForm />
      </div>

      <div>
        <h3 className="text-xl font-medium leading-snug">Update password</h3>
        <UpdatePasswordForm />
      </div>
    </>
  );
}

export default Account;
