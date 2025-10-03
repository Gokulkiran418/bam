import { FieldInputProps } from '@/components/Fields/FieldInput';
import { FieldSwitchProps } from '@/components/Fields/FieldSwitch';
interface SchemaProps {
    type: "input"|"title"|"divider"|"switch"|"file",
    grid?: { md: number },
    input?: FieldInputProps | FieldSwitchProps,
    label?: string 
}
const Schema = (control: any): SchemaProps[] => [
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'source',
            control: control
        },
        label: 'Fuente',
    },
    {
        type: 'input',
        grid: { md: 8 },
        input: {
            name: 'compaign',
            control: control
        },
        label: 'Compañía',
    },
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
            name: 'phone',
            control: control
        },
        label: 'Teléfono',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'mobile',
            control: control
        },
        label: 'Celular',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'email',
            control: control
        },
        label: 'Correo Electrónico',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'incidentDate',
            control: control,
            type:'date'
        },
        label: 'Fecha de incidente',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'address',
            control: control
        },
        label: 'Calle',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'address2',
            control: control
        },
        label: 'Ciudad',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'state',
            control: control
        },
        label: 'Estado',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'postalCode',
            control: control
        },
        label: 'Codigo Postal',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'whereDidTheAccidentHappen',
            control: control
        },
        label: 'Descripción del accidente',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'didYouReceiveMedicalTreatment',
            control: control
        },
        label: 'Descripción de la herida',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'summary',
            control: control
        },
        label: 'Detalles adicionales',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'caseType',
            control: control
        },
        label: 'Tipo de caso',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'sourceFirm',
            control: control
        },
        label: 'Fuente de la firma',
    },
    
   
];
export default Schema;