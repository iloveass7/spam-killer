import { ChannelType, PermissionsBitField } from "discord.js";
import { LOG_CHANNEL_NAME } from "./config.js";

export async function getOrCreateLogChannel(guild) {
  let channel = guild.channels.cache.find(c => c.name === LOG_CHANNEL_NAME);

  if (channel) return channel;

  return await guild.channels.create({
    name: LOG_CHANNEL_NAME,
    type: ChannelType.GuildText,
    permissionOverwrites: [
      {
        id: guild.roles.everyone.id,
        allow: [PermissionsBitField.Flags.ViewChannel],
        deny: [PermissionsBitField.Flags.SendMessages]
      }
    ]
  });
}
