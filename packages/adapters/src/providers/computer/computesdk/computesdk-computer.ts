import { DEFAULT_COMPUTER_SCREEN } from "@rakazo/core";
import type { ComputerProviderDefinition } from "../../../computers/computer-provider-descriptor.js";
import { raw } from "../../../computers/computer-provider-descriptor.js";

export const computesdkComputer: ComputerProviderDefinition = {
  capabilities: {
    terminal: true,
    inPlaceUpdate: true,
    nativeShell: false,
    runsOnUserMachine: false,
    screen: DEFAULT_COMPUTER_SCREEN,
    serverHomeMount: "never",
    serverOwnsStoredTeamHome: true,
    storedHomeIsBackup: false,
  },
  env: {
    computesdkApiKey: { name: "COMPUTE_API_KEY", read: raw, required: true },
    computesdkImage: { name: "COMPUTESDK_IMAGE" },
    computesdkTemplateId: { name: "COMPUTESDK_TEMPLATE_ID" },
    computesdkSnapshotId: { name: "COMPUTESDK_SNAPSHOT_ID" },
  },
  settings: {
    displayName: "ComputeSDK",
    fields: [{ key: "apiKey", option: "computesdkApiKey", label: "API key", kind: "secret" }],
  },
  async create(opts) {
    const [{ ComputeSdkSandboxProvider }, { platform }] = await Promise.all([
      import("./computesdk-sandbox.js"),
      import("computesdk"),
    ]);
    return new ComputeSdkSandboxProvider({
      provider: platform({ apiKey: opts.computesdkApiKey! }),
      backend: "platform",
      image: opts.computesdkImage,
      templateId: opts.computesdkTemplateId,
      snapshotId: opts.computesdkSnapshotId,
    });
  },
};
