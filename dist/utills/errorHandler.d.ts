export declare class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number);
}
export declare const errorHandler: (err: any, req: any, res: any, next: any) => void;
//# sourceMappingURL=errorHandler.d.ts.map