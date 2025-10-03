import { ThemeOptions } from "@mui/material";
import { TypographyOptions, TypographyStyleOptions } from "@mui/material/styles/createTypography";
declare module '@mui/material/styles' {
    // fix the type error when referencing the Theme object in your styled component
    interface Theme {
      //direction?: string;
          functions: {
            boxShadow: Function;
            hexToRgb: Function;
            linearGradient: Function;
            pxToRem: Function;
            rgba: Function;
          };
          boxShadows: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
            xxl: string;
            inset: string;
            navbarBoxShadow: string;
            buttonBoxShadow: {
              main: string;
              stateOf: string;
              stateOfNotHover: string;
            };
            inputBoxShadow: {
              focus: string;
              error: string;
              success: string;
            };
            sliderBoxShadow: {
              thumb: string;
            };
            tabsBoxShadow: {
              indicator: string;
            };
          };
          borders:{
            borderColor: string;
            borderWidth: {
              0: string | number;
              1: string | number;
              2: string | number;
              3: string | number;
              4: string | number;
              5: string | number;
            };
            borderRadius: {
              xs: string | number;
              sm: string  | number;
              md: string  | number;
              lg: string  | number;
              xl: string  | number;
              xxl: string | number;
              section: string | number;
              "50%": string | number;
            };
          };
          palette: {
            mode: string;
            background: {
              default: string,
            },          
            text: {
              primary: string,
              focus: string,
            },
          
            transparent: {
              main: string,
              focus: string
            },
          
            white: {
              main: string;
              focus: string,
            },
          
            black: {
              light: string,
              main: string,
              focus: string,
            },
          
            primary: {
              main: string,
              focus: string,
            },
          
            secondary: {
              main: string,
              focus: string,
            },
          
            info: {
              main: string,
              focus: string,
            },
          
            success: {
              main: string,
              focus: string,
            },
          
            warning: {
              main: string,
              focus: string,
            },
          
            error: {
              main: string,
              focus: string,
            },
          
            light: {
              main: string,
              focus: string,
            },
          
            dark: {
              main: string,
              focus: string,
            },
          
            grey: {
              100: string,
              200: string,
              300: string,
              400: string,
              500: string,
              600: string,
              700: string,
              800: string,
              900: string,
            },
          
            gradients: {
              primary: {
                main: string,
                state: string,
              },
          
              secondary: {
                main: string,
                state: string,
              },
          
              info: {
                main: string,
                state: string,
              },
          
              success: {
                main: string,
                state: string,
              },
          
              warning: {
                main: string,
                state: string,
              },
          
              error: {
                main: string,
                state: string,
              },
          
              light: {
                main: string,
                state: string,
              },
          
              dark: {
                main: string,
                state: string,
              },
            },
          
            socialMediaColors: {
              facebook: {
                main: string,
                dark: string,
              },
          
              twitter: {
                main: string,
                dark: string,
              },
          
              instagram: {
                main: string,
                dark: string,
              },
          
              linkedin: {
                main: string,
                dark: string,
              },
          
              pinterest: {
                main: string,
                dark: string,
              },
          
              youtube: {
                main: string,
                dark: string,
              },
          
              vimeo: {
                main: string,
                dark: string,
              },
          
              slack: {
                main: string,
                dark: string,
              },
          
              dribbble: {
                main: string,
                dark: string,
              },
          
              github: {
                main: string,
                dark: string,
              },
          
              reddit: {
                main: string,
                dark: string,
              },
              tumblr: {
                main: string,
                dark: string,
              },
              whatsapp: {
                main: string,
                dark: string,
              }
            },
          
            alertColors: {
              primary: {
                main: string,
                state: string,
                border: string,
              },
          
              secondary: {
                main: string,
                state: string,
                border: string,
              },
          
              info: {
                main: string,
                state: string,
                border: string,
              },
          
              success: {
                main: string,
                state: string,
                border: string,
              },
          
              warning: {
                main: string,
                state: string,
                border: string,
              },
          
              error: {
                main: string,
                state: string,
                border: string,
              },
          
              light: {
                main: string,
                state: string,
                border: string,
              },
          
              dark: {
                main: string,
                state: string,
                border: string,
              },
            },
          
            badgeColors: {
              primary: {
                background: string,
                text: string,
              },
          
              secondary: {
                background: string,
                text: string,
              },
          
              info: {
                background: string,
                text: string,
              },
          
              success: {
                background: string,
                text: string,
              },
          
              warning: {
                background: string,
                text: string,
              },
          
              error: {
                background: string,
                text: string,
              },
          
              light: {
                background: string,
                text: string,
              },
          
              dark: {
                background: string,
                text: string,
              },
            },
          
            inputColors: {
              borderColor: { main: string, focus: string },
              boxShadow: string,
              error: string,
              success: string,
            },
          
            sliderColors: {
              thumb: { borderColor: string},
            },
          
            circleSliderColors: {
              background: string,
            },
          
            tabs: {
              indicator: { boxShadow: string },
            },
          };
          typography: TypographyOptions & { 
            d1: TypographyStyleOptions, 
            d2: TypographyStyleOptions, 
            d3: TypographyStyleOptions, 
            d4: TypographyStyleOptions, 
            d5:TypographyStyleOptions,
            d6:TypographyStyleOptions, 
            size: {
              xxs: string;
              xs: string;
              sm: string;
              md: string;
              lg: string;
              xl: string;
            }, 
            lineHeight:{
              sm: number;
              md: number;
              lg: number;
            }
          }
          
    }
        // fix the type error when calling `createTheme()` with a custom theme option
        //interface ThemeOptions extends Theme {}
    export function createTheme(options?: Theme, ...args: object[]): Theme;
    //export function useTheme<T = IThemeOptions>(): T;
}
