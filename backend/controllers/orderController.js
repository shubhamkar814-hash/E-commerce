import orderModel from "../models/orderModel.js";

// Place Order handler
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address, paymentMethod } = req.body;

    const newOrderData = {
      id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
      items,
      amount,
      address,
      paymentMethod,
      payment: paymentMethod === "COD" ? false : true,
      status: "Order Placed",
      date: new Date().toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })
    };

    const newOrder = new orderModel(newOrderData);
    await newOrder.save();

    res.json({ success: true, message: "Order Placed Successfully", order: newOrder });
  } catch (error) {
    console.error("Place Order Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// All Orders for Admin / User
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.error("All Orders Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Order Status handler
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findOneAndUpdate({ id: orderId }, { status });
    res.json({ success: true, message: `Order #${orderId} Status Updated to ${status}` });
  } catch (error) {
    console.error("Update Order Status Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { placeOrder, allOrders, updateStatus };
