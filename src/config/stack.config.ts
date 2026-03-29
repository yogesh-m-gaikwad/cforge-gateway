export const STACKS = {
  nestjs: {
    auth: "http://localhost:3001",
    workspace: "http://localhost:3002",
    project: "http://localhost:3003",
    drawing: "http://localhost:3004",
    analysis: "http://localhost:3005",
    export: "http://localhost:3006",
    collab: "http://localhost:3007",
  },
  go: {
    auth: "http://localhost:4001",
  },
};

export const getActiveStack = () => {
  const stack = process.env.ACTIVE_STACK || "nestjs";
  return STACKS[stack];
};
