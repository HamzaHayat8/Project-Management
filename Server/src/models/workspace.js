import mongoose from "mongoose";

const workSpaceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
    // description: {
    //   type: String,
    //   required: true,
    // },
    // settings: {
    //   type: Object,
    //   required: false,
    // },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    image_url: {
      type: String,
      required: false,
    },
    members: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    ],
    projects: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: false },
    ],
  },
  {
    timestamps: true,
  }
);

const Workspace = mongoose.model("Workspace", workSpaceSchema);

export default Workspace;
