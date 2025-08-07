import { authClient } from "@/lib/auth-client";
import { Icons } from "./Icons";
import { useRouter } from "next/navigation";

const LogoutButton = () => {
  const router = useRouter();
  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };
  return (
    <div onClick={handleLogout} className="flex items-center justify-between cursor-pointer">
      <Icons.logout />
      Logout
    </div>
  );
};

export default LogoutButton;
