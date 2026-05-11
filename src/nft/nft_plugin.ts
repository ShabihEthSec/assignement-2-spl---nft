import "dotenv/config";

import {
  createSignerFromKeypair,
  publicKey,
  signerIdentity,
} from "@metaplex-foundation/umi";

import { base58 } from "@metaplex-foundation/umi/serializers";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";

import { addPlugin, mplCore } from "@metaplex-foundation/mpl-core";

import wallet from "../../devnet-wallet.json";

// Create UMI instance
const umi = createUmi(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Load local wallet
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));

// Create signer
const signer = createSignerFromKeypair(umi, keypair);

// Set signer identity
umi.use(signerIdentity(signer));

// Load MPL Core
umi.use(mplCore());

(async () => {
  try {
    console.log("\n====================================");
    console.log("ADDING ATTRIBUTES PLUGIN");
    console.log("====================================");

    // Paste NFT asset address from nft_mint.ts
    const assetAddress = publicKey(
      "2VAsyBe7dLWKxecU2ecMaunJ43Q5AE9TZETATfQYbpAn",
    );

    // Add Attributes plugin
    const transaction = await addPlugin(umi, {
      asset: assetAddress,

      plugin: {
        type: "Attributes",

        attributeList: [
          {
            key: "rarity",
            value: "legendary",
          },
          {
            key: "creator",
            value: "shabih",
          },
          {
            key: "batch",
            value: "q2",
          },
        ],
      },
    }).sendAndConfirm(umi);

    // Deserialize signature
    const signature = base58.deserialize(transaction.signature)[0];

    console.log("Plugin added successfully");
    console.log("NFT Asset:", assetAddress);
    console.log("Transaction Signature:", signature);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to add plugin");
    console.error(error);
  }
})();
