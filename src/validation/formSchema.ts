import * as yup from "yup"

export const formSchema = yup
    .object({
        name: yup.string().min(3, "Name must be at least 3 characters",
        ).required("Name is required"),

        desc: yup.string().min(1, "Desc must be at least 1",
        ).required("Desc is required"),

        email: yup.string().email("Email is invalid",
        ).required("Email is required"),

        password: yup.string().min(6, "Password must be at least 6 characters",
        ).required("Password is required"),

        age: yup.number().min(1, "Age must be at least 1",
        ).required("Age is required"),

        gender: yup.string().min(1, "Gender must be at least 1",
        ).required("Gender is required"),

        address: yup.string().min(1, "Address must be at least 1",
        ).required("Address is required"),

        city: yup.string().min(1, "City must be at least 1",
        ).required("City is required"),

        country: yup.string().min(1, "Country must be at least 1",
        ).required("Country is required"),

        phone: yup.string().matches(/^[0-9]{11}$/, "Phone must be exactly 11 digits"
        ).required("Phone is required"),
    })
    .required()