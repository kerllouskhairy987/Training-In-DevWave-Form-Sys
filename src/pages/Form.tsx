import { FORM_DATA } from "../data/form"
import { useForm, type SubmitHandler } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { formSchema } from "../validation/formSchema"
import { useState } from "react"
import { useNavigate, useRevalidator } from "react-router-dom"

type IFormInput = {
    name: string,
    desc: string,
    email: string,
    password: string,
    age: number,
    gender: string,
    address: string,
    city: string,
    country: string,
    phone: string
}

const Form = () => {
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const revalidator = useRevalidator();

    const { register, handleSubmit, formState: { errors } } = useForm<IFormInput>({
        resolver: yupResolver(formSchema),
    })

    // Handlers
    const onSubmit: SubmitHandler<IFormInput> = async (data) => {
        const dataToLocaleStorage = JSON.stringify(data)
        localStorage.setItem("data", dataToLocaleStorage)

        try {
            setTimeout(() => {
                setIsLoading(true)
                revalidator.revalidate();
                navigate("/")
            }, 1000)
        } catch (error) {
            console.log(error)
            setIsLoading(false)
        } finally {
            setIsLoading(false)
        }
    }

    // Renders
    const renderForm = FORM_DATA.map(({ id, label, type, name, placeholder, validation }, idx) => (
        <div key={idx}>
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                type={type}
                {...register(name, validation)}
                placeholder={placeholder}
            />
            {errors[name] && <span>{errors[name]?.message}</span>}
        </div>
    ))

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                {renderForm}
                <button disabled={isLoading} type="submit">
                    {isLoading ? "Loading..." : "Submit"}
                </button>
            </form>
        </>
    )
}

export default Form