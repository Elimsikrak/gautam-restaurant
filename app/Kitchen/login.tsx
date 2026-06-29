import RoleLoginScreen, {
  RoleLoginScreenRole,
} from "../components/RoleLoginScreen";

interface KitchenLoginProps {
  onLoginSuccess?: (username: string) => void;
  onRoleSelectionPress?: () => void;
}

export default function KitchenLogin({
  onLoginSuccess,
  onRoleSelectionPress,
}: KitchenLoginProps) {
  return (
    <RoleLoginScreen
      role={"Kitchen" as RoleLoginScreenRole}
      onLoginSuccess={onLoginSuccess}
      onRoleSelectionPress={onRoleSelectionPress}
    />
  );
}
