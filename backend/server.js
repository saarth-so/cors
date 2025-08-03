const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());

app.use(express.json());

const PORT = 5050;

mongoose.connect('mongodb://127.0.0.1:27017/cors_demo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log(err));

const MessageSchema = new mongoose.Schema({
  text: String,
});

const Message = mongoose.model('Message', MessageSchema);

// Routes
app.get('/api/messages', async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
});


app.post('/api/messages', async (req, res) => {
  const { text } = req.body;
  const newMsg = new Message({ text });
  await newMsg.save();
  res.json(newMsg);
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});