export const productValidator = (error,req, res, next) => {
	const bodyName = req.body.name
	if (bodyName === undefined || typeof bodyName !== "string");

		
		res.status(400).json({ message: "Invalid body: Name is required" });
	return next(error);
}
