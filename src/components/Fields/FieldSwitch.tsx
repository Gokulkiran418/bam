import { Control, Controller } from "react-hook-form";
import Switch, {SwitchProps} from "@mui/material/Switch";
export interface FieldSwitchProps extends SwitchProps {
    control: any;
}

const FieldSwitch = ({control, name, ...rest}: FieldSwitchProps) => {

    return (
        <Controller 
            name={name!}
            control={control}
            defaultValue={rest.value ?? false}
            render={ 
                ({field: { value, onChange }})=>(
                    <Switch 
                        {...rest} 
                        value={value}
                        checked={value}
                        onChange={
                            (e:React.ChangeEvent<HTMLInputElement>, checked: boolean)=>{
                                onChange(checked)
                            }
                        }
                    />
                )
            }
        />
    )
}
export default FieldSwitch;