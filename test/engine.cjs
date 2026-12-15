const { default: Engine, getState, setState } = require('../projects/angular-orgchart/src/lib/engine.ts');
Engine.__testing__ = { getState, setState };
module.exports = Engine;
