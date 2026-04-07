const axios = require("axios");
const env = require("../config/env");
const mapper = require("./execution.mapper");

const client = axios.create({
  timeout: 15000
});

async function dispatchExecution(execution) {
  const statusUrl = `${env.backendPublicUrl}/internal/executions/${execution.id}/status`;

  const payload = mapper.toNodeRedRequest(execution, statusUrl);

  const url = `${env.nodeRedBaseUrl}${env.nodeRedProcessPath}`;

  const response = await client.post(url, payload, {
    headers: {
      "Content-Type": "application/json",
      "x-internal-api-key": env.internalApiKey
    }
  });

  return response.data;
}

module.exports = {
  dispatchExecution
};
