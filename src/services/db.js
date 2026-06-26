/**
 * Simple LocalStorage-based database for RealityCheck AI
 */

const STORAGE_KEY = 'reality_analyses';

function getAnalyses() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveAnalyses(analyses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(analyses));
}

/**
 * Save a new analysis result to LocalStorage
 * @param {string} userId - The user's ID
 * @param {Object} analysisData - The generated analysis data
 * @returns {Promise<string>} - The ID of the newly created document
 */
export async function saveAnalysis(userId, analysisData) {
    try {
        const analyses = getAnalyses();
        const newAnalysis = {
            id: Math.random().toString(36).substr(2, 9),
            userId,
            ...analysisData,
            createdAt: new Date().toISOString(),
        };
        analyses.push(newAnalysis);
        saveAnalyses(analyses);
        return newAnalysis.id;
    } catch (error) {
        console.error('Error saving analysis:', error);
        throw error;
    }
}

/**
 * Get a specific analysis by ID
 * @param {string} analysisId - The ID of the analysis document
 * @returns {Promise<Object|null>} - The analysis data or null if not found
 */
export async function getAnalysisById(analysisId) {
    try {
        const analyses = getAnalyses();
        return analyses.find(a => a.id === analysisId) || null;
    } catch (error) {
        console.error('Error fetching analysis:', error);
        throw error;
    }
}

/**
 * Get all past analyses for a specific user
 * @param {string} userId - The user's ID
 * @returns {Promise<Array>} - Array of analysis documents
 */
export async function getUserAnalyses(userId) {
    try {
        const analyses = getAnalyses();
        return analyses
            .filter(a => a.userId === userId)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } catch (error) {
        console.error('Error fetching user analyses:', error);
        throw error;
    }
}

/**
 * Create or update a user profile (stashed in localStorage)
 * @param {string} userId - The user's ID
 * @param {Object} profileData - The user profile data
 */
export async function updateUserProfile(userId, profileData) {
    try {
        const key = `profile_${userId}`;
        const updated = { ...profileData, updatedAt: new Date().toISOString() };
        localStorage.setItem(key, JSON.stringify(updated));
        return userId;
    } catch (error) {
        console.error('Error updating profile:', error);
        throw error;
    }
}
