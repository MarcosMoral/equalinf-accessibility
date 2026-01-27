import axios from "axios";

class DocumentInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllDocumentInstances(databaseName, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/admin/document-instance`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getInvalidDocumentInstances(databaseName, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/admin/invalid-document-instance`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getDocumentInstancesByProcessId(databaseName, processId, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/user/document-instance/${processId}`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getLinkedDocumentInstancesByProcessId(databaseName, processId, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/user/linked-document-instance/${processId}`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async uploadDocumentFile(databaseName, instanceId, file, token) {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.put(
                `${DocumentInstanceService.BASE_URL}/user/document-file/${instanceId}`,
                formData,
                {
                    params: { databaseName: databaseName },
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    },
                    withCredentials: true
                }
            );
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async validDocumentFile(databaseName, instanceId, token) {
        try {
            const response = await axios.put(`${DocumentInstanceService.BASE_URL}/user/document-instance/${instanceId}`,
                {},
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async set_omission_reason(databaseName, instanceId, reason, token) {
        try {
            const response = await axios.put(`${DocumentInstanceService.BASE_URL}/admin/document-instance/${instanceId}`,
                {},
                {
                    params: { databaseName: databaseName, reason: reason },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async downloadDocumentFile(databaseName, instanceId, token) {
        try {
            const response = await axios.get(`${DocumentInstanceService.BASE_URL}/user/document-file/${instanceId}`,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    responseType: "blob",
                    withCredentials: true
                }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;

            const contentDisposition = response.headers["content-disposition"];
            let fileName = "documento.pdf";

            if (contentDisposition) {
                const match = contentDisposition.match(/filename="(.+)"/);
                if (match.length > 1) {
                    fileName = match[1];
                }
            }

            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Error al descargar el archivo:", err);
            throw err;
        }
    }

    static async uploadDocumentLink(databaseName, instanceId, path, token) {
        try {
            const response = await axios.put(`${DocumentInstanceService.BASE_URL}/user/document-link/${instanceId}`, path,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async createDocumentInstancesForNewAttributeValues(databaseName, newValues, token) {
        try {
            const response = await axios.post(`${DocumentInstanceService.BASE_URL}/admin/document-instance`, newValues,
                {
                    params: { databaseName: databaseName },
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

}

export default DocumentInstanceService;