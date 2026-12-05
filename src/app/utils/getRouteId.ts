
import { Request } from "express";

export const getRouteId = (req: Request): string => {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
        throw new Error("Invalid route ID");
    }

    return id;
};
