import { Control, Controller } from "react-hook-form";
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';
import React from "react";
interface FieldCheckboxProps extends CheckboxProps {
    control: any;
    defaultValue?: any;
    checked?: boolean;
}

const FieldCheckbox = ({control, name, defaultValue="", checked: checkedComponent,  ...rest}: FieldCheckboxProps) => {
    const [ fieldChecked, setChecked ] = React.useState<boolean>(checkedComponent==undefined? false:checkedComponent);
    return (
        <Controller 
            name={name!}
            control={control}
            defaultValue={fieldChecked==true ? rest.value: defaultValue}
            render={ 
                ({field: { value, onChange }})=>(
                    <Checkbox 
                        {...rest} 
                        value={value}
                        checked={fieldChecked}
                        onChange={
                            (e:React.ChangeEvent<HTMLInputElement>, checked: boolean)=>{                                
                                onChange(checked==true ? rest.value:defaultValue);
                                setChecked(checked);
                            }
                        }
                    />
                )
            }
        />
    )
}
export default FieldCheckbox;