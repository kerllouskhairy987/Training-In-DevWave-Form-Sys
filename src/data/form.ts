import type { IFormData } from "../interfaces";

export const FORM_DATA: IFormData[] = [
    {
        label: "Name",
        type: "text",
        name: "name",
        id: "name",
        placeholder: "Enter your name",
        validation: {
            required: true,
            minLength: 3
        }
    },
    {
        label: "Desc",
        type: "text",
        name: "desc",
        id: "desc",
        placeholder: "Enter your desc",
        validation: {
            required: true,
            minLength: 3
        }
    },
    {
        label: "Email",
        type: "email",
        name: "email",
        id: "email",
        placeholder: "Enter your email",
        validation: {
            required: true,
            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
        }
    },
    {
        label: "Password",
        type: "password",
        name: "password",
        id: "password",
        placeholder: "Enter your password",
        validation: {
            required: true,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/
        }
    },
    {
        label: "Age",
        type: "number",
        name: "age",
        id: "age",
        placeholder: "Enter your age",
        validation: {
            required: true,
        }
    },
    {
        label: "Gender",
        type: "text",
        name: "gender",
        id: "gender",
        placeholder: "Enter your gender",
        validation: {
            required: true,
        }
    },
    {
        label: "Address",
        type: "text",
        name: "address",
        id: "address",
        placeholder: "Enter your address",
        validation: {
            required: true,
        }
    },
    {
        label: "Country",
        type: "text",
        name: "country",
        id: "country",
        placeholder: "Enter your country",
        validation: {
            required: true,
        }
    },
    {
        label: "City",
        type: "text",
        name: "city",
        id: "city",
        placeholder: "Enter your city",
        validation: {
            required: true,
        }
    },
    {
        label: "Phone",
        type: "number",
        name: "phone",
        id: "phone",
        placeholder: "Enter your phone",
        validation: {
            required: true,
        }
    },
]