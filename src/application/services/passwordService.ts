import bcrypt from 'bcrypt';

const rounds = Number(process.env.BCRYPT_SALT_ROUNDS || 10);
export function hashPassword(pwd: string) { return bcrypt.hash(pwd, rounds); }
export function comparePassword(pwd: string, hash: string) {
    const hashedPassword = hashPassword(pwd);
    console.log('Comparing password:', pwd, 'with hash:', hash);
    console.log('Hash from bcrypt compare:', hashedPassword);
     return bcrypt.compare(pwd, hash); 
    }
