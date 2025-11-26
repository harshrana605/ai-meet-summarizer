import busboy from 'busboy';
import { AssemblyAI } from 'assemblyai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Meeting from '../models/Meeting.js';

// --- HELPER FUNCTIONS ---

const getAssemblyClient = () => {
  if (!process.env.ASSEMBLYAI_API_KEY) throw new Error("ASSEMBLYAI_API_KEY is missing");
  return new AssemblyAI({ apiKey: process.env.ASSEMBLYAI_API_KEY });
};

const getGeminiClient = () => {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing");
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
};

// --- CONTROLLERS ---

// @desc    Upload Stream -> AssemblyAI -> Background Process
// @route   POST /api/meetings/upload
export const uploadAndProcess = (req, res) => {
  try {
    const bb = busboy({ headers: req.headers });
    
    bb.on('file', async (name, file, info) => {
      try {
        console.log(`Uploading file stream to AssemblyAI...`);
        
        // 1. Create DB Entry with 'processing' status
        const meeting = await Meeting.create({
          userId: req.user._id,
          status: 'processing',
          title: 'Processing Upload...',
        });

        // 2. Upload to AssemblyAI (Stream)
        const client = getAssemblyClient();
        const uploadUrl = await client.files.upload(file);
        
        console.log('Upload complete, URL:', uploadUrl);

        // 3. Respond to Frontend immediately
        res.status(201).json({ 
          message: 'Upload successful, processing started in background', 
          meetingId: meeting._id 
        });

        // 4. Trigger Background Processing (Fire & Forget)
        processInBackground(meeting._id, uploadUrl);

      } catch (error) {
        console.error('Upload Error:', error);
        if (!res.headersSent) res.status(500).json({ message: 'Upload failed: ' + error.message });
      }
    });

    bb.on('error', (err) => {
      console.error('Busboy Error:', err);
      if (!res.headersSent) res.status(500).json({ message: 'Stream failed' });
    });

    req.pipe(bb);
  } catch (error) {
    console.error("Setup Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Internal function to handle Transcription & Summarization
const processInBackground = async (meetingId, audioUrl) => {
  try {
    console.log(`[${meetingId}] Starting Transcription...`);
    
    const assembly = getAssemblyClient();
    
    // 1. Transcribe
    const transcript = await assembly.transcripts.transcribe({
      audio: audioUrl,
    });

    if (transcript.status === 'error') throw new Error(transcript.error);
    const transcriptText = transcript.text;

    console.log(`[${meetingId}] Transcription done. Summarizing with Gemini...`);

    // 2. Summarize (Gemini)
    const genAI = getGeminiClient();
    
    const prompt = `
      You are an expert secretary. Analyze this meeting transcript.
      Output valid JSON only. Do not use Markdown code blocks.
      Structure:
      {
        "title": "A concise and descriptive title",
        "summary": "A detailed summary of the discussion",
        "decisions": ["List of key decisions made"],
        "tasks": [{"task": "Action item description", "owner": "Name or Role", "dueDate": "Timeframe"}]
      }
      
      Transcript:
      ${transcriptText.substring(0, 30000)}
    `;

    // --- MODEL SELECTION LOGIC ---
    let result;
    try {
        // Attempt 1: Requested Model (Gemini 2.5 Flash)
        console.log(`[${meetingId}] Attempting model: gemini-2.5-flash`);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        result = await model.generateContent(prompt);
        
    } catch (errFirst) {
        console.warn(`[${meetingId}] gemini-2.5-flash failed/not found. Switching to fallback...`);
        
        try {
            // Attempt 2: Fallback to Gemini 1.5 Flash (Current Standard)
            console.log(`[${meetingId}] Attempting fallback: gemini-1.5-flash`);
            const modelFallback = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
            result = await modelFallback.generateContent(prompt);
            
        } catch (errSecond) {
             // Attempt 3: Fallback to Gemini Pro (Legacy Stable)
            console.log(`[${meetingId}] Attempting final fallback: gemini-pro`);
            const modelFinal = genAI.getGenerativeModel({ model: 'gemini-pro' });
            result = await modelFinal.generateContent(prompt);
        }
    }

    const response = await result.response;
    const aiText = response.text().replace(/```json|```/g, '').trim();
    
    let aiData;
    try {
      aiData = JSON.parse(aiText);
    } catch (e) {
      console.error("JSON Parse Error, saving raw text");
      aiData = { 
        title: "Processed Meeting", 
        summary: aiText, 
        decisions: [], 
        tasks: [] 
      };
    }

    // 3. Update DB with results
    await Meeting.findByIdAndUpdate(meetingId, {
      status: 'completed',
      transcript: transcriptText,
      title: aiData.title || 'Untitled Meeting',
      summary: aiData.summary,
      decisions: aiData.decisions || [],
      tasks: aiData.tasks || []
    });

    console.log(`[${meetingId}] Processing Complete.`);

  } catch (error) {
    console.error(`[${meetingId}] Background Error:`, error);
    
    let errorMessage = 'Processing failed';
    if(error.message.includes('404')) errorMessage = 'AI Model Error';
    
    await Meeting.findByIdAndUpdate(meetingId, { 
      status: 'failed',
      summary: errorMessage + ': ' + error.message 
    });
  }
};

// @desc    Get User's Meeting History
export const getHistory = async (req, res) => {
  try {
    const meetings = await Meeting.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Specific Meeting Detail
export const getMeetingDetail = async (req, res) => {
  try {
    const meeting = await Meeting.findOne({ _id: req.params.id, userId: req.user._id });
    if (meeting) {
      res.json(meeting);
    } else {
      res.status(404).json({ message: 'Meeting not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};