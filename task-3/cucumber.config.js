/**
 * Cucumber Configuration
 * Configures how Cucumber runs the tests
 */
module.exports = {
  default: {
    format: [
      'progress-bar',
      'json:reports/cucumber_report.json',
      'html:reports/cucumber_report.html',
      'message:reports/cucumber_report.ndjson'
    ],
    require: [
      'steps/**/*.js',
      'support/**/*.js'
    ],
    requireModule: [
      '@cucumber/cucumber'
    ],
    publishQuiet: true,
    tags: process.env.TAGS || ''
  }
};

