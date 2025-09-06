/*
import { DataAPIClient } from "@datastax/astra-db-ts";
import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";
import OpenAI from "openai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import "dotenv/config";

type similarityMetric = "dot_product" | "cosine" | "euclidean";

const {
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_COLLECTION,
  ASTRA_DB_API_ENDPOINT,
  ASTRA_DB_APPLICATION_TOKEN,
  OPENAI_API_KEY,
} = process.env;

const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

const Data = [
  // Your list of URLs
];

const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN);
const db = client.db(ASTRA_DB_API_ENDPOINT!, { namespace: ASTRA_DB_NAMESPACE! });

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 512,
  chunkOverlap: 100,
});

const createCollection = async (similarityMetric: similarityMetric = "dot_product") => {
  try {
    const res = await db.createCollection(ASTRA_DB_COLLECTION!, {
      vector: {
        dimension: 1536,
        metric: similarityMetric,
      },
    });
    console.log("Collection created:", res);
  } catch (error) {
    console.error("Error creating collection:", error);
  }
};

const scrapePage = async (url: string): Promise<string> => {
  try {
    const loader = new PuppeteerWebBaseLoader(url, {
      launchOptions: { headless: true },
      gotoOptions: { waitUntil: "domcontentloaded" },
      evaluate: async (page, browser) => {
        const content = await page.evaluate(() => document.body.innerText || "");
        await browser.close();
        return content;
      },
    });
    const rawContent = await loader.scrape();
    return rawContent ? rawContent.trim() : "";
  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return "";
  }
};

const loadSampleData = async () => {
  try {
    const collection = await db.collection(ASTRA_DB_COLLECTION!);
    for (const url of Data) {
      console.log(`Scraping: ${url}`);
      const content = await scrapePage(url);
      if (!content) {
        console.warn(`No content scraped from ${url}`);
        continue;
      }

      const chunks = await splitter.splitText(content);
      for (const chunk of chunks) {
        try {
          const embeddingResponse = await openai.embeddings.create({
            model: "text-embedding-3-large", // use a valid current model name
            input: chunk,
          });
          const vector = embeddingResponse.data[0].embedding;

          const res = await collection.insertOne({
            $vector: vector,
            $text: chunk,
          });
          console.log(`Inserted chunk to collection:`, res);
        } catch (err) {
          console.error("Error creating embedding or inserting chunk:", err);
        }
      }
    }
  } catch (error) {
    console.error("Error loading sample data:", error);
  }
};

(async () => {
  await createCollection();
  await loadSampleData();
})();
*/


/*
import { DataAPIClient } from "@datastax/astra-db-ts";
import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";
import OpenAI from "openai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import "dotenv/config";

type similarityMetric = "dot_product" | "cosine" | "euclidean";

const {
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_COLLECTION,
  ASTRA_DB_API_ENDPOINT,
  ASTRA_DB_APPLICATION_TOKEN,
  OPENAI_API_KEY,
} = process.env;

const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

const Data = [
  // Your list of URLs
];

const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN);
const db = client.db(ASTRA_DB_API_ENDPOINT!, { namespace: ASTRA_DB_NAMESPACE! });

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 512,
  chunkOverlap: 100,
});

const createCollection = async (similarityMetric: similarityMetric = "dot_product") => {
  try {
    const res = await db.createCollection(ASTRA_DB_COLLECTION!, {
      vector: {
        dimension: 1536,
        metric: similarityMetric,
      },
    });
    console.log("Collection created:", res);
  } catch (error) {
    console.error("Error creating collection:", error);
  }
};

const scrapePage = async (url: string): Promise<string> => {
  try {
    const loader = new PuppeteerWebBaseLoader(url, {
      launchOptions: { headless: true },
      gotoOptions: { waitUntil: "domcontentloaded" },
      evaluate: async (page, browser) => {
        const content = await page.evaluate(() => document.body.innerText || "");
        await browser.close();
        return content;
      },
    });
    const rawContent = await loader.scrape();
    return rawContent ? rawContent.trim() : "";
  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return "";
  }
};

const loadSampleData = async () => {
  try {
    const collection = await db.collection(ASTRA_DB_COLLECTION!);
    for (const url of Data) {
      console.log(`Scraping: ${url}`);
      const content = await scrapePage(url);
      if (!content) {
        console.warn(`No content scraped from ${url}`);
        continue;
      }

      const chunks = await splitter.splitText(content);
      for (const chunk of chunks) {
        try {
          const embeddingResponse = await openai.embeddings.create({
            model: "text-embedding-3-large", // use a valid current model name
            input: chunk,
          });
          const vector = embeddingResponse.data[0].embedding;

          const res = await collection.insertOne({
            $vector: vector,
            $text: chunk,
          });
          console.log(`Inserted chunk to collection:`, res);
        } catch (err) {
          console.error("Error creating embedding or inserting chunk:", err);
        }
      }
    }
  } catch (error) {
    console.error("Error loading sample data:", error);
  }
};

(async () => {
  await createCollection();
  await loadSampleData();
})();
*/





import { DataAPIClient } from "@datastax/astra-db-ts";
import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";
import OpenAI from "openai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import "dotenv/config";

type similarityMetric = "dot_product" | "cosine" | "euclidean";

