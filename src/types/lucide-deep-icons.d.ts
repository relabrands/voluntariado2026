declare module "lucide-react/dist/esm/icons/*.js" {
  import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

  interface LucideIconProps extends SVGProps<SVGSVGElement> {
    size?: string | number;
    absoluteStrokeWidth?: boolean;
  }

  const Icon: ForwardRefExoticComponent<
    Omit<LucideIconProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  export default Icon;
}
