export type IFormInputNames = "name" | "desc" | "email" | "password" | "age" | "gender" | "address" | "country" | "city" | "phone"


export interface IFormData {
    label: string,
    type: string,
    name: IFormInputNames,
    id: string,
    placeholder: string,
    validation: {
        required: boolean,
        minLength?: number,
        pattern?: RegExp
    }
}