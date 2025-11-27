import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";
import { getOrCreateLogChannel } from "./logger.js";
import { initModel, getSpamScore } from "./ml/tfModel.js";
import { SPAM_AI_CONFIG } from "./config.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

async function cleanRecentMessages(channel) {
  const messages = await channel.messages.fetch({ limit: 100 });

  for (const msg of messages.values()) {
    if (msg.author.bot) continue;

    const score = getSpamScore(msg.content);
    if (score >= SPAM_AI_CONFIG.scoreThreshold) {
      await msg.delete().catch(() => {});
      console.log("Deleted old spam:", msg.content);
    }
  }
}

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const text = message.content;
  const score = getSpamScore(text);
  const isSpam = score >= SPAM_AI_CONFIG.scoreThreshold;

  if (!isSpam) return;

  try {
    const logChannel = await getOrCreateLogChannel(message.guild);

    const log = `
🚫 **Spam Message Deleted**

👤 User: ${message.author.tag} (${message.author.id})
📍 Channel: <#${message.channel.id}>
🕒 Time: ${new Date().toLocaleString()}
🤖 AI Score: ${score.toFixed(2)}

💬 **Message**
\`\`\`
${text}
\`\`\`
`;

    await message.delete();
    await logChannel.send(log);

    console.log(`🛑 Deleted spam from ${message.author.tag} | Score: ${score.toFixed(2)}`);

  } catch (err) {
    console.error("❌ Error:", err.message);
  }
});

client.once("ready", async () => {
  console.log(`✅ Spam-Killer Online: ${client.user.tag}`);

  const guild = client.guilds.cache.first();
  const channel = guild.channels.cache.find(c => c.isTextBased());

  if (channel) {
    await cleanRecentMessages(channel);
  }
});


await initModel();
client.login(process.env.DISCORD_TOKEN);
