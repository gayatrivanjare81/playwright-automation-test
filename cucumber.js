export default {
  default: {
    paths: ['features/**/*.feature'],
    import: [
      './step-definitions/hooks.js',
      './step-definitions/inventorySteps.js'
    ],
    format: ['progress'],
    publishQuiet: true
  }
};