const config = {
  db: "mongodb+srv://diogocostaofc3_db_user:DUnDIsx90jlIT3NM@cluster0.b1nx2iw.mongodb.net/",
  secret: "supersecret",
  expiresPassword: 86400, // expires in 24hours
  saltRounds: 10,
};

module.exports = config;
