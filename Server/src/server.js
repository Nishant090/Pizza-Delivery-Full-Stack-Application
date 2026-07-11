const app = require("./app");
const startStockCheckJob = require('./jobs/stockCheck.cron')
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // We only start the cron job AFTER the DB connection is confirmed —
    // scheduling it before that risks the job firing before Mongoose
    // is even ready to query anything.
    startStockCheckJob();
  });
});
