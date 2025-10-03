import { Control, Controller } from "react-hook-form";
import SoftInput, {ISoftInputPros} from "../SoftInput";

export interface FieldInputProps extends ISoftInputPros {
    control: any;
}

const FieldInput = ({control, name, ...rest}: FieldInputProps) => {

    return (
        <Controller 
            name={name}
            control={control}
            render={ 
                ({field: { value, onChange }})=>(
                    <SoftInput 
                        {...rest} 
                        value={value} 
                        onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{ onChange(e.target.value)}}
                    />
                )
            }
        />
    )
}
export default FieldInput;