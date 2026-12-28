import { assertNotDemoUser } from "../utils/demoGuard";
import supabase from "./supabase";
import type { UserAttributes } from "@supabase/supabase-js";

export type LoginProps = {
  email: string;
  password: string;
};

export type SignupProps = {
  fullName: string;
  email: string;
  password: string;
};

export async function signup({ fullName, email, password }: SignupProps) {
  await assertNotDemoUser();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function loginApi({ email, password }: LoginProps) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();

  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(error.message);
  }

  return data?.user;
}

export async function logoutApi() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }
}

export type UpdateCurrentUserProps = {
  password?: string;
  fullName?: string;
  avatar?: File | null;
};

export async function updateCurrentUser({
  password,
  fullName,
  avatar,
}: UpdateCurrentUserProps) {
  await assertNotDemoUser();
  // 1. Update password or fullName
  const updateData: UserAttributes = {};
  if (password) updateData.password = password;
  if (fullName) updateData.data = { fullName };

  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) throw new Error(error.message);
  if (!avatar) return data;

  // 2. Upload the avatar image to Supabase Storage
  const fileName = `avatar-${data.user.id}-${Date.now()}`;

  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);

  if (storageError) throw new Error(storageError.message);

  // 3. Update avatar URL in user metadata
  const {
    data: { publicUrl },
  } = supabase.storage.from("avatars").getPublicUrl(fileName);

  const { data: updatedUser, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar: publicUrl,
      },
    });

  if (updateError) throw new Error(updateError.message);

  return updatedUser;
}
