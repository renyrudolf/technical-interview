/*
Paste the relevant parts into your Node-RED settings.js if you want:
1) audit logs to persist across restarts
2) optional protection for the editor / dashboard

Do not paste this file as-is without adapting usernames / password hashes.
*/

module.exports = {
  contextStorage: {
    default: {
      module: "localfilesystem"
    }
  },

  // Example only. Replace the password hash with your own bcrypt hash.
  // adminAuth: {
  //   type: "credentials",
  //   users: [{
  //     username: "admin",
  //     password: "$2b$08$replace-with-real-hash",
  //     permissions: "*"
  //   }]
  // },

  // Example only. Replace with your own values if you want to protect /ui too.
  // httpNodeAuth: {
  //   user: "admin",
  //   pass: "$2b$08$replace-with-real-hash"
  // }
};
