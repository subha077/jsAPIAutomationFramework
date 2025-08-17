import { postRequest } from "../Utilities/APIUtils.js"; 
import { jsonFileToString, writeRespToFile } from "../Utilities/CommonUtils.js";
import fs from 'fs/promises';

const payload = await jsonFileToString('../TestData/PostAPIPayload.json');
const response = await postRequest('application/json', payload, 'https://jsonplaceholder.typicode.com/posts');

const responseBody = await response.body;
await writeRespToFile(responseBody, 'Results/apiresponse.json');

