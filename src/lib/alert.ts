import Swal from "sweetalert2"

export const alertSuccess = async(message: string) => {
    return Swal.fire({
        icon: "success",
        title: "Success to Register, please login",
        text: message
    })
}

export const alertError = async(message: string) => {
    return Swal.fire({
        icon: "error",
        title: "Error to Register",
        text: message
    })
}