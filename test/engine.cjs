const { default: Engine, getState, setState } = require('../projects/ng-orgchart/src/lib/engine.mjs');
Engine.__testing__ = { getState, setState };
module.exports = Engine;