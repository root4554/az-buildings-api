import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    user?: any; // You can refine this type later
  }
}
