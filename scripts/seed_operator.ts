import { User, RiskProfile, connectMongo } from '../packages/database/src/index';
import { AuthService } from '../apps/api-gateway/src/services/auth.service';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
    await connectMongo();

    const email = 'operator@fraud.ai';
    const password = 'password123';

    const existing = await User.findOne({ email });
    if (existing) {
        console.log('Operator already exists');
        process.exit(0);
    }

    const hashedPassword = await AuthService.hashPassword(password);

    const user = await User.create({
        email,
        externalId: 'OP-001',
        metadata: { password: hashedPassword }
    });

    await RiskProfile.create({ userId: user.externalId });

    console.log('Operator account created:');
    console.log('Email:', email);
    console.log('Password:', password);

    process.exit(0);
}

seed();
