import { AuthPage } from "@/components/auth/AuthPage";
import { authContent } from "@/content/auth-content";

export default function AuthRoute() {
  return <AuthPage content={authContent} />;
}
