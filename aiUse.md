# Which AI Tools I used?

I used ChatGPT as the logic was needed to be check by myself and also have the explaination for it.
It was a better choice because it was only a small feature. Also its less of a mess 
to understand than Ai Slop Code by Agentic Frameworks.
Wouldve Considered: Claude is also good for writing code, 
I just used ChatGPT as it have more prompts than Claude.

# Prompts I used so far/ What pormpts worked:

1: {

//Provided the Feature Description Document

we are gonna build this feature today:

Tech Stack -> MongoDB, ReactJS, ExpressJS, NodeJS

Lets start building 

Folder Structure I am setting up:

CoinUp Assignment 
->backend
     -> package.json (did npm init -y)
->frontend
     -> did npm create vite@latest
}

2: {
    import mongoose from "mongoose"; const paymentSchema = new mongoose.Schema({ merchant_id: { type: String, required: true }, customer_id: { type: String, required: true }, amount: { type: Number, required: true }, payment_token_id: { type: String, required: true, index: true }, payment_attempt_id: { type: String, required: true, unique: true }, status: { type: String, enum: ["created", "captured", "failed", "pending", "late_authorized"], required: true } }, { timestamps: true }); export default mongoose.model("Payment", paymentSchema);
    
     A single payment_token_id can have multiple attempts (payment_attempt_id)
      ● Only one attempt can be final success 
      ● Final order state must reflect last successful attempt
      ● Failed attempts must not affect final balance are these rules being followed ? 
      i dont see multiple attempts being in a single token
}

3: {
    ok so i think main logic is there , Now I have to test this api from all angles as per in assignment; 
    provide me all the test situations
}

4: {
  const gross = payments.reduce((sum, p) => sum + p.amount, 0);
  const pgFee = gross * 0.0025;
  const settlementFee = 10;
  const net = gross - pgFee - settlementFee;

  explain me the terms
}

# What issues did get wrong?

Ai did a great job assisting I could say. I didn't change much into code it provided

# What issues I fixed myself?

Nothing big, there were some file name issues as chatgpt had some other, I had Other.
Other than that there was an MongoDB DNS Error, that I solved as I have seen that error Multiple Times.