import "dotenv/config";

import {
  createSignerFromKeypair,
  publicKey,
  signerIdentity,
} from "@metaplex-foundation/umi";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";

import {
  createMetadataAccountV3,
  CreateMetadataAccountV3InstructionAccounts,
  CreateMetadataAccountV3InstructionArgs,
  DataV2Args,
} from "@metaplex-foundation/mpl-token-metadata";

import bs58 from "bs58";

import wallet from "../../devnet-wallet.json";

// Paste your SPL mint address from spl_init.ts
const mintAddress = publicKey("3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk");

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

(async () => {
  try {
    console.log("\n====================================");
    console.log("ADDING SPL TOKEN METADATA");
    console.log("====================================");

    // Metadata instruction accounts
    const accounts: CreateMetadataAccountV3InstructionAccounts = {
      mint: mintAddress,
      mintAuthority: signer,
    };

    // Token metadata
    const metadata: DataV2Args = {
      name: "Shabih Token",
      symbol: "SHB",
      uri: "https://example.com/token.json",
      sellerFeeBasisPoints: 0,
      creators: null,
      collection: null,
      uses: null,
    };

    // Metadata creation args
    const args: CreateMetadataAccountV3InstructionArgs = {
      data: metadata,
      isMutable: true,
      collectionDetails: null,
    };

    // Create metadata transaction
    const transaction = createMetadataAccountV3(umi, {
      ...accounts,
      ...args,
    });

    // Send transaction
    const result = await transaction.sendAndConfirm(umi);

    // Convert signature to base58
    const signature = bs58.encode(Buffer.from(result.signature));

    console.log("Metadata added successfully");
    console.log("Mint Address:", mintAddress);
    console.log("Token Name:", metadata.name);
    console.log("Symbol:", metadata.symbol);
    console.log("Transaction Signature:", signature);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to add metadata");
    console.error(error);
  }
})();
