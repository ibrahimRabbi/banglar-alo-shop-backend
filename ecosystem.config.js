module.exports = {
    apps: [
        {
            name: 'banglarAloShop-backend',
            script: './dist/server.js',
            env: {
                NODE_ENV: 'production',
            },
        },
    ],
};