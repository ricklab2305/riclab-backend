export const createCrudController = (Model, options = {}) => {
  const sort = options.sort || { createdAt: -1 };
  const populate = options.populate || [];

  const applyPopulate = (query) =>
    populate.reduce((current, path) => current.populate(path), query);

  return {
    list: async (req, res) => {
      const filter = options.publicFilter && !req.user ? options.publicFilter : {};
      const items = await applyPopulate(Model.find(filter).sort(sort));
      res.json(items);
    },
    get: async (req, res) => {
      const item = await applyPopulate(Model.findById(req.params.id));
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      res.json(item);
    },
    create: async (req, res) => {
      const item = await Model.create(req.body);
      res.status(201).json(item);
    },
    update: async (req, res) => {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      res.json(item);
    },
    remove: async (req, res) => {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      res.json({ message: `${Model.modelName} deleted` });
    }
  };
};
