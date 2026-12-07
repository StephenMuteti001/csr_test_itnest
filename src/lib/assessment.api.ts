const API_BASE_URL =
  import.meta.env["VITE_API_URL"] || "https://itnest-bkd.onrender.com/api/v1";

type AssessmentScorePayload = {
  score: number;
  role: string;
  candidateName: string;
  candidateEmail: string;
};

type ApiErrorBody = {
  message?: string;
};

export const assessmentApi = {
  submitScore: async (payload: AssessmentScorePayload) => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const token =
      typeof window === "undefined"
        ? null
        : window.localStorage.getItem("access_token") ||
          window.sessionStorage.getItem("access_token");

    if (token) headers["Authorization"] = `Bearer ${token}`;

    const response = await fetch(`${API_BASE_URL}/assessments/scores`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let data: ApiErrorBody = {};
      try {
        data = (await response.json()) as ApiErrorBody;
      } catch {
        data = {};
      }

      if (response.status === 401 && typeof window !== "undefined") {
        window.localStorage.removeItem("access_token");
        window.sessionStorage.removeItem("access_token");
      }

      const error = new Error(data.message || `Request failed with status ${response.status}`);
      Object.assign(error, { response: { data } });
      throw error;
    }

    return response.json() as Promise<unknown>;
  },
};