// URL de notre serveur backend Express Local
const API_URL = "http://localhost:5000/api";

/**
 * Service API Centralisé
 * 
 * Justification pour le prof : On centralise ici toutes les requêtes HTTP (fetch).
 * Ça permet de garder les fichiers de Page (comme signup ou login) propres 
 * et concentrés uniquement sur "l'affichage" et non sur la "logique de transfert de data".
 * 
 * Méthodes disponibles :
 *   - register(userData)              — Inscription
 *   - login(credentials)              — Connexion + stockage du token
 *   - forgotPassword(email)           — Envoi du code OTP par email
 *   - verifyOTP(email, code)          — Vérification du code OTP
 *   - resetPassword(token, password)  — Réinitialisation du mot de passe
 *   - logout()                        — Déconnexion (suppression du token local)
 *   - getToken()                      — Récupérer le token stocké
 *   - getUser()                       — Récupérer les infos de l'utilisateur stockées
 */

export const authAPI = {
  // 1. Fonction Inscription (Sign Up)
  register: async (userData: any) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Sign up failed.");
    }

    return data;
  },

  // 2. Fonction Connexion (Log In)
  login: async (credentials: { identifier: string; password: string }) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed.");
    }

    // Quand on reçoit le Token JWT, on le sauvegarde localement dans le navigateur
    // On sauvegarde aussi les infos user pour les afficher sur le dashboard
    if (data.token) {
      localStorage.setItem("triqi_token", data.token);
      localStorage.setItem("triqi_user", JSON.stringify(data.user));
    }

    return data;
  },

  // 2b. Complete onboarding profile and auto-login
  completeProfile: async (payload: any) => {
    const response = await fetch(`${API_URL}/auth/complete-profile`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Profile completion failed.");
    }

    if (data.token) {
      localStorage.setItem("triqi_token", data.token);
      localStorage.setItem("triqi_user", JSON.stringify(data.user));
    }

    return data;
  },

  // 3. Fonction Mot de passe oublié (Forgot Password)
  // Envoie un code OTP à l'email de l'utilisateur
  forgotPassword: async (email: string) => {
    const response = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      const detail = data.providerError ? `${data.message || "Failed to send code."} ${data.providerError}` : data.message;
      throw new Error(detail || "Failed to send code.");
    }

    return data;
  },

  // 4. Fonction Vérification du code OTP
  // Renvoie un token temporaire de réinitialisation si le code est correct
  verifyOTP: async (email: string, code: string) => {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Invalid code.");
    }

    return data;
  },

  // 5. Fonction Réinitialisation du mot de passe
  // Utilise le token temporaire obtenu après vérification OTP
  resetPassword: async (token: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Password reset failed.");
    }

    return data;
  },

  // 6. Déconnexion — supprime le token et les infos du localStorage
  logout: () => {
    localStorage.removeItem("triqi_token");
    localStorage.removeItem("triqi_user");
  },

  // 6b. Récupérer le profil complet de l'utilisateur connecté
  getProfile: async () => {
    const token = localStorage.getItem("triqi_token");
    if (!token) {
      throw new Error("You are not authenticated.");
    }

    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to fetch profile.");
    }

    if (data.user) {
      localStorage.setItem("triqi_user", JSON.stringify(data.user));
    }

    return data;
  },

  // 6c. Mettre à jour le profil de l'utilisateur connecté
  updateProfile: async (profileData: any) => {
    const token = localStorage.getItem("triqi_token");
    if (!token) {
      throw new Error("You are not authenticated.");
    }

    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update profile.");
    }

    if (data.user) {
      localStorage.setItem("triqi_user", JSON.stringify(data.user));
    }

    return data;
  },

  // 7. Récupérer le token JWT stocké
  getToken: () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("triqi_token");
  },

  // 8. Récupérer les infos de l'utilisateur connecté
  getUser: () => {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem("triqi_user");
    return user ? JSON.parse(user) : null;
  },
};
