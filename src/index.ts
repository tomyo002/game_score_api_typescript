import { app } from './app';
import express from 'express';

const port = process.env.PORT;


app.use("/api_doc", express.static('api_doc'));

app.listen(port, () => {
    console.log('Serveur local démarré : http://localhost:${port}');
});