const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Games = require ('./models/games.js')
const cors = require ('cors');


mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json());
app.use(cors());




app.post('/games', async (req, res) => {
    const createdGame = await Games.create(req.body);
    res.json(createdGame)
});

app.get('/games', async(req, res) => {
    
  const allGames = await Games.find({});
  res.json(allGames)
});

app.delete('/games/:gameID' ,async (req, res) => {
    const deleteGame = await Games.findByIdAndDelete(req.params.gameID);
    res.json(deleteGame);
});

app.put ('/games/:gameID', async (req, res) => {
    const updateGame = await Games.findByIdAndUpdate(req.params.gameID, req.body,
    {new: true}
    );
});











app.listen(3000, () => {
  console.log('The express app is ready!');
});