const {
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_COLLECTION,
  ASTRA_DB_API_ENDPOINT,
  ASTRA_DB_APPLICATION_TOKEN,
  OPENAI_API_KEY,
} = process.env;

const openai = new OpenAI({ apiKey: OPENAI_API_KEY! });

const Data = [
  'https://en.wikipedia.org/wiki/Formula_One',
  'https://en.wikipedia.org/wiki/International_cricket_in_2020',
  'https://www.espncricinfo.com/live-cricket-score',
  'https://www.cricbuzz.com/cricket-match/live-scores',
  'https://www.livescore.com/en/cricket/',
  'https://www.flashscore.in/cricket/',
  'https://www.espn.in/cricket/scores',
  'https://www.livesport.com/en/',
  'https://www.livescore.in',
  'https://www.flashscore.in/live-scores/',
  'https://www.livescore.com/en/',
  'https://www.sofascore.com',
  'https://www.espn.com',
  'https://www.besoccer.com',
  'https://www.cricbuzz.com/cricket-series/ipl-2025',
  'https://www.espncricinfo.com/series/ipl-2025-1398425',
  'https://www.iplt20.com',
  'https://www.flashscore.in/cricket/indian-premier-league/'
];

const manualDocs = [
  { $text: "Manually added example text chunk 1", $vector: [] },
  { $text: "Manually added example text chunk 2" },
];

const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN!);
const db = client.db(ASTRA_DB_API_ENDPOINT!, { namespace: ASTRA_DB_NAMESPACE! });

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 512,
  chunkOverlap: 100,
});

// Keywords indicative of sports content (adjust list as needed)
const sportsKeywords = ["sport", "cricket", "football", "soccer", "basketball", "tennis", "game", "match", "score", "league", "team", "player", "stadium", "tournament", "athlete", "olympics", "soccer", "hockey", "golf", "baseball", "IPL", "FIFA", "Formula One"];

function isSportsContent(text: string): boolean {
  const textLower = text.toLowerCase();
  return sportsKeywords.some(keyword => textLower.includes(keyword));
}

async function createCollectionIfNotExists(metric: similarityMetric = "dot_product") {
  try {
    await db.createCollection(ASTRA_DB_COLLECTION!, {
      vector: { dimension: 1536, metric },
    });
    console.log(`Collection '${ASTRA_DB_COLLECTION}' created.`);
  } catch (error: any) {
    if (error.message.includes("already exists")) {
      console.log(`Collection '${ASTRA_DB_COLLECTION}' already exists.`);
    } else {
      console.error("Error creating collection:", error);
      throw error;
    }
  }
}

async function scrapePage(url: string): Promise<string> {
  try {
    const loader = new PuppeteerWebBaseLoader(url, {
      launchOptions: { headless: true },
      gotoOptions: { waitUntil: "domcontentloaded" },
      evaluate: async (page, browser) => {
        const content = await page.evaluate(() => document.body.innerText || "");
        await browser.close();
        return content;
      },
    });
    const rawContent = await loader.scrape();
    return rawContent?.trim() || "";
  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return "";
  }
}

async function insertManualDocuments(collection: any) {
  for (const doc of manualDocs) {
    try {
      if (!doc.$vector || doc.$vector.length === 0) {
        const embeddingResponse = await openai.embeddings.create({
          model: "text-embedding-3-large",
          input: doc.$text,
        });
        doc.$vector = embeddingResponse.data[0].embedding;
      }
      const res = await collection.insertOne(doc);
      console.log("Inserted manual document:", res);
    } catch (err) {
      console.error("Error inserting manual document:", err);
    }
  }
}

async function loadSampleData() {
  try {
    const collection = await db.collection(ASTRA_DB_COLLECTION!);

    // Insert manual docs
    await insertManualDocuments(collection);

    // Scrape, split, filter by sports keywords, embed, insert
    for (const url of Data) {
      console.log(`Scraping: ${url}`);
      const content = await scrapePage(url);
      if (!content) {
        console.warn(`No content scraped from ${url}`);
        continue;
      }
      const chunks = await splitter.splitText(content);
      for (const chunk of chunks) {
        // Filter: insert only sports-related chunks
        if (!isSportsContent(chunk)) {
          console.log("Skipped non-sports chunk");
          continue;
        }
        try {
          const embeddingResponse = await openai.embeddings.create({
            model: "text-embedding-3-large",
            input: chunk,
          });
          const vector = embeddingResponse.data[0].embedding;

          const res = await collection.insertOne({
            $vector: vector,
            $text: chunk,
          });
          console.log("Inserted sports chunk to collection:", res);
        } catch (err) {
          console.error("Error embedding or inserting chunk:", err);
        }
      }
    }
  } catch (error) {
    console.error("Error loading sample data:", error);
  }
}

(async () => {
  console.log({
    ASTRA_DB_NAMESPACE,
    ASTRA_DB_COLLECTION,
    ASTRA_DB_API_ENDPOINT,
    ASTRA_DB_APPLICATION_TOKEN: ASTRA_DB_APPLICATION_TOKEN ? "Loaded" : "Missing",
    OPENAI_API_KEY: OPENAI_API_KEY ? "Loaded" : "Missing",
  });

  await createCollectionIfNotExists();
  await loadSampleData();
})();

