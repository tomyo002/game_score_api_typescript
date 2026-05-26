import { messageRepository } from "./message/message.repository";


async function main() {
    await messageRepository.populate(20);
    console.log('Fixtures insérées avec succès.');
	process.exit(0);
}

main();
