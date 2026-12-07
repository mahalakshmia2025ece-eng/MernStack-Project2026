const { openRouter } = require('../config/ai');
const sanitizeHtml=require('sanitize-html')

const askOpenRouter=async(req,res)=>{
   try{
      const {question}=req.body;
      if(typeof question!=='string' ||!question.trim()){
           return res.status(400).json({
            message:"Enter the question"
           })
      }
      const response=await openRouter.chat.completions.create({
        model:"nvidia/nemotron-3-ultra-550b-a55b:free",
        messages:[
            {
                role:'user',
                content:question
            }
        ],
        max_tokens:1000
      })
     const answer = response.choices[0].message.content;
      res.status(200).json({
        success:true,
        message:answer
      })
   }
   catch(err) {
    console.log("OpenRouter Error:", err.message);

    res.status(500).json({
        success: false,
        message: "API Fetch Failed"
    });
}
}

module.exports = {askOpenRouter};
