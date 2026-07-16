export const sendsuccessResponse = (res: any, statusCode: any, message: string = "Request successful", results?: any) => {
  res.status(statusCode).json({ status: "success", statusCode, message, results });
}

export const sendfailureResponse = (res: any, statusCode: any, message: string = "Request failed", results?: any) => {
  res.status(statusCode).json({ status: "failure", statusCode, message, results });
}