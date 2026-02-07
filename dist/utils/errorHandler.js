export class APIError extends Error {
    message;
    status;
    constructor(message, status) {
        super(message);
        this.message = message;
        this.status = status;
        this.name = "APIError";
    }
}
export const handleError = (error) => {
    if (error instanceof APIError) {
        console.error(`API Error (${error.status}): ${error.message}`);
    }
    else {
        console.error("An unexpected error occurred:", error);
    }
};
