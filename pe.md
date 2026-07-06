What is prompt engineering:-
- prompt engineering is the practise of designing and refining the instrution(called prompts) given to an AI model to get better , more accurate and more useful output.

What is LLM:-
- LLM stands for large language model.
- it is an AI model trained on massive amount of next data to ->
1. understand language
2. predict the next word in a sentence
3. generate meaningful response

ex: google keyboard

Role of LLM in prompt engineering:-

- Prompt engineering -> how you talk
- LLM-> who you're talking to

- LLM's helps us to->
 
 1. read our prompt
 2. interpret our intnet
 3. generate a good response based on our prompt.

 MODULE-01-> Introduction to LLM & prompting basics:-

 Descriminative AI->

 Dscriminative AI is a AI technique that helps us to clasify the data.
 - ex.

 1. Email- spam & not spam
 2. face ID(face recognition)
 3. Netflix recomendatiion etc...

 Generative AI- >  

 - in generative AI , it not only classsify the data but it generate some new data through AI.
 - ex. 

 1. chatGPT(text generation/image)
 2. Midjourney(image generation) 
 3. Github copilot(code generation) etc..
 .
Evolution of-> RNN,LSTM & transformer

 1. RNN(Recurrent Neural Network)

An RNN is a type of neural network designed to process sequencial data like...
  - text
  - speech
  - time series etc...
- it is a process the data step by step.
- it remember privious information using hidden state in RNN.

- Privious inf.->RNN->new inf.

ex. sentence" i love AI".
RNN reads it -"i -> then "love"-> then"AI".
(Like keeptingmemory of pyrevious word) 

the disadvantages of RNN:-

- it can't remember a long sentence brecause of short memory.
- strugle with reading long sentence.

2. LSTM

- It stands for long short-term memory.

- it is a improved version of RNN.

How LSTM work?

- LSTM uses some gates to control info.
  - forget -> removes the useless data.
  - input gate -> adds new data /info.
  - output gate -> decide what the output.

- basically it acts like a "smart memory system".

Advantages ->

- it slove RNN's memory problem.
- works well for
   - language translation
   - speech recognition.
   - Time-series  prediction.

3. Transformer->

- transformer is a mordern AI architecture that power  LLM's (like ChatGPT)

How it works->

- It uses self- attention mechanism .
  (it allows to understand context, relation between words in a sequence) 
- looks at all words at once not step by step.

ex. "the animal didn't cross the road because it was tired".

- in this ex. the transformer understand "it refers to animal using attention mechanism.

Adnantages->

1. handelvery long  context very well.
2. faster( processing is very first).
3. give more accurate o/p then RNN/LSTM.

 feature           RNN          LSTM            transformer
 data processing   sequential  sequential       parallel
 memory            short        long            very long
 speed             slow          slow            very fast
 performance       basic         better           best

 Prompt Engineering->

 - by te help of transformer we can do the prompt engineering better way.
 - 
 Long context->transformer helps to memorise the long context given in the prompt(it works on parallel processing )

 2. contectual understanding->
 if we can put same word in different form then transformer also understand that word properly.

 ex. bank()

 - it don't read our words, it read token 
 - we can't take token as a word althoough (unbeliveable eord can serigate to different token).

 ex. word: "playing"-> play+ing 
 - 

 AI didn't understand words directly so we can segrigate different token ton from prefix(re-,un-)& suffix(-ing,-ation) so that AI can recreates some words by recognise it properly.

 Token->

 AI Tools                         approx token limit

 ChatGPT                          ~128,000 to ~256,000 token(depending in version)

 gemini                           ~1,000,000 to ~2,000,000 tokens

 Claudes                          ~2,000,000 token (standard) upto ~1,000,000 token (enteprize)

 perplexity                       ~128,000 to ~200,000 token

 Context  window of different LLMS:-

 1. ChatGPT-> excelent for long discussion ,essay, emails, 

 2. Gemini-> processing multiple books, large side docs at once,large codebase analysis in one snapshot,complex project trasks across long charts etc...

 3. Claude-> it deal for large document reasoning/scanning with more safely.

