/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.2
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/
// Custom styles for SoftInput
import SoftInputRoot from "@/components/SoftInput/SoftInputRoot";
import SoftInputWithIconRoot from "@/components/SoftInput/SoftInputWithIconRoot";
import SoftInputIconBoxRoot from "@/components/SoftInput/SoftInputIconBoxRoot";
import SoftInputIconRoot from "@/components/SoftInput/SoftInputIconRoot";

// Soft UI Dashboard PRO React contexts
//import { useSoftUIController } from "context";
import useSoftUIStore from "@/store/softUIStore";
import SoftInputFileRoot from "./SoftInputFileRoot";
export interface ISoftInputPros {
  size?: "small" | "medium" | "large";
  icon?: {
    component: React.ReactNode | boolean;
    direction: "none" | "left" | "right";
  },
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  [key: string]: any;
}
const SoftInput = ({ size = "medium", icon = { component: false, direction: "none" }, error = false, success = false, disabled = false,  ref, ...rest }: ISoftInputPros) => {
  let template;
  //const [controller] = useSoftUIController();
  const sofUIStore = useSoftUIStore();
  const { direction } = sofUIStore;
  const iconDirection = icon.direction;
  if({...rest}.multiple==true){    
    template = (
      <SoftInputFileRoot {...rest}  ownerState={{ size, error, success, disabled }} ref={ref} />
    );
  }
  else if (icon.component && icon.direction === "left") {
    template = (
      <SoftInputWithIconRoot ownerState={{ error, success, disabled }} ref={ref}>
        <SoftInputIconBoxRoot ownerState={{ size }}>
          <SoftInputIconRoot fontSize="small" ownerState={{ size }}>
            {icon.component}
          </SoftInputIconRoot>
        </SoftInputIconBoxRoot>
        <SoftInputRoot
          {...rest}
          ownerState={{ size, error, success, iconDirection, direction, disabled }}          
        />
      </SoftInputWithIconRoot>
    );
  } else if (icon.component && icon.direction === "right") {
    template = (
      <SoftInputWithIconRoot ownerState={{ error, success, disabled }} ref={ref}>
        <SoftInputRoot
          {...rest}
          ownerState={{ size, error, success, iconDirection, direction, disabled }}
        />
        <SoftInputIconBoxRoot ownerState={{ size }}>
          <SoftInputIconRoot fontSize="small" ownerState={{ size }}>
            {icon.component}
          </SoftInputIconRoot>
        </SoftInputIconBoxRoot>
      </SoftInputWithIconRoot>
    );
  } else {
    template = (
      <SoftInputRoot {...rest} ownerState={{ size, error, success, disabled }} ref={ref} />
    );
  }

  return template;
}

export default SoftInput;
