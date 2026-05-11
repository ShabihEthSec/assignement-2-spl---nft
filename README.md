# Assignment 2 - SPL Token & MPL Core NFT

This project demonstrates the complete workflow for creating SPL tokens and NFTs on Solana Devnet using modern Solana tooling and Metaplex standards.

The project includes:

- SPL token mint creation
- SPL token metadata creation
- SPL token minting
- SPL token transfer
- NFT image upload using Irys
- NFT metadata upload using Irys
- NFT minting using MPL Core
- MPL Core Attributes Plugin integration

---

# Tech Stack

- TypeScript
- @solana/kit
- @solana-program/token
- @metaplex-foundation/mpl-core
- UMI
- Irys Uploader

---

# Project Structure

```bash
src/
├── spl/
│   ├── spl_init.ts
│   ├── spl_metadata.ts
│   ├── spl_mint.ts
│   └── spl_transfer.ts
│
└── nft/
    ├── nft_image.ts
    ├── nft_metadata.ts
    ├── nft_mint.ts
    └── nft_plugin.ts
```

---

# SPL Token Workflow

## 1. Create SPL Mint

Creates a new SPL token mint account on Solana Devnet.

```bash
npx tsx src/spl/spl_init.ts
```

### Output

```txt
====================================
SPL TOKEN MINT CREATED SUCCESSFULLY
====================================
Mint Address: 3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk
Decimals: 9
Transaction Signature: HgA3Vyo3zkUiXn24abgYNYRnWY4yfu2HHG8uENL5yvef22JaeKRUbLnM3JnbxRrRCo6T9uzRLu3yPSnB8GebFne
Network: Devnet
====================================
```

---

## 2. Add SPL Metadata

Adds token metadata using Metaplex Token Metadata.

Metadata includes:

- Token Name
- Symbol
- Metadata URI

```bash
npx tsx src/spl/spl_metadata.ts
```

### Output

```txt
====================================
ADDING SPL TOKEN METADATA
====================================
Metadata added successfully
Mint Address: 3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk
Token Name: Shabih Token
Symbol: SHB
Transaction Signature: 5NJSJ9cBpJc6BgSUafYNc1ay5uFjNRaHHf2yxrK9hYaY9WtFvvSEezMnqFK5UEjoGoCUH2cNj9Z3BLq3bbW6ie35
====================================
```

---

## 3. Mint SPL Tokens

Creates an Associated Token Account (ATA) and mints token supply.

```bash
npx tsx src/spl/spl_mint.ts
```

### Output

```txt
====================================
MINTING SPL TOKENS
====================================
Associated Token Account: EJBk78kigfkZz2p5AjARvzpBA939wkaNQZS3MyDC8oJ6
Tokens minted successfully
Mint Address: 3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk
Minted Supply: 1000000 SHB
ATA Address: EJBk78kigfkZz2p5AjARvzpBA939wkaNQZS3MyDC8oJ6
Transaction Signature: 5gHDRxLaFwHejRfqLEA3MvbcDxu48oS3VuNA2QR86qxSDYEPS9ac24EJ5BdMuEcby2KGk8gGzTHYyehtJh6RCJ8p
====================================
```

---

## 4. Transfer SPL Tokens

Transfers SPL tokens between wallets using Associated Token Accounts.

```bash
npx tsx src/spl/spl_transfer.ts
```

### Output

```txt
====================================
TRANSFERRING SPL TOKENS
====================================
Sender ATA: EJBk78kigfkZz2p5AjARvzpBA939wkaNQZS3MyDC8oJ6
Recipient ATA: CNcMoXBDKX2H1kXiztGbjpLhqbvymYKdffWwkxneZPiW
Transfer completed successfully
Mint Address: 3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk
Transferred Amount: 1 SHB
Recipient: 5WriGy5vezTL3JZ5uDixMX1iXQtXwy1xddEPz2ExMTnJ
Transaction Signature: 3cvZkTCDsns2LNA8XZQbNCxPTT9PTNmJ5aRYyKjnHc18NtkAvpZxxJwEKgYJuThkk2opNenRRd6tjbi3RD37Qz8q
====================================
```

---

# SPL Token Details

## Token Information

| Property   | Value        |
| ---------- | ------------ |
| Token Name | Shabih Token |
| Symbol     | SHB          |
| Decimals   | 9            |
| Network    | Devnet       |

---

## SPL Mint Address

```txt
3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk
```

---

## Associated Token Account (ATA)

```txt
EJBk78kigfkZz2p5AjARvzpBA939wkaNQZS3MyDC8oJ6
```

---

# NFT Workflow (MPL Core)

## 1. Upload NFT Image

Uploads NFT image to Irys permanent storage.

```bash
npx tsx src/nft/nft_image.ts
```

### Output

```txt
====================================
UPLOADING NFT IMAGE
====================================
Image uploaded successfully
Image URI: https://gateway.irys.xyz/HDm4yuTkRPpf1HQBogMDkr9521sh4s37pnMkz2qiqpwH
====================================
```

---

## 2. Upload NFT Metadata

Uploads NFT metadata JSON to Irys.

```bash
npx tsx src/nft/nft_metadata.ts
```

### Output

```txt
====================================
UPLOADING NFT METADATA
====================================
Metadata uploaded successfully
Metadata URI: https://gateway.irys.xyz/CPsWGxxGqsLhkxn13CyHstygGT2gEDEnrNvpAekZfueJ
====================================
```

---

## 3. Mint MPL Core NFT

Creates an NFT asset using MPL Core.

