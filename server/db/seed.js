import { seedDemoData } from './demoData.js';

seedDemoData({ reset: true });

process.stdout.write('Database seeded successfully.\n');
