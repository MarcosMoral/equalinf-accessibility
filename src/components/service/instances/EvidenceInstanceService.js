import axios from "axios";

class EvidenceInstanceService {
    static BASE_URL = process.env.REACT_APP_SPRING_API_URL;

    static async getAllEvidenceInstances(token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/admin/get-all-evidence-instances`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async getEvidenceInstancesByProcessId(processId, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/get-evidence-instances-by-process/${processId}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async uploadEvidenceFile(instanceId, file, token) {
        try {
            const formData = new FormData();
            formData.append("file", file);

            const response = await axios.post(`${EvidenceInstanceService.BASE_URL}/user/upload-evidence-file/${instanceId}`, formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async validEvidenceFile(instanceId, token) {
        try {
            const response = await axios.post(`${EvidenceInstanceService.BASE_URL}/user/valid-evidence-file/${instanceId}`,
                {},
                {
                    headers: { Authorization: `Bearer ${token}` }
                });
            return response.data;
        } catch (err) {
            throw err;
        }
    }

    static async downloadEvidenceFile(instanceId, token) {
        try {
            const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/download-evidence-file/${instanceId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    responseType: "blob"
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

}

export default EvidenceInstanceService;