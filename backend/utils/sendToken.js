import jwt from "jsonwebtoken";

const sendToken = (user, statusCode, res) => {
  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  const options = {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // set true only on production HTTPS
    maxAge: 24 * 60 * 60 * 1000,
  };

  res
    .status(statusCode)
    .cookie("token", token, options)
    .json({
      success: true,
      message: "Login/Register successful",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profile: {
          profilePhoto: user.profile?.profilePhoto || "",   // ✅ always included
          bio: user.profile?.bio || "",
          skills: user.profile?.skills || [],
          resume: user.profile?.resume || "",
          resumeOriginalName: user.profile?.resumeOriginalName || "",
        },
      },
      token,
    });
};

export default sendToken;
