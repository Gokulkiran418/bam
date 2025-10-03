import { FieldInputProps } from '@/components/Fields/FieldInput';
import { FieldSwitchProps } from '@/components/Fields/FieldSwitch';
interface SchemaProps {
    type: "input" | "title" | "divider" | "switch" | "file",
    grid?: { md: number },
    input?: FieldInputProps | FieldSwitchProps,
    label?: string
}
const Schema = (control: any): SchemaProps[] => [
    {
        type: 'input',
        grid: { md: 6 },
        input: {
            name: 'first',
            control: control
        },
        label: 'Nombre',
    },
    {
        type: 'input',
        grid: { md: 6 },
        input: {
            name: 'last',
            control: control
        },
        label: 'Apellidos',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'email',
            control: control
        },
        label: 'correo electrónico',
    },
    {
        type: 'input',
        grid: { md: 6 },
        input: {
            name: 'summary',
            control: control
        },
        label: 'Descripcion',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'operatorName',
            control: control
        },
        label: 'Operador',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'phone',
            control: control
        },
        label: 'Phone Number',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'caseType',
            control: control
        },
        label: 'Case type',
    },
];
export default Schema;