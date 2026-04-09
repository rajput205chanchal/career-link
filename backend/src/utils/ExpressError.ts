class ExpressError extends Error {
  status: number;
  success: boolean;

  constructor(status: number, message: string, success: boolean = false) {
    super(message);
    this.message = message;
    this.status = status;
    this.success = success;
    Object.setPrototypeOf(this, ExpressError.prototype);
  }
}

export default ExpressError;
