import { sendfailureResponse } from "./responseHelper";

export class AppError extends Error {
    public statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }
}

export const errorHandler = (err: any, req: any, res: any, next: any) => {
  if(err instanceof AppError) {
    sendfailureResponse(res, err.statusCode, err.message || "Something went wrong");
    return;
  }
  sendfailureResponse(res, 500, "Internal Server Error");
  return;
}