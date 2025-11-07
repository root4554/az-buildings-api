import { prisma } from '../src/infrastructure/prisma/client.js';
import { hashPassword } from '../src/application/services/passwordService.js';

async function main() {

  // ROLES SEEDING
  const rolesToEnsure = ['ADMIN', 'RESPONSABLE', 'USER'];
  const roles = await Promise.all(rolesToEnsure.map(async name => {
    return prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  }));

  // USERS SEEDING
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin';

  const responsableEmail = process.env.RESPONSABLE_EMAIL || 'responsable@example.com';
  const responsablePassword = process.env.RESPONSABLE_PASSWORD || 'responsable';

  const userEmail = process.env.USER_EMAIL || 'user@example.com';
  const userPassword = process.env.USER_PASSWORD || 'user';

  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  const existingResponsable = await prisma.user.findUnique({ where: { email: responsableEmail } });
  const existingUser = await prisma.user.findUnique({ where: { email: userEmail } });

  if (!existingAdmin) {
    const passwordHash = await hashPassword(adminPassword);
    const adminRole = roles.find((r: any) => r.name === 'ADMIN');
    if (!adminRole) throw new Error('ADMIN role missing');
    await prisma.user.create({ data: { email: adminEmail, password: passwordHash, name: 'Mohammed', lastName: 'Azzioui', role: { connect: { id: adminRole.id } } } });

    console.log('Admin user created:', adminEmail);
  } else {
    console.log('Admin user already exists:', adminEmail);
  }
  if (!existingResponsable) {
    const passwordHash = await hashPassword(responsablePassword);
    const responsableRole = roles.find((r: any) => r.name === 'RESPONSABLE');
    if (!responsableRole) throw new Error('RESPONSABLE role missing');
    await prisma.user.create({ data: { email: responsableEmail, password: passwordHash, name: 'Responsable', lastName: 'User', role: { connect: { id: responsableRole.id } } } });

    console.log('Responsable user created:', responsableEmail);
  } else {
    console.log('Responsable user already exists:', responsableEmail);
  }
  if (!existingUser) {
    const passwordHash = await hashPassword(userPassword);
    const userRole = roles.find((r: any) => r.name === 'USER');
    if (!userRole) throw new Error('USER role missing');
    await prisma.user.create({ data: { email: userEmail, password: passwordHash, name: 'Regular', lastName: 'User', role: { connect: { id: userRole.id } } } });

    console.log('Regular user created:', userEmail);
  } else {
    console.log('Regular user already exists:', userEmail);
  }

  // LOCATIONS AND MATERIALS SEEDING
  const warehouseLocation = await prisma.location.upsert({
    where: { name: 'Warehouse' },
    update: {},
    create: { name: 'Warehouse', address: 'Fes' }
  });

  const hammer = await prisma.material.upsert({
    where: { name: 'Hammer' },
    update: {},
    create: { name: 'Hammer', type: 'Tool', description: 'Standard claw hammer', quantity: 50 }
  });

  const [fes, mekness] = await Promise.all([
    prisma.location.upsert({ where: { name: 'FES' }, update: {}, create: { name: 'FES', address: 'FES Address' } }),
    prisma.location.upsert({ where: { name: 'Mekness' }, update: {}, create: { name: 'Mekness', address: 'Mekness Address' } })
  ]);

  await Promise.all([
    prisma.materialLocation.upsert({
      where: { materialId_locationId: { materialId: hammer.id, locationId: warehouseLocation.id } },
      update: { quantity: 15 },
      create: { materialId: hammer.id, locationId: warehouseLocation.id, quantity: 15 }
    }),
    prisma.materialLocation.upsert({
      where: { materialId_locationId: { materialId: hammer.id, locationId: fes.id } },
      update: { quantity: 25 },
      create: { materialId: hammer.id, locationId: fes.id, quantity: 25 }
    }),
    prisma.materialLocation.upsert({
      where: { materialId_locationId: { materialId: hammer.id, locationId: mekness.id } },
      update: { quantity: 10 },
      create: { materialId: hammer.id, locationId: mekness.id, quantity: 10 }
    })
  ]);
  console.log('Seeded material inventory distribution for Hammer.');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
