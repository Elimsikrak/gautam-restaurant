import RoleLoginScreen, {
  RoleLoginScreenRole,
} from "../components/RoleLoginScreen";

interface AdminLoginProps {
  onLoginSuccess?: (username: string) => void;
  onRoleSelectionPress?: () => void;
}

export default function LoginAdmin({
  onLoginSuccess,
  onRoleSelectionPress,
}: AdminLoginProps) {
  return (
    <RoleLoginScreen
      role={"Admin" as RoleLoginScreenRole}
      onLoginSuccess={onLoginSuccess}
      onRoleSelectionPress={onRoleSelectionPress}
      dashboardPath={"/Admin/dashboard"}
    />
  );
}
