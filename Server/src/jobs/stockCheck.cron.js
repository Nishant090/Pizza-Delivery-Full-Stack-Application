// node-cron lets us schedule a function to run automatically at fixed
// intervals, using the same time syntax as Unix cron jobs.
const cron = require('node-cron');

const inventoryModel = require('../models/inventory.model');
const sendEmail = require('../utils/sendEmail');

const startStockCheckJob = () => {
  // Cron syntax has 5 fields: minute hour day-of-month month day-of-week.
  // '0 * * * *' means: at minute 0 of EVERY hour, every day.

  cron.schedule('0 * * * *', async () => {
    try {
      // $expr lets us compare TWO FIELDS on the same document to each
    
      const lowStockItems = await inventoryModel.find({
        $expr: { $lt: ['$stock', '$lowStockThreshold'] }, //if stock is less than threshold
      }).populate('pizzaOption'); // pull in the actual name, not just an ObjectId

      if (lowStockItems.length === 0) {
        console.log('Stock check ran — nothing low.');
        return;
      }

    
      const listHtml = lowStockItems
        .map(
          (item) =>
            `<li>${item.pizzaOption.name}: ${item.stock} left (threshold: ${item.lowStockThreshold})</li>`
        )
        .join('');

      await sendEmail({
        to: process.env.ADMIN_ALERT_EMAIL,
        subject: `Low stock alert — ${lowStockItems.length} item(s) below threshold`,
        html: `<p>The following items are running low:</p><ul>${listHtml}</ul>`,
      });

      console.log(`Low stock email sent for ${lowStockItems.length} items.`);
    } catch (err) {
      // We catch errors HERE, inside the scheduled function, rather than
      // letting them crash the whole server. A failed stock check
      // (e.g. a transient DB hiccup) shouldn't take down your entire app —
      // it should just log the failure and try again next scheduled run.
      console.error('Stock check job failed:', err.message);
    }
  });

  console.log('Stock check cron job scheduled (hourly).');
};

module.exports = startStockCheckJob;