import { useMutation } from "@tanstack/react-query";
import { signup as signupApi, type SignupProps } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { mutate: signup, isPending } = useMutation({
    mutationFn: ({ fullName, email, password }: SignupProps) =>
      signupApi({ fullName, email, password }),

    onSuccess: () => {
      toast.success(
        "Account successfuly created! Please verify the new account from the user's email address",
      );
    },

    onError: (err) => {
      console.log(err);
      toast.error("Issue: " + err.message);
    },
  });

  return { signup, isPending };
}
