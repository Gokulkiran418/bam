import Swal, { SweetAlertOptions } from "sweetalert2";

// Adapter Interface
interface IAlertAdapter {
    showAlert(options: SweetAlertOptions): void;
    showSuccess(title: string, text: string): void;
    showError(title: string, text: string): void;
    showConfirmation(
        title: string,
        text: string,
        preConfirmCallback: () => void,
        confirmCallback: () => void,
    ): void;
}

// Adapter Implementation
export class Alert implements IAlertAdapter {
    private swal = Swal.mixin({
        customClass: {
            confirmButton: "button button-success",
            cancelButton: "button button-error",
        },
        buttonsStyling: false,
    });
    showAlert(options: SweetAlertOptions) {
        Swal.fire(options);
    }

    showSuccess(title: string, text: string) {
        this.showAlert({ icon: "success", title, text });
    }

    showError(title: string, text: string) {
        this.showAlert({ icon: "error", title, text });
    }

    showConfirmation(
        title: string,
        text: string,
        preConfirmCallback: () => void,
        confirmCallback: () => void,
    ) {
        this.swal.fire({
            title,
            text,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Confirmar",
            cancelButtonText: "Cancelar",
            preConfirm: () => {
                this.swal.showLoading();
                try {
                    return preConfirmCallback();
                } catch (e) {
                    this.swal.showValidationMessage(`Ocurrió un error: ${e}`);
                }
            },
        }).then((result) => {
            if (result.isConfirmed) {
                confirmCallback();
            }
        });
    }
}
