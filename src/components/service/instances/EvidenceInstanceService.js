import axios from "axios";

class EvidenceInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllEvidenceInstances(databaseName, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/admin/evidence-instance`,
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

    static async getInvalidEvidenceInstances(databaseName, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/admin/invalid-evidence-instance`,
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

    static async getEvidenceInstancesByProcessId(databaseName, processId, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/evidence-instance/${processId}`,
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

    static async getLinkedEvidenceInstancesByProcessId(databaseName, processId, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/linked-evidence-instance/${processId}`,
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

    static async uploadEvidenceFile(databaseName, instanceId, file, token) {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.put(`${EvidenceInstanceService.BASE_URL}/user/evidence-file/${instanceId}`, formData,
                {
                    params: { databaseName: databaseName },
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    },
                    withCredentials: true
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async downloadEvidenceFile(databaseName, instanceId, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/evidence-file/${instanceId}`,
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
            let fileName = "evidencia.pdf";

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
    static async createEvidenceInstancesForNewAttributeValues(databaseName, newValues, token) {
        try {
            const response = await axios.post(`${EvidenceInstanceService.BASE_URL}/admin/evidence-instance`, newValues,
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
            const response = await axios.put(`${EvidenceInstanceService.BASE_URL}/admin/evidence-instance/${instanceId}`,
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

}

export default EvidenceInstanceService;