import User from "../modals/user.modal.js";
import { signToken } from "../helper/JWTToken.js";

export const createAdmin = async (req, res) => {
  try {
    const superAdmin = await User.findOne({ role: "super-admin" });

    // CASE 1 — Super admin exists → check permission
    if (!req.user || req.user.role !== "super-admin") {
      return res.status(403).json({
        message: "Only super admin can create admins",
      });
    }

    // CASE 2 — Super admin creating admin
    const admin = await User.create({
      name: req.body.name,
      userName: req.body.userName,
      email: req.body.email,
      password: req.body.password,
      role: "admin",
      avatar: req.body.avatar,
    });

    res.status(201).json({
      message: "Admin created successfully",
      admin,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const token = signToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      status: "success",
      results: users.length,
      users,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      status: "success",
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUser = req.user;

    // ✅ permission check
    if (
      currentUser.role !== "super-admin" &&
      currentUser._id.toString() !== targetUserId
    ) {
      return res.status(403).json({
        message: "Not authorized to update this user",
      });
    }

    // 🔥 STEP 1: Handle password separately
    if (req.body.password) {
      const user = await User.findById(targetUserId).select("+password");

      if (!user) return res.status(404).json({ message: "User not found" });

      user.password = req.body.password; // ✅ will be hashed
      await user.save();

      return res.status(200).json({
        message: "Password updated",
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    }

    // 🔥 STEP 2: Normal updates
    const updates = {
      name: req.body.name,
      email: req.body.email,
    };

    // ❗ role change only by super-admin
    if (req.body.role && currentUser.role !== "super-admin") {
      return res.status(403).json({
        message: "Only super admin can change roles",
      });
    }

    if (req.body.role) updates.role = req.body.role;

    // ✅ avatar upload
    if (req.file) {
      updates.avatar = req.file.path;
    }

    const user = await User.findByIdAndUpdate(targetUserId, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.status(200).json({
      message: "User updated",
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    if (req.user.role !== "super-admin") {
      return res.status(403).json({
        message: "Only super admin can delete users",
      });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user)
      return res.status(404).json({
        message: "User not found",
      });

    res.status(200).json({
      message: "User deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  res.status(200).json({
    message: "Logged out successfully",
  });
};

export const getMe = (req, res) => {
  try {
    return res.status(200).json({
      isAuthenticated: true,
      user: req.user,
    });
  } catch (err) {
    return res.status(500).json({
      isAuthenticated: false,
      message: err.message,
    });
  }
};
