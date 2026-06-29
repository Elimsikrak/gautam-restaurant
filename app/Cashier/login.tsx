import RoleLoginScreen, {
  RoleLoginScreenRole,
} from "../components/RoleLoginScreen";

interface CashierLoginProps {
  onLoginSuccess?: (username: string) => void;
  onRoleSelectionPress?: () => void;
}

export default function CashierLogin({
  onLoginSuccess,
  onRoleSelectionPress,
}: CashierLoginProps) {
  return (
    <RoleLoginScreen
      role={"Cashier" as RoleLoginScreenRole}
      onLoginSuccess={onLoginSuccess}
      onRoleSelectionPress={onRoleSelectionPress}
    />
  );
}
