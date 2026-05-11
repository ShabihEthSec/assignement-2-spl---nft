import "dotenv/config";

import {
  address,
  appendTransactionMessageInstructions,
  assertIsTransactionWithBlockhashLifetime,
  createKeyPairSignerFromBytes,
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  createTransactionMessage,
  getSignatureFromTransaction,
  sendAndConfirmTransactionFactory,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
} from "@solana/kit";

import {
  findAssociatedTokenPda,
  getCreateAssociatedTokenInstructionAsync,
  getMintToInstruction,
  TOKEN_PROGRAM_ADDRESS,
} from "@solana-program/token";

import wallet from "../../devnet-wallet.json";

// Create RPC connection
const rpc = createSolanaRpc(
  process.env.SOLANA_RPC_URL ?? "https://api.devnet.solana.com",
);

// Create WebSocket subscriptions
const rpcSubscriptions = createSolanaRpcSubscriptions(
  process.env.SOLANA_WS_URL ?? "wss://api.devnet.solana.com",
);

// Token decimals multiplier (9 decimals)
const TOKEN_DECIMALS = 1_000_000_000n;

// Amount to mint
const TOKEN_SUPPLY = 1_000_000n;

// Paste your mint address from spl_init.ts
const mintAddress = address("3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk");

(async () => {
  try {
    console.log("\n====================================");
    console.log("MINTING SPL TOKENS");
    console.log("====================================");

    // Load wallet signer
    const signer = await createKeyPairSignerFromBytes(new Uint8Array(wallet));

    // Derive Associated Token Account
    const [associatedTokenAccount] = await findAssociatedTokenPda({
      mint: mintAddress,
      owner: signer.address,
      tokenProgram: TOKEN_PROGRAM_ADDRESS,
    });

    console.log("Associated Token Account:", associatedTokenAccount);

    // Create ATA instruction
    const createAtaInstruction = await getCreateAssociatedTokenInstructionAsync(
      {
        payer: signer,
        mint: mintAddress,
        owner: signer.address,
      },
    );

    // Mint token instruction
    const mintToInstruction = getMintToInstruction({
      mint: mintAddress,
      token: associatedTokenAccount,
      mintAuthority: signer,
      amount: TOKEN_SUPPLY * TOKEN_DECIMALS,
    });

    // Get latest blockhash
    const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

    // Create transaction
    const transaction = createTransactionMessage({ version: 0 });

    // Set fee payer
    const transactionWithFeePayer = setTransactionMessageFeePayerSigner(
      signer,
      transaction,
    );

    // Set transaction lifetime
    const transactionWithLifetime = setTransactionMessageLifetimeUsingBlockhash(
      latestBlockhash,
      transactionWithFeePayer,
    );

    // Append instructions
    const transactionWithInstructions = appendTransactionMessageInstructions(
      [createAtaInstruction, mintToInstruction],
      transactionWithLifetime,
    );

    // Sign transaction
    const signedTransaction = await signTransactionMessageWithSigners(
      transactionWithInstructions,
    );

    // Safety assertion
    assertIsTransactionWithBlockhashLifetime(signedTransaction);

    // Extract signature
    const signature = getSignatureFromTransaction(signedTransaction);

    // Send transaction
    const sendAndConfirm = sendAndConfirmTransactionFactory({
      rpc,
      rpcSubscriptions,
    });

    await sendAndConfirm(signedTransaction, {
      commitment: "confirmed",
    });

    console.log("Tokens minted successfully");
    console.log("Mint Address:", mintAddress);
    console.log("Minted Supply:", TOKEN_SUPPLY.toString(), "SHB");
    console.log("ATA Address:", associatedTokenAccount);
    console.log("Transaction Signature:", signature);
    console.log("====================================\n");
  } catch (error) {
    console.error("Failed to mint SPL tokens");
    console.error(error);
  }
})();
