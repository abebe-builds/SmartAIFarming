const express = require("express");

const router = express.Router();

const getServiceUrls = () => ({
  crop: (process.env.CROP_MODEL_URL || "http://127.0.0.1:8000").replace(/\/+$/, ""),
  disease: (process.env.DISEASE_MODEL_URL || "http://127.0.0.1:8001").replace(/\/+$/, ""),
  fertilizer: (process.env.FERTILIZER_MODEL_URL || "http://127.0.0.1:8002").replace(/\/+$/, ""),
  irrigation: (process.env.IRRIGATION_MODEL_URL || "http://127.0.0.1:8003").replace(/\/+$/, ""),
  yield: (process.env.YIELD_MODEL_URL || "http://127.0.0.1:8004").replace(/\/+$/, ""),
});

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024; // 12 MB (covers 10 MB image + multipart overhead)

const sendUpstreamResponse = async (upstream, res) => {
  const contentType = upstream.headers.get("content-type") || "";
  const text = await upstream.text();

  if (contentType.includes("application/json")) {
    try {
      return res.status(upstream.status).json(JSON.parse(text));
    } catch {
      return res.status(502).json({
        success: false,
        error: "Invalid JSON response from AI service",
      });
    }
  }

  return res.status(upstream.status).send(text);
};

const handleUpstreamError = (serviceName, error, res) => {
  if (error && (error.name === "TimeoutError" || error.name === "AbortError")) {
    return res.status(504).json({
      success: false,
      error: `${serviceName} AI service timed out`,
    });
  }

  return res.status(503).json({
    success: false,
    error: `${serviceName} AI service is unavailable`,
  });
};

const forwardJson = (serviceKey, serviceLabel) => async (req, res) => {
  try {
    const baseUrl = getServiceUrls()[serviceKey];
    const upstream = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body || {}),
      signal: AbortSignal.timeout(15000),
    });

    return await sendUpstreamResponse(upstream, res);
  } catch (error) {
    return handleUpstreamError(serviceLabel, error, res);
  }
};

const readRawBodyWithLimit = (req, maxBytes) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        const err = new Error("Uploaded file is too large");
        err.code = "PAYLOAD_TOO_LARGE";
        req.pause();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

const forwardMultipart = async (req, res) => {
  const contentType = req.headers["content-type"] || "";
  if (!contentType.toLowerCase().startsWith("multipart/form-data")) {
    return res.status(400).json({
      success: false,
      error: "Expected multipart/form-data image upload",
    });
  }

  try {
    const rawBody = await readRawBodyWithLimit(req, MAX_UPLOAD_BYTES);
    const baseUrl = getServiceUrls().disease;
    const upstream = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": contentType,
      },
      body: rawBody,
      signal: AbortSignal.timeout(30000),
    });

    return await sendUpstreamResponse(upstream, res);
  } catch (error) {
    if (error && error.code === "PAYLOAD_TOO_LARGE") {
      return res.status(413).json({
        success: false,
        error: "Image upload exceeds the maximum allowed size",
      });
    }
    return handleUpstreamError("Disease detection", error, res);
  }
};

router.post("/crop/predict", forwardJson("crop", "Crop recommendation"));
router.post("/disease/predict", forwardMultipart);
router.post("/fertilizer/predict", forwardJson("fertilizer", "Fertilizer recommendation"));
router.post("/irrigation/predict", forwardJson("irrigation", "Irrigation recommendation"));
router.post("/yield/predict", forwardJson("yield", "Yield prediction"));

const checkAiServices = async () => {
  const urls = getServiceUrls();
  const entries = await Promise.all(
    Object.entries(urls).map(async ([name, url]) => {
      try {
        const res = await fetch(`${url}/`, {
          signal: AbortSignal.timeout(1500),
        });
        return [name, res.ok ? "online" : "degraded"];
      } catch {
        return [name, "offline"];
      }
    })
  );
  return Object.fromEntries(entries);
};

module.exports = {
  router,
  checkAiServices,
};
