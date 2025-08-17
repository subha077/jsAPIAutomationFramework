import fetch from "node-fetch";

/**
 * Perform a GET request
 */
export async function getRequest(contentType, requestURI) {
    const response = await fetch(requestURI, {
        method: 'GET',
        headers: {
            'Content-Type': contentType
        }
    });

    const responseBody = await response.text(); // or .json() if you expect JSON
    console.log('Response:', response.status, responseBody);
    return {
        status: response.status,
        body: responseBody
    };
}

export async function getRequestByQueryParams(contentType, requestURI, queryParams = {}) {
    // Construct query string from queryParams object
    const url = new URL(requestURI);
    Object.keys(queryParams).forEach(key => {
        if (queryParams[key] !== undefined && queryParams[key] !== null) {
            url.searchParams.append(key, queryParams[key]);
        }
    });

    const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
            'Content-Type': contentType
        }
    });

    const responseBody = await response.text(); // or .json() if expecting JSON
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}


/**
 * Perform a POST request
 */
export async function postRequest(contentType, payload, requestURI) {
    const response = await fetch(requestURI, {
        method: 'POST',
        headers: {
            'Content-Type': contentType
        },
        body: payload
    });

    const responseBody = await response.text();
    console.log('Response:', response.status, responseBody);
    return {
        status: response.status,
        body: responseBody
    };
}

export async function postRequestQueryParams(contentType, payload, requestURI, queryParams = {}) {
    // Build URL with query parameters
    const url = new URL(requestURI);
    Object.keys(queryParams).forEach(key => {
        if (queryParams[key] !== undefined && queryParams[key] !== null) {
            url.searchParams.append(key, queryParams[key]);
        }
    });

    const response = await fetch(url.toString(), {
        method: 'POST',
        headers: {
            'Content-Type': contentType
        },
        body: payload
    });

    const responseBody = await response.text(); // or .json() if JSON is expected
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}

export async function postRequestQueryParamsAndHeaders(contentType, payload, requestURI, queryParams = {}, headers = {}) {
    // Build URL with query parameters
    const url = new URL(requestURI);
    Object.keys(queryParams).forEach(key => {
        if (queryParams[key] !== undefined && queryParams[key] !== null) {
            url.searchParams.append(key, queryParams[key]);
        }
    });

    // Merge content-type with custom headers
    const finalHeaders = {
        'Content-Type': contentType,
        ...headers
    };

    const response = await fetch(url.toString(), {
        method: 'POST',
        headers: finalHeaders,
        body: payload
    });

    const responseBody = await response.text(); // or .json() if JSON is expected
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}


export async function postRequestByHeaders(contentType, payload, requestURI, headers = {}) {
    // Merge custom headers with content-type
    const finalHeaders = {
        'Content-Type': contentType,
        ...headers
    };

    const response = await fetch(requestURI, {
        method: 'POST',
        headers: finalHeaders,
        body: payload
    });

    const responseBody = await response.text(); // or .json() if expecting JSON
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}

export async function postRequestByFormParams(contentType, formParams = {}, requestURI) {
    // Convert formParams object to URL-encoded string
    const formBody = new URLSearchParams(formParams).toString();

    const response = await fetch(requestURI, {
        method: 'POST',
        headers: {
            'Content-Type': contentType
        },
        body: formBody
    });

    const responseBody = await response.text(); // or .json() if expecting JSON
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}

export async function postRequestByFormParamsAndHeaders(contentType, formParams = {}, requestURI, headers = {}) {
    // Convert formParams object to URL-encoded string
    const formBody = new URLSearchParams(formParams).toString();

    // Merge contentType with any additional headers
    const finalHeaders = {
        'Content-Type': contentType,
        ...headers
    };

    const response = await fetch(requestURI, {
        method: 'POST',
        headers: finalHeaders,
        body: formBody
    });

    const responseBody = await response.text(); // or .json() if expecting JSON
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}

/**
 * Perform a PUT request
 */
export async function putRequest(contentType, payload, requestURI) {
    const response = await fetch(requestURI, {
        method: 'PUT',
        headers: {
            'Content-Type': contentType
        },
        body: payload
    });

    const responseBody = await response.text();
    console.log('Response:', response.status, responseBody);
    return {
        status: response.status,
        body: responseBody
    };
}

/**
 * Perform a DELETE request
 */
export async function deleteRequest(contentType, requestURI, headers = {}) {
    // Merge content-type with custom headers
    const finalHeaders = {
        'Content-Type': contentType,
        ...headers
    };

    const response = await fetch(requestURI, {
        method: 'DELETE',
        headers: finalHeaders
    });

    const responseBody = await response.text(); // or .json() if you expect JSON
    console.log('Response:', response.status, responseBody);

    return {
        status: response.status,
        body: responseBody
    };
}
