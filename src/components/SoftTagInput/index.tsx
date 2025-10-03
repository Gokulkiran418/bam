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


// prop-types is a library for typechecking of props


// Custom styles for SoftTagInput
import SoftTagInputRoot from "@/components/SoftTagInput/SoftTagInputRoot";
interface ISoftTagInputProps {
  size?: "medium" | "large";
  error?: boolean;
  success?: boolean;
  [key: string]: any;

}
const SoftTagInput = ({ size = "medium", error = false, success = false, ref, ...rest }: ISoftTagInputProps) => (
  <SoftTagInputRoot ownerState={{ size, error, success }} ref={ref}>
    <></>
  </SoftTagInputRoot>
);


export default SoftTagInput;
