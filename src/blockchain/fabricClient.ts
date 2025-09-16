import { Gateway, Wallets } from "fabric-network";
import fs from "fs";
import path from "path";

const ccpPath = path.resolve(process.env.FABRIC_CONNECTION!);

export const getGateway = async () => {
  const ccp = JSON.parse(fs.readFileSync(ccpPath, "utf8"));
  const wallet = await Wallets.newFileSystemWallet(process.env.FABRIC_WALLET!);
  const gateway = new Gateway();
  await gateway.connect(ccp, {
    wallet,
    identity: process.env.FABRIC_USER!,
    discovery: { enabled: true, asLocalhost: true },
  });
  return gateway;
};

export const submitEvent = async (batchId: string, eventType: string, eventData: any) => {
  const gateway = await getGateway();
  const network = await gateway.getNetwork(process.env.FABRIC_CHANNEL!);
  const contract = network.getContract(process.env.FABRIC_CONTRACT!);
  const res = await contract.submitTransaction(
    "createEvent",
    batchId,
    eventType,
    JSON.stringify(eventData)
  );
  await gateway.disconnect();
  return JSON.parse(res.toString());
};

export const getBatchHistory = async (batchId: string) => {
  const gateway = await getGateway();
  const network = await gateway.getNetwork(process.env.FABRIC_CHANNEL!);
  const contract = network.getContract(process.env.FABRIC_CONTRACT!);
  const res = await contract.evaluateTransaction("getHistory", batchId);
  await gateway.disconnect();
  return JSON.parse(res.toString());
};
