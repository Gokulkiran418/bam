// @mui material components
import { createTheme } from "@mui/material";
import { Theme } from "@mui/material/styles";
// Soft UI Dashboard PRO React base styles
import colors from "@/assets/theme/base/colors";
import darkColors from "@/assets/theme/base/darkColors";
import breakpoints from "@/assets/theme/base/breakpoints";
import typography from "@/assets/theme/base/typography";
import boxShadows from "@/assets/theme/base/boxShadows";
import borders from "@/assets/theme/base/borders";
import darkBorders from "@/assets/theme/base/darkBoders";
import globals from "@/assets/theme/base/globals";

// Soft UI Dashboard PRO React helper functions
import boxShadow from "@/assets/theme/functions/boxShadow";
import hexToRgb from "@/assets/theme/functions/hexToRgb";
import linearGradient from "@/assets/theme/functions/linearGradient";
import pxToRem from "@/assets/theme/functions/pxToRem";
import rgba from "@/assets/theme/functions/rgba";

// Soft UI Dashboard PRO React components base styles for @mui material components
import sidenav from "@/assets/theme/components/sidenav";
import list from "@/assets/theme/components//list";
import listItem from "@/assets/theme/components/list/listItem";
import listItemText from "@/assets/theme/components/list/listItemText";
import card from "@/assets/theme/components/card";
import cardDark from "@/assets/theme/components/card/dark";
import cardMedia from "@/assets/theme/components/card/cardMedia";
import cardContent from "@/assets/theme/components/card/cardContent";
import button from "@/assets/theme/components/button";
import iconButton from "@/assets/theme/components/iconButton";
import inputBase from "@/assets/theme/components/form/inputBase";
import darkInputBase from "@/assets/theme/components/form/darkInputBase";
import menu from "@/assets/theme/components/menu";
import menuItem from "@/assets/theme/components/menu/menuItem";
import switchButton from "@/assets/theme/components/form/switchButton";
import divider from "@/assets/theme/components/divider";
import tableContainer from "@/assets/theme/components/table/tableContainer";
import tableHead from "@/assets/theme/components/table/tableHead";
import tableCell from "@/assets/theme/components/table/tableCell";
import linearProgress from "@/assets/theme/components/linearProgress";
import breadcrumbs from "@/assets/theme/components/breadcrumbs";
import slider from "@/assets/theme/components/slider";
import avatar from "@/assets/theme/components/avatar";
import tooltip from "@/assets/theme/components/tooltip";
import appBar from "@/assets/theme/components/appBar";
import tabs from "@/assets/theme/components/tabs";
import dartkTabs from "@/assets/theme/components/tabs/dark";
import tab from "@/assets/theme/components/tabs/tab";
import stepper from "@/assets/theme/components/stepper";
import step from "@/assets/theme/components/stepper/step";
import stepConnector from "@/assets/theme/components/stepper/stepConnector";
import stepLabel from "@/assets/theme/components/stepper/stepLabel";
import stepIcon from "@/assets/theme/components/stepper/stepIcon";
import select from "@/assets/theme/components/form/select";
import formControlLabel from "@/assets/theme/components/form/formControlLabel";
import formLabel from "@/assets/theme/components/form/formLabel";
import checkbox from "@/assets/theme/components/form/checkbox";
import radio from "@/assets/theme/components/form/radio";
import autocomplete from "@/assets/theme/components/form/autocomplete";
import input from "@/assets/theme/components/form/input";
import flatpickr from "@/assets/theme/components/flatpickr";
import swal from "@/assets/theme/components/swal";
import container from "@/assets/theme/components/container";
import popover from "@/assets/theme/components/popover";
import buttonBase from "@/assets/theme/components/buttonBase";
import icon from "@/assets/theme/components/icon";
import svgIcon from "@/assets/theme/components/svgIcon";
import link from "@/assets/theme/components/link";
import dialog from "@/assets/theme/components/dialog";
import dialogTitle from "@/assets/theme/components/dialog/dialogTitle";
import dialogContent from "@/assets/theme/components/dialog/dialogContent";
import dialogContentText from "@/assets/theme/components/dialog/dialogContentText";
import dialogActions from "@/assets/theme/components/dialog/dialogActions";

const theme = {
  breakpoints: { ...breakpoints as any },
  palette: { ...colors as any },
  typography: { ...typography },
  boxShadows: { ...boxShadows as any },
  borders: { ...borders as any},
  functions: {
    boxShadow,
    hexToRgb,
    linearGradient,
    pxToRem,
    rgba,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ...globals,
        ...flatpickr,
        ...swal,
        ...container,
      },
    },
    MuiDrawer: { ...sidenav },
    MuiList: { ...list },
    MuiListItem: { ...listItem },
    MuiListItemText: { ...listItemText },
    MuiCard: { ...card as any },
    MuiCardMedia: { ...cardMedia },
    MuiCardContent: { ...cardContent },
    MuiButton: { ...button as any},
    MuiIconButton: { ...iconButton },
    MuiInputBase: { ...inputBase as any},
    MuiMenu: { ...menu as any },
    MuiMenuItem: { ...menuItem },
    MuiSwitch: { ...switchButton },
    MuiDivider: { ...divider },
    MuiTableContainer: { ...tableContainer },
    MuiTableHead: { ...tableHead },
    MuiTableCell: { ...tableCell(false) },
    MuiLinearProgress: { ...linearProgress as any },
    MuiBreadcrumbs: { ...breadcrumbs },
    MuiSlider: { ...slider as any },
    MuiAvatar: { ...avatar },
    MuiTooltip: { ...tooltip as any},
    MuiAppBar: { ...appBar as any },
    MuiTabs: { ...tabs as any},
    MuiTab: { ...tab as any},
    MuiStepper: { ...stepper },
    MuiStep: { ...step },
    MuiStepConnector: { ...stepConnector },
    MuiStepLabel: { ...stepLabel },
    MuiStepIcon: { ...stepIcon },
    MuiSelect: { ...select },
    MuiFormControlLabel: { ...formControlLabel },
    MuiFormLabel: { ...formLabel },
    MuiCheckbox: { ...checkbox },
    MuiRadio: { ...radio },
    MuiAutocomplete: { ...autocomplete as any},
    MuiInput: { ...input },
    MuiOutlinedInput: { ...input },
    MuiFilledInput: { ...input },
    MuiPopover: { ...popover },
    MuiButtonBase: { ...buttonBase },
    MuiIcon: { ...icon as any},
    MuiSvgIcon: { ...svgIcon as any},
    MuiLink: { ...link as any},
    MuiDialog: { ...dialog },
    MuiDialogTitle: { ...dialogTitle },
    MuiDialogContent: { ...dialogContent },
    MuiDialogContentText: { ...dialogContentText },
    MuiDialogActions: { ...dialogActions },
  },
};
const CustomTheme =  (darkMode: boolean) => createTheme(
  {
    ...theme,
    palette: darkMode ? { ...darkColors as any } : { ...colors as any},
    borders: darkMode ? { ...darkBorders as any } : { ...borders as any },
    components: {
      ...theme.components,
      MuiCard: darkMode? { ...cardDark as any} : { ...card as any },
      MuiTableContainer: darkMode? { ...cardDark as any} :  { ...card as any },
      MuiInputBase: darkMode ? { ...darkInputBase  } : { ...inputBase },
      MuiTabs: darkMode ? { ...dartkTabs as any} : { ...tabs as any },
      MuiTableCell: { ...tableCell(darkMode) },
    }
  } as any
);
export default CustomTheme;
