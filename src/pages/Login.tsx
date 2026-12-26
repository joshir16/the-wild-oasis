import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";

function Login() {
  return (
    <div className="min-h-screen grid grid-cols-[480px] justify-center content-center gap-8 bg-(--color-grey-50)">
      <Logo />
      <h3 className="text-3xl font-semibold text-center">
        Login in to you account
      </h3>
      <LoginForm />
    </div>
  );
}

export default Login;
