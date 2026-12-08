import pool from './db.js';

export async function saveMemory(conversationId, summary){
    const query = `
        INSERT INTO conversation_memories (conversation_id, summary)
        VALUES($1, $2)
        ON CONFLICT (conversation_id)
        DO UPDATE SET 
            summary = EXCLUDED.summary,
            updated_at = CURRENT_TIMESTAMP
        RETURNING *;
    `;

    const result = await pool.query(query, [conversationId, summary]);

    return result.rows[0];
}

export async function getMemory(conversationId){
    const query = `
        SELECT summary 
        FROM conversation_memories 
        WHERE conversation_id = $1;
    `
    const result = await pool.query(query, [conversationId]);
    return result.rows.length > 0 ? result.rows[0].summary : null;
}