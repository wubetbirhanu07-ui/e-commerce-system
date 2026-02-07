export class APIError extends Error {
    constructor(public message: string, public status?: number) {
        super(message);
        this.name = "APIError";
    }
}

export const handleError = (error: unknown): void => {
    if (error instanceof APIError) {
        console.error(`API Error (${error.status}): ${error.message}`);
    } else {
        console.error("An unexpected error occurred:", error);
    }
};