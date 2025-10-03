import { FieldInputProps } from "@/components/Fields/FieldInput"
import { FieldSwitchProps } from "@/components/Fields/FieldSwitch"

interface SchemaProps {
    type: "input" | "title" | "divider" | "switch" | "file",
    grid?: { md: number },
    input?: FieldInputProps | FieldSwitchProps,
    label?: string
}
const Schema = (control: any): SchemaProps[] => [
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "first",
            "control": control
        },
        "label": "First Name"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "last",
            "control": control
        },
        "label": "Last Name"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "fullName",
            "control": control
        },
        "label": "full name"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "email",
            "control": control
        },
        "label": "Email"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "phone",
            "control": control
        },
        "label": "Home Phone"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "mobile",
            "control": control
        },
        "label": "Mobile Phone"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "address",
            "control": control
        },
        "label": "Address"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "city",
            "control": control
        },
        "label": "City"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "state",
            "control": control
        },
        "label": "State"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "postalCode",
            "control": control
        },
        "label": "Postal Code"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "incidentDate",
            "control": control,
            type:'date'
        },
        "label": "Date of Accident"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "didYouObtainTheOtherPartysDriversLicenseAndInsuranceInformation",
            "control": control
        },
        "label": "Accident Description"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "whosFaultWasTheAccident",
            "control": control
        },
        "label": "Injury Information"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "summary",
            "control": control
        },
        "label": "Summary"
    },
    {
        "type": "input",
        "grid": { "md": 4 },
        "input": {
            "name": "caseType",
            "control": control
        },
        "label": "Summary"
    }
]
export default Schema;