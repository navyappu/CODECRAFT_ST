/**
 * Cucumber RC Configuration
 * Alternative configuration file
 */
module.exports = {
  require: ['steps/**/*.js', 'support/**/*.js'],
  format: [
    'progress-bar',
    'json:reports/cucumber_report.json',
    'html:reports/cucumber_report.html'
  ],
  publishQuiet: true
};

