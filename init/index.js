const mongoose = require("mongoose");
const initData = require("./data.js");
const { MongoClient, ServerApiVersion } = require("mongodb");
const User = require("../models/user.js");
const Listing = require("../models/listing.js");

const uri =
  "mongodb+srv://delta-student:VePwJGPICKzPN4M1@cluster0.flyjbge.mongodb.net/wanderlust?retryWrites=true&w=majority&appName=Cluster0";

main()
  .then((res) => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(uri);
}

const initDB = async () => {
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });

  try {
    await client.connect();
    const database = client.db("wanderlust");
    const collection = database.collection("listings");

    let owner = await User.findOne({ username: "admin" });

     if (!owner) {
      module.exports.signup = async (req, res, next) => {
        try {
          let { username, email, password } = req.body;
          const owner = new User({ email, username });

          let registeredUser = await User.register(owner, password);
          console.log(registeredUser);
          
          req.login(registeredUser, (error) => {
            if (error) {
              return next(error);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
          });
        } catch (err) {
          req.flash("error", err.message);
          res.redirect("/signup");
        }
      };
    }

    const listings = await Listing.find();

    for (let listing of listings) {
      listing.owner = owner._id;
      await listing.save();
    }

    // Insert data
    const result = await collection.insertMany(
      initData.data.map((obj) => ({
        ...obj,
        owner: owner,
      }))
    );

    console.log(`${result.insertedCount} documents inserted.`);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
};

initDB();
