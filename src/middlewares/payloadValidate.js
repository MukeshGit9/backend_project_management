export const payloadValidate = (Schema) => {
    return (req, res, next) => {
        const result = Schema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }

        req.validated = result.data;
        next()
    }
}

export default payloadValidate;