import express from 'express';
import { loadEnvFile } from 'process';

import todoRoute from './Routes/todo.route.js';
import { error } from 'console';

loadEnvFile();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.Router());

app.use((error, req, res, next) => {
    console.error(error.stack);
    res.send('There was an error processing your request.');
});

app.use("/", todoRoute);

app.get('/', (req, res) => {
    res.send('Welcome to the ToDo API!!');
});





app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}: http://localhost:${PORT}`);
});