import express from 'express';
import { placeOrder, allOrders, updateStatus } from '../controllers/orderController.js';

const orderRouter = express.Router();

orderRouter.post('/place', placeOrder);
orderRouter.get('/list', allOrders);
orderRouter.post('/list', allOrders);
orderRouter.post('/status', updateStatus);

export default orderRouter;
