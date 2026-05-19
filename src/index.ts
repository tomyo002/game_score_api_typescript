import { app } from './app';

const port = process.env.PORT;

app.listen(port, () => {
    console.log('Serveur local démarré : http://localhost:${port}');
});