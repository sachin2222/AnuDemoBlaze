const reporter = require('cucumber-html-reporter');

const options = {
    theme: 'bootstrap',
    jsonFile: './reports/cucumber-report.json',
    output: './reports/ExtentReport.html',
    reportSuiteAsScenarios: true,
    launchReport: true,
    metadata: {
        "Browser": "Chromium",
        "Framework": "Playwright + Cucumber",
        "Platform": process.platform
    }
};

reporter.generate(options);

console.log('Report generated successfully');