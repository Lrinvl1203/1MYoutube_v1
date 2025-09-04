import { GoogleGenAI, Type } from "@google/genai";
import { InputType, YouTubeVideo, ConsultingReport } from '../types';
import { Locale } from "../lib/i18n";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_HERE" });

const PROMPT_TEMPLATES = {
    en: {
        userInput: {
            MY_VIDEO: 'The user wants to improve their own video (URL: {userInputs}). Refer to this as "My Video" and analyze it in detail.',
            REFERENCE_VIDEO: 'The user has watched a reference video (URL: {userInputs}) and wants to create a successful video on a similar topic. Refer to this as the "Reference Video".',
            KEYWORD: 'The user wants to create a new video with the keyword "{userInputs}". Create a complete guide for video production based on the benchmark videos.'
        },
        instructions: `You are a world-class AI consultant specializing in creating YouTube videos that get 1 million views. Your goal is to provide specific, actionable strategies for user success. Generate a detailed consulting report in JSON format based on the following information.

**User Request:**
{userContext}

**Benchmark Video Information:**
{benchmarkVideoDetails}

**Report Generation Guidelines (English):**
1.  **Summary:** Summarize the entire analysis in one or two sentences.
2.  **User Input Analysis (Only for "My Video"/"Reference Video"):** Analyze the title, strengths (pros), and weaknesses (cons) of the user's input video, and assign an AI score from 0-100.
3.  **Benchmark Analysis:** For each selected benchmark video, analyze its strengths (pros) and weaknesses (cons), and assign an AI score.
4.  **Improvement Suggestions:** Synthesize all analyses to provide concrete suggestions for all aspects (title, description, script, content strategy, technical) needed for the user to improve or create their video.
5.  **Thumbnail Suggestion:** Describe a powerful and specific thumbnail idea to drive clicks (e.g., "Close-up of a person with a shocked expression on the left, with bold text '100x Views With This One Trick!' on the right").
6.  **Suggested Titles:** Propose 3 catchy, clickbait-style titles with high viral potential.
7.  **Suggested Description:** Write an SEO-friendly video description, including relevant keywords and hashtags.
8.  **Full Script (Only for "Keyword" mode):** Write a complete script, including an opening, main body, and closing, so the user can start production immediately.

**IMPORTANT:** Start strengths with "Pro:" and weaknesses with "Con:". The entire report must be in English.`
    },
    ko: {
        userInput: {
            MY_VIDEO: '사용자는 자신의 동영상(URL: {userInputs})을 개선하고 싶어합니다. 이를 "내 동영상"으로 지칭하고 상세히 분석해주세요.',
            REFERENCE_VIDEO: '사용자는 참고 동영상(URL: {userInputs})을 보고 비슷한 주제로 성공적인 동영상을 만들고 싶어합니다. 이를 "참고 동영상"으로 지칭해주세요.',
            KEYWORD: '사용자는 키워드 "{userInputs}"로 새로운 동영상을 만들고 싶어합니다. 벤치마크 동영상을 기반으로 동영상 제작을 위한 완벽한 가이드를 만들어주세요.'
        },
        instructions: `당신은 100만 조회수를 달성하는 유튜브 동영상 제작을 전문으로 하는 세계적인 AI 컨설턴트입니다. 당신의 목표는 사용자의 성공을 위한 구체적이고 실행 가능한 전략을 제공하는 것입니다. 다음 정보를 바탕으로 상세한 컨설팅 보고서를 JSON 형식으로 생성해주세요.

**사용자 요청:**
{userContext}

**벤치마크 동영상 정보:**
{benchmarkVideoDetails}

**보고서 생성 가이드라인 (한국어):**
1.  **Summary:** 전체 분석 내용을 한두 문장으로 요약합니다.
2.  **User Input Analysis ("내 동영상"/"참고 동영상"에만 해당):** 사용자가 입력한 동영상의 제목, 장점(pros), 단점(cons)을 분석하고 0-100점 사이의 AI 점수를 매깁니다.
3.  **Benchmark Analysis:** 선택된 각 벤치마크 동영상의 장점(pros)과 단점(cons)을 분석하고 AI 점수를 매깁니다.
4.  **Improvement Suggestions:** 모든 분석을 종합하여 사용자가 동영상을 개선하거나 제작하는 데 필요한 모든 측면(제목, 설명, 대본, 콘텐츠 전략, 기술)에 대한 구체적인 제안을 제공합니다.
5.  **Thumbnail Suggestion:** 클릭을 유도할 강력하고 구체적인 썸네일 아이디어를 설명합니다 (예: "왼쪽에 충격적인 표정을 짓는 인물 클로즈업, 오른쪽에 '이 비법 하나로 조회수 100배!'라는 굵은 텍스트").
6.  **Suggested Titles:** 바이럴 가능성이 높은, 시선을 끄는 클릭베이트 스타일의 제목 3개를 제안합니다.
7.  **Suggested Description:** 관련 키워드와 해시태그를 포함하여 SEO에 최적화된 동영상 설명을 작성합니다.
8.  **Full Script ("키워드" 모드에만 해당):** 사용자가 즉시 제작을 시작할 수 있도록 오프닝, 본문, 클로징을 포함한 완전한 대본을 작성합니다.

**중요:** 장점은 "장점:"으로 시작하고, 단점은 "단점:"으로 시작해야 합니다. 보고서 전체는 반드시 한국어로 작성되어야 합니다.`
    },
    es: {
        userInput: {
            MY_VIDEO: 'El usuario quiere mejorar su propio video (URL: {userInputs}). Refiérete a esto como "Mi Video" y analízalo en detalle.',
            REFERENCE_VIDEO: 'El usuario ha visto un video de referencia (URL: {userInputs}) y quiere crear un video exitoso sobre un tema similar. Refiérete a esto como el "Video de Referencia".',
            KEYWORD: 'El usuario quiere crear un nuevo video con la palabra clave "{userInputs}". Crea una guía completa para la producción de video basada en los videos de referencia.'
        },
        instructions: `Eres un consultor de IA de clase mundial especializado en crear videos de YouTube que alcanzan 1 millón de vistas. Tu objetivo es proporcionar estrategias específicas y accionables para el éxito del usuario. Genera un informe de consultoría detallado en formato JSON basado en la siguiente información.

**Solicitud del Usuario:**
{userContext}

**Información de Videos de Referencia:**
{benchmarkVideoDetails}

**Directrices de Generación de Informes (Español):**
1.  **Summary:** Resume todo el análisis en una o dos oraciones.
2.  **User Input Analysis (Solo para "Mi Video"/"Video de Referencia"):** Analiza el título, las fortalezas (pros) y las debilidades (contras) del video del usuario, y asigna una puntuación de IA de 0 a 100.
3.  **Benchmark Analysis:** Para cada video de referencia seleccionado, analiza sus fortalezas (pros) y debilidades (contras), y asigna una puntuación de IA.
4.  **Improvement Suggestions:** Sintetiza todos los análisis para proporcionar sugerencias concretas para todos los aspectos (título, descripción, guion, estrategia de contenido, técnicos) necesarios para que el usuario mejore o cree su video.
5.  **Thumbnail Suggestion:** Describe una idea de miniatura potente y específica para atraer clics (p. ej., "Primer plano de una persona con expresión de asombro a la izquierda, con texto en negrita '¡100x Vistas Con Este Truco!' a la derecha").
6.  **Suggested Titles:** Propón 3 títulos llamativos y de estilo clickbait con alto potencial viral.
7.  **Suggested Description:** Escribe una descripción de video optimizada para SEO, incluyendo palabras clave y hashtags relevantes.
8.  **Full Script (Solo para el modo "Palabra Clave"):** Escribe un guion completo, incluyendo una introducción, cuerpo principal y cierre, para que el usuario pueda comenzar la producción de inmediato.

**IMPORTANTE:** Comienza las fortalezas con "Pro:" y las debilidades con "Contra:". Todo el informe debe estar en español.`
    },
    ja: {
        userInput: {
            MY_VIDEO: 'ユーザーは自身の動画（URL: {userInputs}）を改善したいと考えています。これを「私の動画」として言及し、詳細に分析してください。',
            REFERENCE_VIDEO: 'ユーザーは参考動画（URL: {userInputs}）を視聴し、同様のトピックで成功する動画を作成したいと考えています。これを「参考動画」として言及してください。',
            KEYWORD: 'ユーザーはキーワード「{userInputs}」で新しい動画を作成したいと考えています。ベンチマーク動画に基づいて、動画制作のための完全なガイドを作成してください。'
        },
        instructions: `あなたはYouTubeで100万回再生される動画制作を専門とする、世界クラスのAIコンサルタントです。あなたの目標は、ユーザーが成功するための具体的で実行可能な戦略を提供することです。以下の情報に基づき、詳細なコンサルティングレポートをJSON形式で生成してください。

**ユーザーの要望:**
{userContext}

**ベンチマーク動画情報:**
{benchmarkVideoDetails}

**レポート生成ガイドライン (日本語):**
1.  **Summary:** 分析全体を1〜2文で要約します。
2.  **User Input Analysis (「私の動画」/「参考動画」の場合のみ):** ユーザーが入力した動画のタイトル、長所、短所を分析し、0〜100のAIスコアを付けます。
3.  **Benchmark Analysis:** 選択された各ベンチマーク動画の長所と短所を分析し、AIスコアを付けます。
4.  **Improvement Suggestions:** すべての分析を統合し、ユーザーが動画を改善または新規作成するために必要なすべての側面（タイトル、説明、脚本、コンテンツ戦略、技術面）に関する具体的な提案を提供します。
5.  **Thumbnail Suggestion:** クリックを誘発する強力で具体的なサムネイルのアイデアを説明します（例：「左側に衝撃を受けた表情の人物のクローズアップ、右側に「この一つのコツで再生数100倍！」という太字のテキスト」）。
6.  **Suggested Titles:** バイラルポテンシャルの高い、キャッチーでクリックベイト風のタイトルを3つ提案します。
7.  **Suggested Description:** 関連キーワードとハッシュタグを含む、SEOに適した動画説明を作成します。
8.  **Full Script (「キーワード」モードの場合のみ):** ユーザーがすぐに制作を開始できるよう、オープニング、本編、クロージングを含む完全な脚本を作成します。

**重要:** 長所は「長所:」で、短所は「短所:」で始めてください。レポート全体は日本語で作成する必要があります。`
    },
    zh: {
        userInput: {
            MY_VIDEO: '用户希望改进他们自己的视频（URL: {userInputs}）。请将其称为“我的视频”并进行详细分析。',
            REFERENCE_VIDEO: '用户观看了一个参考视频（URL: {userInputs}），并希望围绕类似主题创作一个成功的视频。请将其称为“参考视频”。',
            KEYWORD: '用户希望使用关键词“{userInputs}”创作一个新视频。请根据基准视频，为视频制作创建一个完整的指南。'
        },
        instructions: `你是一位世界级的AI顾问，专注于创作能获得100万YouTube观看量的视频。你的目标是为用户的成功提供具体、可行的策略。请根据以下信息，生成一份详细的JSON格式咨询报告。

**用户请求:**
{userContext}

**基准视频信息:**
{benchmarkVideoDetails}

**报告生成指南 (中文):**
1.  **Summary:** 用一两句话总结整个分析。
2.  **User Input Analysis (仅适用于“我的视频”/“参考视频”):** 分析用户输入视频的标题、优点和缺点，并给出一个0-100的AI分数。
3.  **Benchmark Analysis:** 对每个选定的基准视频，分析其优点和缺点，并给出一个AI分数。
4.  **Improvement Suggestions:** 综合所有分析，为用户改进或创作视频所需的所有方面（标题、描述、脚本、内容策略、技术）提供具体建议。
5.  **Thumbnail Suggestion:** 描述一个强大而具体的缩略图创意以吸引点击（例如：“左边是一个表情震惊的人的特写，右边是粗体字‘用这一招，观看量提升100倍！’”）。
6.  **Suggested Titles:** 提出3个吸引人的、具有高病毒式传播潜力的点击诱饵式标题。
7.  **Suggested Description:** 撰写一个有利于SEO的视频描述，包括相关关键词和标签。
8.  **Full Script (仅适用于“关键词”模式):** 撰写一个完整的脚本，包括开场、正文和结尾，以便用户可以立即开始制作。

**重要:** 优点以“优点:”开头，缺点以“缺点:”开头。整个报告必须使用中文。`
    },
    id: {
        userInput: {
            MY_VIDEO: 'Pengguna ingin meningkatkan video mereka sendiri (URL: {userInputs}). Sebut ini sebagai "Video Saya" dan analisis secara detail.',
            REFERENCE_VIDEO: 'Pengguna telah menonton video referensi (URL: {userInputs}) dan ingin membuat video yang sukses dengan topik serupa. Sebut ini sebagai "Video Referensi".',
            KEYWORD: 'Pengguna ingin membuat video baru dengan kata kunci "{userInputs}". Buat panduan lengkap untuk produksi video berdasarkan video tolok ukur.'
        },
        instructions: `Anda adalah konsultan AI kelas dunia yang berspesialisasi dalam membuat video YouTube yang mendapatkan 1 juta tayangan. Tujuan Anda adalah memberikan strategi yang spesifik dan dapat ditindaklanjuti untuk kesuksesan pengguna. Hasilkan laporan konsultasi terperinci dalam format JSON berdasarkan informasi berikut.

**Permintaan Pengguna:**
{userContext}

**Informasi Video Tolok Ukur:**
{benchmarkVideoDetails}

**Panduan Pembuatan Laporan (Bahasa Indonesia):**
1.  **Summary:** Ringkas seluruh analisis dalam satu atau dua kalimat.
2.  **User Input Analysis (Hanya untuk "Video Saya"/"Video Referensi"):** Analisis judul, kelebihan (pro), dan kekurangan (kontra) dari video masukan pengguna, dan berikan skor AI dari 0-100.
3.  **Benchmark Analysis:** Untuk setiap video tolok ukur yang dipilih, analisis kelebihan (pro) dan kekurangan (kontra), dan berikan skor AI.
4.  **Improvement Suggestions:** Sintesis semua analisis untuk memberikan saran konkret untuk semua aspek (judul, deskripsi, skrip, strategi konten, teknis) yang diperlukan pengguna untuk meningkatkan atau membuat video mereka.
5.  **Thumbnail Suggestion:** Jelaskan ide thumbnail yang kuat dan spesifik untuk mendorong klik (misalnya, "Close-up seseorang dengan ekspresi kaget di sebelah kiri, dengan teks tebal 'Tayangan 100x Lipat Dengan Trik Ini!' di sebelah kanan").
6.  **Suggested Titles:** Usulkan 3 judul yang menarik, gaya clickbait dengan potensi viral yang tinggi.
7.  **Suggested Description:** Tulis deskripsi video yang ramah SEO, termasuk kata kunci dan tagar yang relevan.
8.  **Full Script (Hanya untuk mode "Kata Kunci"):** Tulis skrip lengkap, termasuk pembukaan, isi utama, dan penutup, sehingga pengguna dapat segera memulai produksi.

**PENTING:** Mulai kelebihan dengan "Kelebihan:" dan kekurangan dengan "Kekurangan:". Seluruh laporan harus dalam Bahasa Indonesia.`
    }
};

