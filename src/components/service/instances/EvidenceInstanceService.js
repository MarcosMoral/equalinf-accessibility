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

  static async downloadEvidenceFile(instanceId, token) {
    try {
      const response = await axios.get(`${EvidenceInstanceService.BASE_URL}/user/download-evidence-file/${instanceId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        });
      return response.data;
    } catch (err) {
      throw err;
    }
  }

}

export default EvidenceInstanceService;