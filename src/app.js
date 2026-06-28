const express = require("express");
const app = express();

const connectDB = require("./config/database");
const Usermodel = require("./models/user");

// IMPORTANT: ye middleware lagana zaroori hai, warna req.body undefined aayega
app.use(express.json());

app.post('/signup', async (req, res) => {

console.log("Request Body:", req.body); // Debugging line to check the request body

  try {
    const user = new Usermodel(req.body);

    await user.save();
    res.send({ message: "User signed up successfully!" });
  } catch (err) {
    res.status(400).send({ message: "Something went wrong: " + err.message });
  }
});

// ✅ UPDATE API
app.patch('/user/:userId', async (req, res) => {
  const userId = req.params.userId;
  const data = req.body;

  try {
    const updatedUser = await Usermodel.findByIdAndUpdate(
      userId,
      data,
      {
        returnDocument: "after", // updated document wapas milega
        runValidators: true       // schema validations bhi chalengi update pe
      }
    );

    if (!updatedUser) {
      return res.status(404).send({ message: "User not found" });
    }

    res.send({ message: "User updated successfully!", user: updatedUser });
  } catch (err) {
    res.status(400).send({ message: "Update failed: " + err.message });
  }
});

// ✅ DELETE API
app.delete('/user/:userId', async (req, res) => {
  const userId = req.params.userId;

  try {
    const deletedUser = await Usermodel.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).send({ message: "User not found" });
    }

    res.send({ message: "User deleted successfully!" });
  } catch (err) {
    res.status(400).send({ message: "Delete failed: " + err.message });
  }
});

connectDB()
  .then(() => {
    console.log('Connected to MongoDB');

    app.listen(7777, () => {
      console.log("Server is successfully listening on port 7777...");
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });