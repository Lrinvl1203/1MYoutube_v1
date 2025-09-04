
export enum AppState {
    SELECT_TYPE,
    INPUT,
    SEARCHING,
    SHOW_RESULTS,
    CONSULTING,
    SHOW_CONSULTING,
}

export enum InputType {
    REFERENCE_VIDEO = "REFERENCE_VIDEO",
    MY_VIDEO = "MY_VIDEO",
    KEYWORD = "KEYWORD",
}

export interface YouTubeVideo {
    id: string;
    title: string;
    thumbnailUrl: string;
    channelTitle: string;
    viewCount: number;
    likeCount: number;
    subscriberCount: number;
    duration: string; // e.g., "12:34"
    score: number;
    rank: number;
    description: string;
    script: string; // Mock script
}

export interface ConsultingReport {
    summary: string;
    userInputAnalysis?: {
        title: string;
        pros: string[];
        cons:string[];
        score: number;
    };
    benchmarkAnalysis: {
        videoTitle: string;
        pros: string[];
        cons: string[];
        score: number;
    }[];
    improvementSuggestions: {
        title: string;
        description: string;
        script: string;
        contentStrategy: string;
        technicalAspects: string;
        other: string;
    };
    thumbnailSuggestion: string;
    suggestedTitles: string[];
    suggestedDescription: string;
    fullScript?: string;
}