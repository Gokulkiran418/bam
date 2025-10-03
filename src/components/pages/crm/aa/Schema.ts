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
        grid: { md: 3 },
        input: {
            name: 'hearAboutUs',
            control: control
        },
        label: 'Como se entero de nosotros',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'name',
            control: control
        },
        label: 'Nombre',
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
            name: 'phone2',
            control: control
        },
        label: 'Teléfono 2',
    },
    {
        type: 'input',
        grid: { md: 4},
        input: {
            name: 'email',
            control: control
        },
        label: 'Correo Electrónico',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'birthDate',
            control: control,
            type: "date" 
        },
        label: 'Fecha de nacimiento',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'address',
            control: control
        },
        label: 'Dirección',
    },
    {
        type: 'divider'
    },
    {
        type: 'title',
        label: 'Pasajero'
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerName',
            control: control
        },
        label: 'Nombre',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerBirthdate',
            control: control,
            type:"date" 
        },
        label: 'Fecha de nacimiento',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerAddress',
            control: control
        },
        label: 'Dirección',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerEmail',
            control: control
        },
        label: 'Correo Electrónico',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerPhone',
            control: control
        },
        label: 'Teléfono',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'passengerInjuredParts',
            control: control
        },
        label: 'Partes Lastimadas',
    },
    {
        type: 'divider'
    },
    {
        type: 'title',
        label: 'Contacto de emergencia'
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'emergencyContactName',
            control: control
        },
        label: 'Nombre',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'emergencyContactPhone',
            control: control
        },
        label: 'Teléfono',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'emergencyContactEmail',
            control: control
        },
        label: 'Correo Electrónico',
    },
    {
        type: 'divider'
    },
    {
        type: 'title',
        label: 'Datos del carro'
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'carBrand',
            control: control
        },
        label: 'Marca del carro',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'carModel',
            control: control
        },
        label: 'Modelo del correo',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'carYear',
            control: control
        },
        label: 'Año del carro',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'plates',
            control: control
        },
        label: 'Placas',
    },
    {
        type: 'input',
        grid: { md: 6 },
        input: {
            name: 'insurance',
            control: control
        },
        label: 'Aseguranza',
    },
    {
        type: 'input',
        grid: { md: 6 },
        input: {
            name: 'repairCost',
            control: control
        },
        label: 'Cuantos son los gastos de reparación',
    },
    {
        type: 'divider'
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'culpritName',
            control: control
        },
        label: 'Nombre del Culpable',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'culpritInsurance',
            control: control
        },
        label: 'Aseguranza del Culpable',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'dateAccident',
            control: control,
            type:"datetime-local" 
        },
        label: 'Fecha y hora del accidente',
    },
    {
        type: 'input',
        grid: { md: 8 },
        input: {
            name: 'streetAccidentOcurred',
            control: control
        },
        label: 'Calle donde ocurrió el accidente',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'cityAccidentOcurred',
            control: control
        },
        label: 'ciudad donde ocurrió el accidente',
    },
    {
        type: 'input',
        grid: { md: 12 },
        input: {
            name: 'accidentDescription',
            control: control
        },
        label: 'Describe de manera clara com paso',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'streetClient',
            control: control
        },
        label: 'Calle donde estaba el cliente',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'streetCulprit',
            control: control
        },
        label: 'Calle donde estaba el culpable',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'injuredParts',
            control: control
        },
        label: 'Partes lastimadas',
    },
    {
        type: 'switch',
        grid: { md: 4 },
        input: {
            name: 'policeReport',
            control: control,
            value: false
        },
        label: 'Tiene reporte de policía',
    },
    {
        type: 'switch',
        grid: { md: 4 },
        input: {
            name: 'ambulanceArrived',
            control: control
        },
        label: 'Llego la ambulancia',
    },
    {
        type: 'switch',
        grid: { md: 4 },
        input: {
            name: 'goToDoctor',
            control: control
        },
        label: 'Fue el doctor',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'firstDate',
            control: control,
            type: "date"
        },
        label: 'Primera cita',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'lastDate',
            control: control,
            type: "date"
        },
        label: 'Ultima cita',
    },
    {
        type: 'input',
        grid: { md: 6},
        input: {
            name: 'schedule',
            control: control
        },
        label: 'Horario en que le pueden llamar y que dia descansa',
    },
    {
        type: 'switch',
        grid: { md: 3 },
        input: {
            name: 'hasLawyer',
            control: control,
            value: false
        },
        label: 'Tiene abogado',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'nameLawyer',
            control: control
        },
        label: 'Nombre',
    },
    {
        type: 'input',
        grid: { md: 3 },
        input: {
            name: 'timeLawyer',
            control: control
        },
        label: 'Cuanto tiempo tiene',
    },
    {
        type: 'file',
        grid: { md: 3 },
        input: {
            name: 'postedFile',
            control: control
        },
        label: 'Adjuntar Archivo',
    },
    {
        type: 'input',
        grid: { md: 12 },
        input: {
            name: 'comments',
            control: control
        },
        label: 'Comentarios',
    },
    {
        type: 'divider'
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'claimLawyer',
            control: control
        },
        label: 'Abogado que tomo el reclamo',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'consulted',
            control: control
        },
        label: 'Consultado con',
    },
    {
        type: 'input',
        grid: { md: 4 },
        input: {
            name: 'signed',
            control: control
        },
        label: 'Firmo',
    },
];
export default Schema;