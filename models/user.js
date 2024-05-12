const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

//it automatically creates username, hash, salt and pass
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
