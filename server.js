import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({limit:"12mb"}));
const ROOT = "https://apihub.agnes-ai.com";
const KEY = process.env.AGNES_API_KEY;
const MODELS = ["agnes-video-2.5-flash","agnes-video-2.5"];

app.get("/api/status", (_req,res) => res.json({
  ok:true, service:"MB MAGIC STUDIO Agnes backend", keyConfigured:Boolean(KEY)
}));

app.post("/api/video", async (req,res) => {
  try {
    if (!KEY) return res.status(500).json({error:"Server API key is not configured."});
    const prompt = String(req.body?.prompt || "").trim();
    const seconds = String(req.body?.seconds || "5");
    const size = String(req.body?.size || "720P").toUpperCase();
    const model = String(req.body?.model || "agnes-video-2.5-flash");
    if (!prompt) return res.status(400).json({error:"Please enter a video prompt."});
    if (prompt.length > 2000) return res.status(400).json({error:"Prompt too long (max 2000 characters)."});
    if (!["4","5","6","7","8","9","10","11","12"].includes(seconds)) return res.status(400).json({error:"Duration must be 4–12 seconds."});
    if (!MODELS.includes(model)) return res.status(400).json({error:"Unsupported model."});
    if (model === "agnes-video-2.5-flash" && size !== "720P") return res.status(400).json({error:"Flash model supports 720P only."});
    if (!["720P","1080P","1K","2K"].includes(size)) return res.status(400).json({error:"Unsupported size."});

    const upstream = await fetch(`${ROOT}/v1/videos`, {
      method:"POST",
      headers:{Authorization:`Bearer ${KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({model,prompt,mode:"text",seconds,size,aspect_ratio:"16:9",n:1})
    });
    const data = await upstream.json().catch(()=>({}));
    if (!upstream.ok) return res.status(upstream.status).json({error:data?.error?.message || data?.message || "Agnes request failed.",details:data});
    const videoId = data.video_id || data.id || data.task_id;
    if (!videoId) return res.status(502).json({error:"Agnes response did not include video ID.",details:data});
    res.json({ok:true,videoId,model,message:"Task submitted. Poll for status."});
  } catch(e) { res.status(500).json({error:e.message || "Server error."}); }
});

app.get("/api/video/:videoId", async (req,res) => {
  try {
    if (!KEY) return res.status(500).json({error:"Server API key is not configured."});
    const model = String(req.query.model || "agnes-video-2.5-flash");
    if (!MODELS.includes(model)) return res.status(400).json({error:"Unsupported model."});
    const url = new URL(`${ROOT}/agnesapi`);
    url.searchParams.set("video_id",req.params.videoId);
    url.searchParams.set("model_name",model);
    const upstream = await fetch(url,{headers:{Authorization:`Bearer ${KEY}`}});
    const data = await upstream.json().catch(()=>({}));
    if (!upstream.ok) return res.status(upstream.status).json({error:"Agnes status check failed.",details:data});
    res.json(data);
  } catch(e) { res.status(500).json({error:e.message || "Server error."}); }
});

const port = Number(process.env.PORT || 3000);
app.listen(port,()=>console.log(`MB MAGIC STUDIO backend listening on ${port}`));
