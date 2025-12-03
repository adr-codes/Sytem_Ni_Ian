import { GoogleGenAI } from "@google/genai";
import { WifiNetwork, ConnectedDevice } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const analyzeNetworkSecurity = async (
  currentNetwork: WifiNetwork | null,
  devices: ConnectedDevice[]
): Promise<string> => {
  if (!apiKey) return "API Key not configured. Unable to perform AI analysis.";
  if (!currentNetwork) return "No network connected to analyze.";

  const prompt = `
    Analyze the following network snapshot for security vulnerabilities.
    
    Current Network:
    - SSID: ${currentNetwork.ssid}
    - Security Protocol: ${currentNetwork.security}
    - Signal: ${currentNetwork.signalStrength}%
    
    Connected Devices (${devices.length} total):
    ${devices.map(d => `- ${d.name} (${d.manufacturer}, Type: ${d.type}, IP: ${d.ip})`).join('\n')}
    
    Provide a concise security report. 
    1. Identify immediate risks (e.g., weak encryption, suspicious devices).
    2. Assess the threat level (Low/Medium/High).
    3. Recommend specific actions.
    
    Format nicely with markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis complete, but no details returned.";
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Failed to generate security report. Please try again later.";
  }
};
