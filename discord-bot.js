const { Client, GatewayIntentBits, SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const axios = require('axios');
require('dotenv').config();

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages] });

const API_URL = process.env.API_URL || 'http://localhost:3000';
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID;

// تسجيل الأوامر
const commands = [
  new SlashCommandBuilder()
    .setName('activate')
    .setDescription('طلب تفعيل في السيرفر')
    .addStringOption(option =>
      option.setName('type')
        .setDescription('نوع التفعيل')
        .setRequired(true)
        .addChoices(
          { name: 'مجاني', value: 'free' },
          { name: 'فوري', value: 'premium' }
        )
    ),

  new SlashCommandBuilder()
    .setName('status')
    .setDescription('التحقق من حالة طلبك'),

  new SlashCommandBuilder()
    .setName('help')
    .setDescription('عرض المساعدة'),
];

client.on('ready', () => {
  console.log(`✅ بوت Discord متصل: ${client.user.tag}`);
  
  // تسجيل الأوامر
  const guild = client.guilds.cache.get(GUILD_ID);
  if (guild) {
    guild.commands.set(commands);
    console.log('✅ تم تسجيل الأوامر');
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName, user } = interaction;

  try {
    if (commandName === 'activate') {
      const type = interaction.options.getString('type');
      
      // إرسال طلب للخادم
      const response = await axios.post(`${API_URL}/api/trpc/activation.requestFree`, {
        json: {
          discordUsername: user.username,
          discordId: user.id,
        },
      });

      const embed = new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ تم استقبال طلبك')
        .setDescription(`تم استقبال طلب التفعيل ${type === 'free' ? 'المجاني' : 'الفوري'}`)
        .addFields(
          { name: 'اسم المستخدم', value: user.username, inline: true },
          { name: 'نوع التفعيل', value: type === 'free' ? 'مجاني' : 'فوري', inline: true },
          { name: 'الحالة', value: '⏳ قيد الانتظار', inline: true }
        )
        .setFooter({ text: 'سيتم إخطارك عند قبول الطلب' })
        .setTimestamp();

      await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    else if (commandName === 'status') {
      // التحقق من حالة الطلب
      const response = await axios.get(`${API_URL}/api/trpc/activation.getByDiscordId`, {
        params: { json: { discordId: user.id } },
      });

      const activations = response.data;
      
      if (activations.length === 0) {
        const embed = new EmbedBuilder()
          .setColor('#FF0000')
          .setTitle('❌ لا توجد طلبات')
          .setDescription('لم تقم بأي طلب تفعيل بعد');
        
        return await interaction.reply({ embeds: [embed], ephemeral: true });
      }

      const latest = activations[0];
      const statusEmoji = {
        pending: '⏳',
        completed: '✅',
        failed: '❌'
      };

      const statusText = {
        pending: 'قيد الانتظار',
        completed: 'تم القبول',
        failed: 'تم الرفض'
      };

      const embed = new EmbedBuilder()
        .setColor(latest.status === 'completed' ? '#00FF00' : latest.status === 'pending' ? '#FFFF00' : '#FF0000')
        .setTitle('📊 حالة طلبك')
        .addFields(
          { name: 'الحالة', value: `${statusEmoji[latest.status]} ${statusText[latest.status]}`, inline: true },
          { name: 'النوع', value: latest.type === 'free' ? 'مجاني' : 'فوري', inline: true },
          { name: 'تاريخ الطلب', value: new Date(latest.createdAt).toLocaleString('ar-SA'), inline: false }
        );

      await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    else if (commandName === 'help') {
      const embed = new EmbedBuilder()
        .setColor('#0099FF')
        .setTitle('📖 المساعدة')
        .setDescription('الأوامر المتاحة:')
        .addFields(
          { name: '/activate', value: 'طلب تفعيل في السيرفر', inline: false },
          { name: '/status', value: 'التحقق من حالة طلبك', inline: false },
          { name: '/help', value: 'عرض هذه الرسالة', inline: false }
        )
        .setFooter({ text: 'لأي مساعدة إضافية، تواصل مع الإدارة' });

      await interaction.reply({ embeds: [embed], ephemeral: true });
    }
  } catch (error) {
    console.error('❌ خطأ:', error.message);
    
    const embed = new EmbedBuilder()
      .setColor('#FF0000')
      .setTitle('❌ حدث خطأ')
      .setDescription('حدث خطأ أثناء معالجة طلبك. يرجى المحاولة لاحقاً');

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
});

// معالج الأخطاء
client.on('error', error => {
  console.error('❌ خطأ في البوت:', error);
});

process.on('unhandledRejection', error => {
  console.error('❌ خطأ غير معالج:', error);
});

// تسجيل الدخول
client.login(DISCORD_TOKEN);

console.log('🚀 بوت Discord يبدأ التشغيل...');
