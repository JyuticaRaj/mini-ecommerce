import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  const item = await Cart.create({
    user: req.user._id,
    product: productId,
    quantity
  });

  res.json(item);
};

export const getCart = async (req, res) => {
  const cart = await Cart.find({ user: req.user._id }).populate("product");
  res.json(cart);
};

export const updateCart = async (req, res) => {
  const item = await Cart.findByIdAndUpdate(
    req.params.id,
    { quantity: req.body.quantity },
    { new: true }
  );
  res.json(item);
};

export const deleteCartItem = async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Removed" });
};