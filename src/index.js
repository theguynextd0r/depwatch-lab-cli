const fetch = require("node-fetch");
const semver = require("semver");
const axios = require("axios");

function isNewer(a, b) {
  return semver.gt(a, b);
}

module.exports = { isNewer, fetch, axios };
