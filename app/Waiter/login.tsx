import RoleLoginScreen, {
  RoleLoginScreenRole,
} from "../components/RoleLoginScreen";

interface WaiterLoginProps {
  onLoginSuccess?: (username: string) => void;
  onRoleSelectionPress?: () => void;
}

export default function WaiterLogin({
  onLoginSuccess,
  onRoleSelectionPress,
}: WaiterLoginProps) {
  return (
    <RoleLoginScreen
      role={"Waiter" as RoleLoginScreenRole}
      onLoginSuccess={onLoginSuccess}
      onRoleSelectionPress={onRoleSelectionPress}
    />
  );
}
