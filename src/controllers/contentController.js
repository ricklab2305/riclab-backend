import { Content } from "../models/Content.js";
import { defaultContentMap } from "../utils/defaultContent.js";

export const getContentByKey = async (req, res) => {
  const { key } = req.params;
  const content = await Content.findOne({ key });

  if (!content && defaultContentMap[key]) {
    return res.json({
      key,
      title: key,
      data: defaultContentMap[key]
    });
  }

  if (!content) {
    return res.status(404).json({ message: "Content not found" });
  }

  res.json(content);
};

export const updateContentByKey = async (req, res) => {
  const { key } = req.params;
  const { title, data } = req.body;

  const content = await Content.findOneAndUpdate(
    { key },
    { key, title, data },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  res.json(content);
};
