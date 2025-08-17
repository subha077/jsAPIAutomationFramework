import { getRequest } from "../Utilities/APIUtils.js";
import { writeRespToFile } from "../Utilities/CommonUtils.js";

const response = await getRequest('application/json', 'https://jsonplaceholder.typicode.com/posts/1/comments');
const responseBody = await response.body;
await writeRespToFile(responseBody,'Results/apiresponse.json');