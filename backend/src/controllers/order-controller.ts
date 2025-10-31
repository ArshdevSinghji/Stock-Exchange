import type { Request, Response } from "express";

export const getOrders = async (req: Request, res: Response) => {
  res.status(200).json({ orders: [] });
};

export const placeOrder = async (req: Request, res: Response) => {
  const payload = req.body;
  console.log("Order payload:", payload);

  res.status(201).json({ message: "Order placed successfully" });
};