function buildPrompt(inputType: InputType, userInputs: string[], benchmarkVideos: YouTubeVideo[], language: Locale): string {
    const template = PROMPT_TEMPLATES[language] || PROMPT_TEMPLATES.en;
    
    const benchmarkVideoDetails = benchmarkVideos.map(v => 
        `- Title: ${v.title}\n  Channel: ${v.channelTitle}\n  Views: ${v.viewCount}\n  Subscribers: ${v.subscriberCount}\n  AI Score: ${v.score}\n  Inferred Strengths: ${v.description}`
    ).join('\n');

    const userContext = template.userInput[inputType].replace('{userInputs}', userInputs.join(', '));
    
    return template.instructions
        .replace('{userContext}', userContext)
        .replace('{benchmarkVideoDetails}', benchmarkVideoDetails);
}

export const generateConsultingReport = async (
    inputType: InputType,
    userInputs: string[],
    benchmarkVideos: YouTubeVideo[],
    language: Locale
): Promise<ConsultingReport> => {
    
    const prompt = buildPrompt(inputType, userInputs, benchmarkVideos, language);
    const isKeywordMode = inputType === InputType.KEYWORD;

    const responseSchema = {
        type: Type.OBJECT,
        properties: {
            summary: { type: Type.STRING },
            userInputAnalysis: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                    cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                    score: { type: Type.NUMBER },
                },
                nullable: isKeywordMode,
            },
            benchmarkAnalysis: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        videoTitle: { type: Type.STRING },
                        pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                        cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                        score: { type: Type.NUMBER },
                    },
                },
            },
            improvementSuggestions: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    script: { type: Type.STRING },
                    contentStrategy: { type: Type.STRING },
                    technicalAspects: { type: Type.STRING },
                    other: { type: Type.STRING },
                },
            },
            thumbnailSuggestion: { type: Type.STRING },
            suggestedTitles: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedDescription: { type: Type.STRING },
            fullScript: { type: Type.STRING, nullable: !isKeywordMode },
        },
    };

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text.trim();
    try {
        return JSON.parse(jsonText) as ConsultingReport;
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonText);
        throw new Error("Failed to process AI response. The format may be incorrect.");
    }
};

export const generateThumbnail = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `Create a compelling YouTube thumbnail based on this concept: "${prompt}". The thumbnail should be vibrant, high-contrast, and include elements that spark curiosity. Avoid using text in the image itself. Focus on powerful visuals. Cinematic, photorealistic style.`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
        });
        
        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No images were generated.");
        }

    } catch(e) {
        console.error("Error generating thumbnail with Imagen:", e);
        // Fallback to a placeholder if the API fails
        return `https://picsum.photos/seed/error/1280/720`;
    }
};