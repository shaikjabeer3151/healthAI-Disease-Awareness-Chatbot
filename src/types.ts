export interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export interface DiseaseInfo {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  prevention: string[];
  icon: string;
}
