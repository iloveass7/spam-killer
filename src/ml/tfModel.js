import * as tf from "@tensorflow/tfjs";
import { isSuspiciousLink } from "../detector.js";

let model;

const vocab = [
  "free", "nitro", "skins", "knife", "gift",
  "click", "claim", "win", "reward", "giveaway",
  "limited", "offer", "bonus", "promo"
];

function textToTensor(text) {
  const lower = text.toLowerCase();

  const features = vocab.map(word =>
    lower.includes(word) ? 1 : 0
  );

  const suspiciousLink = isSuspiciousLink(lower) ? 1 : 0;

  return tf.tensor2d([[...features, suspiciousLink]]);
}

function buildTrainingData() {
  const spam = [
    "get free nitro click here now",
    "free knife giveaway limited offer",
    "claim your free reward now link",
    "bonus rewards click link fast"
  ];

  const ham = [
    "did you finish the assignment",
    "here is the github repository",
    "bro that match was crazy",
    "check my youtube video"
  ];

  const data = [...spam, ...ham];
  const labels = [
    ...Array(spam.length).fill(1),
    ...Array(ham.length).fill(0)
  ];

  const xs = tf.stack(data.map(text => textToTensor(text).squeeze()));
  const ys = tf.tensor2d(labels.map(l => [l]), [labels.length, 1]);

  return { xs, ys };
}

async function trainModel() {
  model = tf.sequential();

  model.add(tf.layers.dense({ units: 16, activation: "relu", inputShape: [vocab.length + 1] }));
  model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));

  model.compile({
    optimizer: tf.train.adam(0.01),
    loss: "binaryCrossentropy"
  });

  const { xs, ys } = buildTrainingData();

  await model.fit(xs, ys, {
    epochs: 40,
    batchSize: 4,
    verbose: 0
  });

  xs.dispose();
  ys.dispose();

  console.log("✅ TensorFlow spam model trained");
}

export async function initModel() {
  if (!model) await trainModel();
}

export function getSpamScore(text) {
  if (!model) return 0;

  return tf.tidy(() => {
    const tensor = textToTensor(text);
    const output = model.predict(tensor);
    return output.dataSync()[0];
  });
}
