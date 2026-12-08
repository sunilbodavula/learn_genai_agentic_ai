import { saveMemory, getMemory } from './memory.js';

async function testMemory(){
    const conversationId = 'test-conversation-1';

    try{
        // Save a memory
        const saved = await saveMemory(
            conversationId, 
            'Updated memory: User is building production-ready GenAI applications using Node.js, Groq and PostgreSQL.'
        );

        console.log('Saved memory: ');
        console.log(saved);

        // Retrieve the memory
        const memory = await getMemory(conversationId);
        console.log('\nRetrieved memory: ');
        console.log(memory);
    }catch(error){
        console.error('Memory test failed: ', error);
    }
}

testMemory();