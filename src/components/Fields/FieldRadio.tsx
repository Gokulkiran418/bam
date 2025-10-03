import { Control, Controller } from "react-hook-form";
import Radio, { RadioProps } from "@mui/material/Radio";
interface FieldSwitchProps extends RadioProps {
  control: any;
}

const FieldRadio = ({ control, name, ...rest }: FieldSwitchProps) => {

  return (
    <Controller
      name={name!}
      control={control}
      defaultValue={rest.value ?? false}
      render={
        ({ field: { value, onChange } }) => (
          <Radio
            {...rest}
            value={value}
            checked={value}
            onChange={
              (e: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
                onChange(checked)
              }
            }
          />
        )
      }
    />
  )
}
export default FieldRadio;
