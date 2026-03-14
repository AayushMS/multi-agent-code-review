// Helper utilities - Sample file with issues

// STYLE ISSUE: Missing type annotations
export function formatDate(date) {
    return date.toISOString().split('T')[0];
}

// STYLE ISSUE: Inconsistent quotes (single vs double)
export function greet(name: string) {
    return "Hello, " + name + '!';
}

// SECURITY ISSUE: Command injection vulnerability
import { exec } from 'child_process';

export function runCommand(userInput: string) {
    exec('ls ' + userInput, (err, stdout) => {
        console.log(stdout);
    });
}

// STYLE ISSUE: Unused variable
export function calculate(a: number, b: number) {
    const unusedVar = 42;
    return a + b;
}

// Missing proper null check
export function getFirstItem(arr: any[]) {
    return arr[0].value;
}

// SECURITY: Weak random for security context
export function generateToken() {
    return Math.random().toString(36).substring(2);
}

// Complex function that should have tests
export function processPayment(amount: number, currency: string, userId: string) {
    if (amount <= 0) {
        throw new Error('Invalid amount');
    }

    if (!['USD', 'EUR', 'GBP'].includes(currency)) {
        throw new Error('Unsupported currency');
    }

    // Payment processing logic...
    return {
        transactionId: generateToken(),
        amount,
        currency,
        userId,
        status: 'completed'
    };
}
