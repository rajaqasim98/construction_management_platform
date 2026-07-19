"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);
    await prisma.companyMember.deleteMany({});
    await prisma.company.deleteMany({});
    await prisma.user.deleteMany({});
    console.log('Seeding users...');
    const userAdmin = await prisma.user.create({
        data: {
            email: 'admin@keystone.dev',
            passwordHash,
            firstName: 'John',
            lastName: 'Doe',
        },
    });
    const userMember = await prisma.user.create({
        data: {
            email: 'member@keystone.dev',
            passwordHash,
            firstName: 'Jane',
            lastName: 'Smith',
        },
    });
    console.log('Seeding companies...');
    const acme = await prisma.company.create({
        data: { name: 'Acme Construction Inc', slug: 'acme' },
    });
    const buildcorp = await prisma.company.create({
        data: { name: 'BuildCorp Global', slug: 'buildcorp' },
    });
    console.log('Assigning memberships...');
    await prisma.companyMember.create({
        data: {
            companyId: acme.id,
            userId: userAdmin.id,
            role: client_1.CompanyRole.ADMIN,
        },
    });
    await prisma.companyMember.create({
        data: {
            companyId: buildcorp.id,
            userId: userAdmin.id,
            role: client_1.CompanyRole.MANAGER,
        },
    });
    await prisma.companyMember.create({
        data: {
            companyId: acme.id,
            userId: userMember.id,
            role: client_1.CompanyRole.MEMBER,
        },
    });
    console.log('✅ Database seeded successfully!');
    console.log(`  Workspace: acme  (admin: admin@keystone.dev / password123)`);
    console.log(`  Workspace: buildcorp (manager: admin@keystone.dev)`);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => {
    void prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map