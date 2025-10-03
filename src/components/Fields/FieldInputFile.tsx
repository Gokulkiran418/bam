import { Control, Controller } from "react-hook-form";
import SoftInput, {ISoftInputPros} from "../SoftInput";

interface FieldInputProps extends ISoftInputPros {
    control: any;
    multiple?: boolean;
    [key: string]: any;
}

const FieldInput = ({control, name, multiple, ...rest}: FieldInputProps) => {

    return (
        <Controller 
            name={name}
            control={control}
            render={ 
                ({field: { value, onChange }})=>(
                    <SoftInput 
                        {...rest}
                        multiple={multiple}
                        type="file"
                        onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{ onChange(e.target.files)}}
                    />
                )
            }
        />
    )
}
export default FieldInput;