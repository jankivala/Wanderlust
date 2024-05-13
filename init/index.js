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
      owner = new User(ownerData);
      await owner.save();
    }

    const listings = await Listing.find();

    for(let listing of listings) {
      listing.owner = owner._id
      await listing.save()
    }

    // Insert data
    const result = await collection.insertMany(initData.data);
    // initData.data = initData.data.map((obj) => ({
    //   ...obj,
    //   owner: owner._id,
    // }));

    console.log(`${result.insertedCount} documents inserted.`);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
};

const ownerData = { email: "admin@gmail.com", username: "admin" };

initDB(ownerData);
