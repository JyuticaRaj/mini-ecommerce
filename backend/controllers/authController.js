export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const userRole =
      role && role.toLowerCase() === "admin"
        ? "admin"
        : "user";

    console.log("Creating user with role:", userRole);

    const user = await User.create({
      name,
      email,
      password,
      role: userRole
    });

    res.status(201).json({
      _id: user._id,
      role: user.role
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};