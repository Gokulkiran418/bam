'use client';
import SoftButtonRoot from './SoftButtonRoot';
interface ISoftButtonProps {
  size?: "small" | "medium" | "large";
  variant?: "text" | "contained" | "outlined" | "gradient";
  color?: "white" | "primary" | "secondary" | "info" | "success" | "warning" | "error" | "light" | "dark";
  circular?: boolean;
  iconOnly?: boolean;
  children: React.ReactNode;
  [x: string]: any;
}
const SoftButton = ({ size = "medium", variant = "contained", color = "white", circular = false, iconOnly = false, ref, children, ...rest }: ISoftButtonProps) => {
  return (
    <SoftButtonRoot
      {...rest}
      ref={ref}
      color="primary"
      variant={variant === "gradient" ? "contained" : variant}
      size={size}
      ownerState={{ color, variant, size, circular, iconOnly }}
    >
      {children}
    </SoftButtonRoot>
  );

}
export default SoftButton;
