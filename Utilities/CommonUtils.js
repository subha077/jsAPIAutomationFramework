import fs, { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';


// Emulate __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function jsonFileToString(relativePath) {
  try {
    const absolutePath = path.resolve(__dirname, relativePath);
    const fileContent = await readFile(absolutePath, 'utf8');
    const json = JSON.parse(fileContent);
    return JSON.stringify(json);
  } catch (error) {
    console.error('❌ Error reading or parsing JSON file:', error.message);
    return null;
  }
}

/**
 * Read JSON object from a file path
 */
export async function obtainJsonObjectFromFile(inputFilePath) {
    try {
        const fileContent = await fs.readFile(inputFilePath, 'utf-8');
        const jsonObject = JSON.parse(fileContent);
        return jsonObject;
    } catch (error) {
        console.error('Error reading or parsing file:', error);
        return null;
    }
}

/**
 * Parse JSON object from a JSON string
 */
export async function obtainJsonObjectFromString(inputJsonString) {
    try {
        const jsonObject = JSON.parse(inputJsonString);
        return jsonObject;
    } catch (error) {
        console.error('Error parsing JSON string:', error);
        return null;
    }
}

/**
 * Read JSON array from a file, given a top-level key
 */
export async function obtainJsonArrayFromFile(inputFilePath, key) {
    try {
        const jsonObject = await obtainJsonObjectFromFile(inputFilePath);
        const jsonArray = jsonObject?.[key];
        return Array.isArray(jsonArray) ? jsonArray : null;
    } catch (error) {
        console.error('Error extracting array from file:', error);
        return null;
    }
}

/**
 * Read JSON array from a string, given a top-level key
 */
export async function obtainJsonArrayFromString(inputJsonString, key) {
    try {
        const jsonObject = obtainJsonObjectFromString(inputJsonString);
        const jsonArray = jsonObject?.[key];
        return Array.isArray(jsonArray) ? jsonArray : null;
    } catch (error) {
        console.error('Error extracting array from string:', error);
        return null;
    }
}

/**
 * Delete an existing file if it exists
 */
export async function deleteExistingFile(filePath) {
    if (existsSync(filePath)) {
        try {
            await fs.unlink(filePath);
            console.log(`${filePath} - This existing file has been deleted!`);
        } catch (error) {
            console.error(`Error deleting file: ${filePath}`, error);
        }
    } else {
        console.log(`${filePath} - This file does not exist!`);
    }
}

/**
 * Create a new file after deleting if it already exists
 */
export async function createFile(filePath) {
    try {
        // Ensure the directory exists
        const dir = path.dirname(filePath);
        await fs.mkdir(dir, { recursive: true }); // creates folders if missing

        // Delete if it already exists
        try {
            await fs.unlink(filePath);
            console.log(`${filePath} - This existing file has been deleted!`);
        } catch (err) {
            if (err.code !== 'ENOENT') throw err; // ignore if file doesn't exist
        }

        // Create the empty file
        await fs.writeFile(filePath, '');
        console.log(`File created: ${path.basename(filePath)}`);

        return filePath;
    } catch (error) {
        console.error('An error occurred while creating the file.', error);
        throw error;
    }
}

/**
 * Write API Response In a new file after deleting if it already exists
 */
export async function writeRespToFile(inputStr, filePath) {
    try {
        const finalPath = await createFile(filePath);
        await fs.writeFile(finalPath, inputStr, 'utf-8');
        console.log(`Successfully wrote to the file - ${finalPath}`);
    } catch (error) {
        console.error(`An error occurred while writing to - ${filePath}`, error);
    }
}