4. Perplexity AI-> uses in various backend model

 4. perplexity AI->  uses in various backend model.

 Structure Prompting->

 1. Role(person role)
 2. Context
 3. Task( what action we perform)
 4. Constraints(negative constraints)
 5. output

 we can takes some scenario for prompting->

 use case - 1: writting & content creation

 simple prompt -> write a cold email for goggle internship

engineering prompt-> "act as a carrier coach. write a personalized cold email to a recruiter at goggle for a data science internship .mention  my proficiency in python  & SQL . keep the tone the profwssional but eager & limit it to 150 words.

use case 2: coding and technical task

simple prompt-> fix this code (some code)

E. prompt -> "act as a senior python developer . review the following code for a log-in-logic,identify potential security volnarabilities and logical errors.provide the corrected coe with comment explainning each fix.

Module 2-> core prompting techmique ->

1. zero short prompting : "direct order"

- in this prompting we didn't give any example to AI but we provide a small instruction and we think that by the help of pre-trained knowledge , AI will provide the answer.

prompt-> Classify the sentiment of this review :"the battery life of this laptop is amazing but the skill is bit dull.

output->mixed/neutral

2. Few shot prompting : the "pattern maker"

- we have face some problem on zero shot prompting because sometimes it failed but in few shot prompting, we have to give some example to understand the pattern of our prompt then it gives a good response.

- ex. give the customer feedback in json format.
input/output:
example 1: i love the pizza! -> {"sentiment":"positive","lable":1}
example 2: the delivery was late ->
{"sentiment":"negative","lable":0}
example 3:the food was okay->
{"sentiment":"neutral","lable":0.5}

3. chain ofv thought(COT):the "logical thinker"

- this is the most important technique to solve complex problem.if we can put anything in AI, and we give prompt "think"step by step " but AI will lock in full sentence and create the logic then give the output. so it's create a little "hallucination"/ confusion.

- use case ->
- prompt-> "a farmer has 15 sheep . All but 8 die . How much are left ? let's think step by step".

1. total sheep - 15
2. all but 8 die means only 8 are left but rest sheep are die.
3. so only  8 sheep s are present.

final ans - 8

4. Instruction Prompting : framework

- in this prompting we can but step by step instruction so that it will give the requiried output.
- persona (role) :"act as a senior python dev"
- constraints(limit): "don't use external libreries.keep code under 20 lines".
- specific instructon:"explain the code like i am 20 years old".

use case-> writting professional email

prompt-> "act as profile HR manager.writea rejection email for a candidate who cleared the interview  but we can't hire due to budget cuts . Mention that we will keep their cv for future .Constraints keep it simple & emphathetic ,don't mention the exact budget amount.
Modle 3- advanced prompt engineering frameworks->

1. ReAct Framework (reason+Action)

- ReAct means reason+action.
- before some timeAI only think or AI only gives the result but now in ReAct framework AI will work on the basis of a loop .like it will think then give the result then think again wheather. it's right or wrong then again give the result.

usecase-> Researching a market trend using AI with browsing capabilities (like ChatGPT with search or perplexity)

- Prompt-> "solve the following task using a thought -action-observation loop.Task: analyze the current stock performance of NVINDIA compared to its compititors in the last 7 days.
INSTRUCTION:1-> start with a 'Thought'(what do we need to find).2. perform an action(search for the specific data).3. provide an observation (sumerize what we find). 4. repeat until you can provide a final recomndetion for a short-term investor.

2. Three of thought(TOT)

- "three of thiought" is more efficient then "chain of thought",we can say TOT is a big brother of COT.
- in "COT" AI can think for only one line but in "TOT" it can segregatte one line into different branches /nodes like as a tree think it separetly.
usecase-> in TOT the strategies are suppose will take A,B,& C in these 3 branches of a line supoose we find a will work better than C/A then they cancle C/A  only take B as a resultant.

- prompt-> "imagine three different experts arre brainstroming a soltion to this problem : how can a small local backery increase it's scary by 50% months with a budget of only $500?".










































































































































































































































































