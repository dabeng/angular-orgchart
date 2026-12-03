const { default: Engine, getState, setState } = require('../projects/angular-orgchart/src/lib/engine.mjs');
Engine.__testing__ = { getState, setState };
module.exports = Engine;
