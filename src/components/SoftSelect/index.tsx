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

// react-select components
import Select from "react-select";

// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";

// Custom styles for SoftSelect
import styles from "@/components/SoftSelect/styles";
import useSoftUIStore from "@/store/softUIStore";

interface ISoftSelectProps {
  size?: "small" | "medium" | "large";
  error?: boolean;
  success?: boolean;
  [key: string]: any;
}
const SoftSelect = ({ size = "medium", error = false, success = false, ref, menuPosition = "fixed", ...rest }: ISoftSelectProps) => {
  const { darkMode } = useSoftUIStore();
  const { light, grey } = colors;
  //styles(size, error, success)
  return (
    <Select
      {...rest}
      ref={ref}
      styles={styles(size, error, success, darkMode)}
      theme={(theme) => ({
        ...theme,
        colors: {
          ...theme.colors,
          primary25: darkMode? grey[700] : light.main,
          primary: darkMode? grey[700] :light.main,
        },
      })}
      menuPosition={menuPosition}
      menuPlacement="auto"
    />
  );
};

export default SoftSelect;
