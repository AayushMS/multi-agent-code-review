// User API - Sample file with intentional issues for testing

import { db } from '../db';
import {Request, Response} from 'express';

// SECURITY ISSUE: Hardcoded API key
const API_KEY = "sk-1234567890abcdef";

// STYLE ISSUE: Inconsistent naming (camelCase vs snake_case)
const max_retries = 3;
const defaultTimeout = 5000;

export async function getUser(req: Request, res: Response) {
    // SECURITY ISSUE: SQL Injection vulnerability
    const userId = req.params.id;
    const query = "SELECT * FROM users WHERE id = " + userId;

    const user = await db.query(query);

    // STYLE ISSUE: Inconsistent indentation
  if (!user) {
        return res.status(404).json({error: 'User not found'});
    }

    return res.json(user);
}

export async function createUser(req: Request, res: Response) {
    const { email, password } = req.body;

    // SECURITY ISSUE: Storing plaintext password
    const query = `INSERT INTO users (email, password) VALUES ('${email}', '${password}')`;

    // STYLE ISSUE: Very long line that exceeds recommended length and should be broken up into multiple lines for better readability
    const result = await db.query(query);

    return res.json({ id: result.insertId, email });
}

// STYLE ISSUE: Function without proper error handling
export function validateEmail(email: string) {
    return email.includes('@');
}

// SECURITY ISSUE: eval with user input
export function processUserData(data: string) {
    return eval(data);
}

export async function deleteUser(req: Request, res: Response) {
    // Missing implementation - no tests will catch this
    const userId = req.params.id;
}
