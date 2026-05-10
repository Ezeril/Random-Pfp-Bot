require('dotenv').config();
const { 
    Client, 
    GatewayIntentBits, 
    EmbedBuilder, 
    ActionRowBuilder, 
    ButtonBuilder, 
    ButtonStyle,
    ActivityType 
} = require("discord.js");
const config = require("./config.json");

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers 
    ] 
});

const history = {
    pfp: new Map(),
    banner: new Map()
};

client.once("ready", async () => {
    console.log(`✅ Bot Random PFP opérationnel : ${client.user.tag}`);

    let statusIndex = 0;
    setInterval(() => {
        const totalMembers = client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0);
        
        const statuses = [
            { name: `${totalMembers} membres`, type: ActivityType.Watching },
            { name: `des PFP & Bannières`, type: ActivityType.Watching },
            { name: `Créé par Ezeril`, type: ActivityType.Playing }
        ];

        client.user.setActivity(statuses[statusIndex].name, { type: statuses[statusIndex].type });
        
        statusIndex = (statusIndex + 1) % statuses.length;
    }, 15000);

    // ==========================================
    // BOUCLE AVATARS
    // ==========================================
    setInterval(async () => {
        for (const id of config.pfp) {
            try {
                const channel = client.channels.cache.get(id) || await client.channels.fetch(id).catch(() => null);
                if (!channel) continue;

                const guild = channel.guild;
                
                if (guild.members.cache.size <= 2) {
                    await guild.members.fetch().catch(() => null);
                }

                if (!history.pfp.has(id)) history.pfp.set(id, []);
                const channelHistory = history.pfp.get(id);

                let targetMember = null;
                let attempts = 0;

                while (!targetMember && attempts < 15) {
                    const randomMember = guild.members.cache.filter(m => 
                        !m.user.bot && 
                        m.user.avatar && 
                        !channelHistory.includes(m.id)
                    ).random();

                    if (randomMember) targetMember = randomMember;
                    attempts++;
                }

                if (!targetMember) continue;

                channelHistory.push(targetMember.id);
                if (channelHistory.length > 10) channelHistory.shift();

                const avatarURL = targetMember.displayAvatarURL({ dynamic: true, size: 2048 });

                const row = new ActionRowBuilder().addComponents(
                    new ButtonBuilder().setLabel('PNG').setStyle(ButtonStyle.Link).setURL(targetMember.displayAvatarURL({ extension: 'png', size: 2048 })),
                    new ButtonBuilder().setLabel('JPG').setStyle(ButtonStyle.Link).setURL(targetMember.displayAvatarURL({ extension: 'jpg', size: 2048 })),
                    new ButtonBuilder().setLabel('WEBP').setStyle(ButtonStyle.Link).setURL(targetMember.displayAvatarURL({ extension: 'webp', size: 2048 }))
                );

                if (avatarURL.includes('.gif')) {
                    row.addComponents(new ButtonBuilder().setLabel('GIF').setStyle(ButtonStyle.Link).setURL(avatarURL));
                }

                const embed = new EmbedBuilder()
                    .setAuthor({ name: targetMember.user.tag, iconURL: avatarURL })
                    .setDescription(`📸 **Profil :** <@${targetMember.id}>`)
                    .setImage(avatarURL)
                    .setFooter({ text: config.footer })
                    .setTimestamp()
                    .setColor(config.color);

                await channel.send({ embeds: [embed], components: [row] });
            } catch (error) {
                console.error(`Erreur PFP :`, error);
            }
        }
    }, parseInt(config.time));

    // ==========================================
    // BOUCLE BANNIÈRES
    // ==========================================
    setInterval(async () => {
        for (const id of config.banner) {
            try {
                const channel = client.channels.cache.get(id) || await client.channels.fetch(id).catch(() => null);
                if (!channel) continue;

                const guild = channel.guild;
                
                if (guild.members.cache.size <= 2) {
                    await guild.members.fetch().catch(() => null);
                }

                if (!history.banner.has(id)) history.banner.set(id, []);
                const channelHistory = history.banner.get(id);

                let targetUser = null;
                let attempts = 0;

                while (!targetUser && attempts < 15) {
                    const randomMember = guild.members.cache.filter(m => !m.user.bot && !channelHistory.includes(m.id)).random();
                    if (randomMember) {
                        const userFetched = await randomMember.user.fetch().catch(() => null);
                        if (userFetched && userFetched.banner) targetUser = userFetched;
                    }
                    attempts++;
                }

                if (!targetUser) continue;

                channelHistory.push(targetUser.id);
                if (channelHistory.length > 10) channelHistory.shift();

                const bannerURL = targetUser.bannerURL({ dynamic: true, size: 2048 });

                const row = new ActionRowBuilder().addComponents(
                    new ButtonBuilder().setLabel('PNG').setStyle(ButtonStyle.Link).setURL(targetUser.bannerURL({ extension: 'png', size: 2048 })),
                    new ButtonBuilder().setLabel('JPG').setStyle(ButtonStyle.Link).setURL(targetUser.bannerURL({ extension: 'jpg', size: 2048 })),
                    new ButtonBuilder().setLabel('WEBP').setStyle(ButtonStyle.Link).setURL(targetUser.bannerURL({ extension: 'webp', size: 2048 }))
                );

                if (bannerURL.includes('.gif')) {
                    row.addComponents(new ButtonBuilder().setLabel('GIF').setStyle(ButtonStyle.Link).setURL(bannerURL));
                }

                const embed = new EmbedBuilder()
                    .setAuthor({ name: targetUser.tag, iconURL: targetUser.displayAvatarURL({ dynamic: true }) })
                    .setDescription(`🎨 **Profil :** <@${targetUser.id}>`)
                    .setImage(bannerURL)
                    .setFooter({ text: config.footer })
                    .setTimestamp()
                    .setColor(config.color);

                await channel.send({ embeds: [embed], components: [row] });
            } catch (error) {
                console.error(`Erreur Banner :`, error);
            }
        }
    }, parseInt(config.time2));
});

client.login(process.env.TOKEN);