```bash
npx tsx src/nft/nft_mint.ts
```

### Output

```txt
====================================
MINTING MPL CORE NFT
====================================
NFT minted successfully
NFT Asset Address: 2VAsyBe7dLWKxecU2ecMaunJ43Q5AE9TZETATfQYbpAn
Metadata URI: https://gateway.irys.xyz/CPsWGxxGqsLhkxn13CyHstygGT2gEDEnrNvpAekZfueJ
Transaction Signature: 3BicboC9jEyK2trKxhRu3M2k2TK6DA8njRH3VkSTqZGCp7vQR1Bbw7ABe6zUxSEuzttyuGPEeRP15HuHmFpGYWnR
====================================
```

---

## 4. Add MPL Core Attributes Plugin

Adds an `Attributes` plugin to the MPL Core NFT asset.

```bash
npx tsx src/nft/nft_plugin.ts
```

### Output

```txt
====================================
ADDING ATTRIBUTES PLUGIN
====================================
Plugin added successfully
NFT Asset: 2VAsyBe7dLWKxecU2ecMaunJ43Q5AE9TZETATfQYbpAn
Transaction Signature: 4XG8569fUrMbcETELQKfVkzrfxhdXd6NpZU8TVv7LvyoZ3YUWYYCSekHg6nvQtz5FYSwPjmrJMUzT7jD89PmgAxy
====================================
```

---

# MPL Core Plugin Used

This project uses the `Attributes` plugin from MPL Core.

Added attributes:

- rarity = legendary
- creator = shabih
- batch = q2

---

# NFT Details

## NFT Asset Address

```txt
2VAsyBe7dLWKxecU2ecMaunJ43Q5AE9TZETATfQYbpAn
```

---

## NFT Image URI

```txt
https://gateway.irys.xyz/HDm4yuTkRPpf1HQBogMDkr9521sh4s37pnMkz2qiqpwH
```

---

## NFT Metadata URI

```txt
https://gateway.irys.xyz/CPsWGxxGqsLhkxn13CyHstygGT2gEDEnrNvpAekZfueJ
```

---

## NFT Mint Transaction Signature

```txt
3BicboC9jEyK2trKxhRu3M2k2TK6DA8njRH3VkSTqZGCp7vQR1Bbw7ABe6zUxSEuzttyuGPEeRP15HuHmFpGYWnR
```

---

## Plugin Transaction Signature

```txt
4XG8569fUrMbcETELQKfVkzrfxhdXd6NpZU8TVv7LvyoZ3YUWYYCSekHg6nvQtz5FYSwPjmrJMUzT7jD89PmgAxy
```

---

# Setup

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file:

```env
SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_WS_URL=wss://api.devnet.solana.com
```

---

# Wallet Setup

Place your exported Solana Devnet wallet as:

```bash
devnet-wallet.json
```

in the project root.

---

# Solana Explorer Links

## SPL Mint

https://explorer.solana.com/address/3hffnU92w9tSKnkpEpcq1uYSwCZkansZcYcirCmDx1Fk?cluster=devnet

---

## SPL Mint Transaction

https://explorer.solana.com/tx/HgA3Vyo3zkUiXn24abgYNYRnWY4yfu2HHG8uENL5yvef22JaeKRUbLnM3JnbxRrRCo6T9uzRLu3yPSnB8GebFne?cluster=devnet

---

## SPL Metadata Transaction

https://explorer.solana.com/tx/5NJSJ9cBpJc6BgSUafYNc1ay5uFjNRaHHf2yxrK9hYaY9WtFvvSEezMnqFK5UEjoGoCUH2cNj9Z3BLq3bbW6ie35?cluster=devnet

---

## SPL Mint Tokens Transaction

https://explorer.solana.com/tx/5gHDRxLaFwHejRfqLEA3MvbcDxu48oS3VuNA2QR86qxSDYEPS9ac24EJ5BdMuEcby2KGk8gGzTHYyehtJh6RCJ8p?cluster=devnet

---

## SPL Transfer Transaction

https://explorer.solana.com/tx/3cvZkTCDsns2LNA8XZQbNCxPTT9PTNmJ5aRYyKjnHc18NtkAvpZxxJwEKgYJuThkk2opNenRRd6tjbi3RD37Qz8q?cluster=devnet

---

## NFT Asset

https://explorer.solana.com/address/2VAsyBe7dLWKxecU2ecMaunJ43Q5AE9TZETATfQYbpAn?cluster=devnet

---

## NFT Mint Transaction

https://explorer.solana.com/tx/3BicboC9jEyK2trKxhRu3M2k2TK6DA8njRH3VkSTqZGCp7vQR1Bbw7ABe6zUxSEuzttyuGPEeRP15HuHmFpGYWnR?cluster=devnet

---

## NFT Plugin Transaction

https://explorer.solana.com/tx/4XG8569fUrMbcETELQKfVkzrfxhdXd6NpZU8TVv7LvyoZ3YUWYYCSekHg6nvQtz5FYSwPjmrJMUzT7jD89PmgAxy?cluster=devnet

---

# Concepts Covered

- SPL Token Program
- Mint Accounts
- Associated Token Accounts (ATA)
- Token Metadata Program
- SPL Token Minting
- SPL Token Transfers
- MPL Core Assets
- MPL Core Plugins
- Attributes Plugin
- Solana Transactions
- UMI Signers
- Irys Permanent Storage
- NFT Metadata Standards

---

# Author

Mohd Shabihul Hasan Khan (ShabihEthSec)
