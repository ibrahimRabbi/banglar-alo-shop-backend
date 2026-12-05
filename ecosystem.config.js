module.exports = {
    apps: [
        {
            name: 'banglarAloShop-backend',
            script: './dist/server.js',
            args: 'start',
            env: {
                NODE_ENV: 'production',
            },
        },
    ],
};