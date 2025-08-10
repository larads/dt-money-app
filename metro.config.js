const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const config = getDefaultConfig(__dirname)

// Add support for .sql files (required for Drizzle ORM)
config.resolver.sourceExts.push('sql')

module.exports = withNativeWind(config, { input: './src/styles/global.css' })