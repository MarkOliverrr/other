// Answer key (item number: correct choice 1-5)
const KEY = {
21:5,22:4,23:3,24:2,25:2,26:4,27:1,28:5,29:2,30:4,31:2,32:2,33:1,34:1,35:3,36:2,37:4,38:1,39:4,40:4,
41:4,42:5,43:3,44:1,45:1,46:1,47:2,48:3,49:1,50:1,51:3,52:3,53:1,54:5,55:1,56:3,57:3,58:2,59:1,60:3,
61:5,62:4,63:3,64:5,65:3,66:4,67:4,68:1,69:1,70:2,71:2,72:2,73:3,74:5,75:4,76:2,77:2,78:4,79:2,80:1,
81:1,82:2,83:3,84:1,85:3,86:3,87:1,88:2,89:2,90:2,91:1,92:1,93:4,94:2,95:1,96:3,97:3,98:2,99:2,100:1,
101:1,102:5,103:3,104:2,105:2,106:4,107:3,108:4,109:3,110:5,111:4,112:2,113:4,114:1,115:3,116:3,117:5,118:5,119:1,120:2,
121:3,122:2,123:3,124:4,125:2,126:5,127:5,128:4,129:5,130:5,131:5,132:5,133:2,134:1,135:1,136:3,137:2,138:3,139:3,140:3,
141:1,142:1,143:2,144:3,145:1,146:1,147:3,148:3,149:2,150:3,151:5,152:2,153:2,154:3,155:4,156:3,157:1,158:1,159:2,160:5,
161:3,162:3,163:5,164:2,165:1,166:4,167:1,168:4,169:4,170:3
};

// Questions transcribed from the exam pages (OCR). img:true = text unreliable, original page shown.
const QUESTIONS = [
{
"n": 21,
"pre": "",
"text": "The first person writes a brilliant paper in [[immaculate]] prose. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"long",
"prestige",
"irreversible",
"modern idea",
"spotlessly clean"
],
"page": 1
},
{
"n": 22,
"pre": "",
"text": "The northern half of the island is a mountain range covered with jungle, to which a [[perilous]] beach road nervously clings. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"lengthy path",
"narrow and steep",
"vibrant atmosphere",
"full of danger or risk",
"bumpy with uncomfortable experience"
],
"page": 1
},
{
"n": 23,
"pre": "",
"text": "The diplomat's [[conciliatory]] tone helped ease the tension during the heated negotiations. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"aggressive and confrontational",
"indifferent and dismissive",
"soothing and peace-making",
"impatient and hostile",
"interested and energized"
],
"page": 1
},
{
"n": 24,
"pre": "",
"text": "His [[audacious]] decision to climb the treacherous mountain alone earned him both admiration and criticism. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"cautious and unadventurous",
"reckless and daring",
"ordinary and practical",
"thoughtful and reserved",
"respectful and cautious"
],
"page": 2
},
{
"n": 25,
"pre": "",
"text": "Her [[reticent]] nature made it difficult for others to understand her true feelings. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"outspoken and expressive",
"shy and reserved",
"eager and enthusiastic",
"aggressive and confrontational",
"indifferent and aloof"
],
"page": 2
},
{
"n": 26,
"pre": "",
"text": "We naturally [[commiserate]] with people who have suffered bereavement. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"praise",
"scold",
"stagnate",
"sympathize",
"incoherent 7: The scientist's hypothesis was met with skepticism by her colleagues, who were unconvinced by the preliminary evidence. Which of the following meanings best fits the highlighted word? 1. disbelief 2. admiration 3. enthusiasm 4. agreement 5. indifference"
],
"page": 2
},
{
"n": 27,
"pre": "",
"text": "The scientist's hypothesis was met with [[skepticism]] by her colleagues, who were unconvinced by the preliminary evidence.\nWhich of the following meanings best fits the highlighted word?",
"opts": [
"disbelief",
"admiration",
"enthusiasm",
"agreement",
"indifference"
],
"page": 2
},
{
"n": 28,
"pre": "",
"text": "Many leaders of the past and present, in countries around the world, have been accused of [[demagoguery]]. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"pertaining to charitable activities",
"graft and corruption",
"one who forments political discontent",
"to engage in extramarital sex",
"manipulating public opinion through emotional appeal"
],
"page": 2
},
{
"n": 29,
"pre": "",
"text": "The senator's [[rhetoric]] was so compelling that it stirred the emotions of the crowd and persuaded many to take action. \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"simple conversation",
"persuasive speech",
"relevant facts",
"scientific data",
"casual remarks"
],
"page": 3
},
{
"n": 30,
"pre": "",
"text": "Who is the speaker [[pro tempore]] of the Senate? \nWhich of the following meanings best fits the highlighted word?",
"opts": [
"leader",
"official",
"assistant",
"temporary",
"representative"
],
"page": 3
},
{
"n": 31,
"pre": "",
"text": "A clause may protect you or it may [[abridge]] your rights. \nWhich of the following words is the antonym of the underlined word?",
"opts": [
"shorten",
"expand",
"elaborate",
"induce",
"summarize"
],
"page": 3
},
{
"n": 32,
"pre": "",
"text": "The manager's decision to [[mitigate]] the problem helped resolve the issue quickly. \nWhich of the following words is the antonym of the underlined word?",
"opts": [
"alleviate",
"exacerbate",
"clarify",
"neutralize",
"simplify"
],
"page": 3
},
{
"n": 33,
"pre": "",
"text": "The artist's work was praised for its [[vivid]] portrayal of nature. \nWhich of the following words is the antonym of the underlined word?",
"opts": [
"dull",
"vibrant",
"colorful",
"detailed",
"lively"
],
"page": 3
},
{
"n": 34,
"pre": "",
"text": "The lawyer's argument was so [[perspicuous]] that even the layperson in the courtroom could follow it. \nWhich of the following words is the synonym of the underlined word?",
"opts": [
"clear",
"obscure",
"political",
"cryptic",
"educational"
],
"page": 4
},
{
"n": 35,
"pre": "",
"text": "The scientist's [[sesquipedalian]] speech left the audience bewildered, as few could comprehend the complex terminology. \nWhich of the following words is the synonym of the underlined word?",
"opts": [
"concise",
"simplistic",
"long-winded",
"straightforward",
"practical"
],
"page": 4
},
{
"n": 36,
"pre": "DIRECTIONS: In each of the following sentences, there is a blank space indicating that a word or phrase has been omitted. From among the suggested answers, choose the word or phrase that best fits in the sentence to make it grammatically correct. On your answer sheet, completely shade the box that corresponds to your answer.",
"text": "Neither of the boys completed their assignment.",
"opts": [
"have",
"has",
"were",
"done",
"does"
],
"page": 4
},
{
"n": 37,
"pre": "",
"text": "Over fatigue caused many Filipino workers to ____—_,_- especially during overtime.",
"opts": [
"bring out",
"blow over",
"break up",
"break down",
"break from"
],
"page": 4
},
{
"n": 38,
"pre": "",
"text": "The committee members were divided on the issue, they all agreed on the need for change.",
"opts": [
"however",
"although",
"even though",
"unless",
"so"
],
"page": 5
},
{
"n": 39,
"pre": "",
"text": "The yoga coach advises heavy meals before yoga class.",
"opts": [
"avoid",
"avoids",
"avoided",
"avoiding",
"to avoid"
],
"page": 5
},
{
"n": 40,
"pre": "",
"text": "In this regard, we would like to request your valuable permission the subjected open spaces as per the Deed of Donation in order to execute our stated project proposal.",
"opts": [
"to temporary use",
"with temporary use",
"for temporary uses",
"to temporarily use",
"for temporarily used"
],
"page": 5
},
{
"n": 41,
"pre": "",
"text": "By next year, my degree.",
"opts": [
"will finish",
"will be finishing",
"will had finished",
"will have finished",
"would have been finished"
],
"page": 5
},
{
"n": 42,
"pre": "",
"text": "Jack works atacafé__ high-speed internet is provided free of charge.",
"opts": [
"that",
"what",
"were",
"which",
"where"
],
"page": 5
},
{
"n": 43,
"pre": "",
"text": "If she earlier, she the bus.",
"opts": [
"had left --- would catch",
"left --- would have caught",
"had left --- would have caught",
"leaves --- would have caught",
"would have left --- caught"
],
"page": 5
},
{
"n": 44,
"pre": "",
"text": "This is the driver I , found the treasure.",
"opts": [
"who --- believe",
"whose --- believes",
"whom --- believe",
"which --- believed",
"that --- have believed"
],
"page": 6
},
{
"n": 45,
"pre": "",
"text": "By the time you get to the station, the train P",
"opts": [
"will have left",
"has left",
"will leave",
"is leaving",
"leaves"
],
"page": 6
},
{
"n": 46,
"pre": "",
"text": "Ang balita tungkol sa pagkawala ng kanilang mahal sa buhay ay nagdulot ng sa buong pamilya.\"",
"opts": [
"hilakbot",
"hagalhal",
"hagayhay",
"handulong",
"haraya"
],
"page": 6
},
{
"n": 47,
"pre": "",
"text": "Ibinuhos niya ang langis sa ng kanyang bisikleta upang mapanatili itong maayos.",
"opts": [
"tangab",
"tanikala",
"tandayan",
"tangkulok",
"talainggugol"
],
"page": 6
},
{
"n": 48,
"pre": "",
"text": "The retired judge agreedto___————s thee wedding, bringing a sense of solemnity and formality to the ceremony.",
"opts": [
"mishap",
"obtrude",
"officiate",
"maladroit",
"munificent"
],
"page": 6
},
{
"n": 49,
"pre": "",
"text": "The new evidence presented in court was so compelling that it effectively the defendant's earlier claims of innocence.",
"opts": [
"negated",
"obtruded",
"mandated",
"juxtaposed",
"placated"
],
"page": 7
},
{
"n": 50,
"pre": "",
"text": "Our contestant for the highest title. She had hard to attain it.",
"opts": [
"vied...........striven",
"placated.............conciliated",
"arbitrated........... adjudicated",
"subsided...........driven",
"indignant...........elevated"
],
"page": 7
},
{
"n": 51,
"pre": "DIRECTIONS: Some of the sentences in this section contain an error in grammar or correct usage. On your answer sheet, shade completely the box that corresponds to the section of the sentence that contains the error. If there is no error in the sentence, shade the entire box number.",
"text": "The [[real estate agent|1]] [[will|2]] [[apprise|3]] the value of the house before listing it [[for sale.|4]]",
"opts": [
"real estate agent",
"will",
"apprise",
"for sale.",
"NO ERROR"
],
"page": 7
},
{
"n": 52,
"pre": "",
"text": "The committee, after [[reviewing|1]] all the applications thoroughly, [[made|2]] [[their|3]] [[decision and announced|4]] the winner with great enthusiasm.",
"opts": [
"reviewing",
"made",
"their",
"decision and announced",
"NO ERROR"
],
"page": 7
},
{
"n": 53,
"pre": "",
"text": "I suggest that he [[stays|1]] in the room [[for|2]] one week [[to complete|3]] his research without [[distractions.|4]]",
"opts": [
"stays",
"for",
"to complete",
"distractions.",
"NO ERROR"
],
"page": 7
},
{
"n": 54,
"pre": "",
"text": "President Marcos, with the cabinet members, [[comes|1]] [[into the hall|2]] [[to address the nation|3]] and outline the new economic reforms that will [[take effect|4]] next month.",
"opts": [
"comes",
"into the hall",
"to address the nation",
"take effect",
"NO ERROR"
],
"page": 8
},
{
"n": 55,
"pre": "",
"text": "A number of board members [[was|1]] absent, [[which delayed|2]] the [[decision-making|3]] process and [[pushed|4]] the meeting agenda to the next session.",
"opts": [
"was",
"which delayed",
"decision-making",
"pushed",
"NO ERROR"
],
"page": 8
},
{
"n": 56,
"pre": "",
"text": "She [[enjoys|1]] [[hiking,|2]] swimming, and [[to ride|3]] her bike in the park [[every weekend.|4]]",
"opts": [
"enjoys",
"hiking,",
"to ride",
"every weekend.",
"NO ERROR"
],
"page": 8
},
{
"n": 57,
"pre": "",
"text": "The [[acoustics|1]] in the auditorium [[were|2]] so poor that we [[couldn't|3]] hardly [[hear|4]] a word of the address.",
"opts": [
"acoustics",
"were",
"couldn't",
"hear",
"NO ERROR"
],
"page": 8
},
{
"n": 58,
"pre": "",
"text": "[[I'll come to you|1]] [[for advise|2]] [[whenever|3]] [[I need it.|4]]",
"opts": [
"I'll come to you",
"for advise",
"whenever",
"I need it.",
"NO ERROR"
],
"page": 8
},
{
"n": 59,
"pre": "",
"text": "The [[national library|1]] of the Philippines [[is|2]] the Philippines' official [[repository|3]] of information on cultural heritage and other literary [[resources.|4]]",
"opts": [
"national library",
"is",
"repository",
"resources.",
"NO ERROR"
],
"page": 9
},
{
"n": 60,
"pre": "",
"text": "[[Out of all the vacations I've taken,|1]] [[this trip to the mountains was|2]] [[more unforgettable,|3]] with breathtaking views, [[incredible hiking trails,|4]] and the most amazing sunsets I've ever seen.",
"opts": [
"Out of all the vacations I've taken,",
"this trip to the mountains was",
"more unforgettable,",
"incredible hiking trails,",
"NO ERROR"
],
"page": 9
},
{
"n": 61,
"pre": "DIRECTIONS: Read each of the following sentences carefully, then choose which of the several choices in each group is expressed most satisfactorily in terms of grammar and correct usage. On your sheet, completely shade the box that corresponds to your answer.",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"The candidate leave the building, along with her supporters.",
"The candidate and her supporters leaves the building.",
"Either the candidate or the supporters leaves the building.",
"Neither the candidate nor the supporters leaves the building.",
"The candidate, along with her supporters, leaves the building."
],
"page": 9
},
{
"n": 62,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"You must practiced spoke English.",
"You must practiced spoken English.",
"You must practice to speak English.",
"You must practice speaking English.",
"You must practices speaking English."
],
"page": 9
},
{
"n": 63,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"1 didn't know that classical music appeal to you.",
"1 didn't know that you appealed to classical music.",
"1 didn't know that classical music appealed to you.",
"didn't know that classical music is appealing to you.",
"1 didn't know that you, had appealed to classical music."
],
"page": 9
},
{
"n": 64,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"Running late, the bus was missed by Sarah.",
"After finishing the book, the movie was watched by him.",
"Having studied all night, the exam was easy for her.",
"Not knowing the answer, the question was skipped by me.",
"After studying all night, she found the exam easy."
],
"page": 10
},
{
"n": 65,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"1 always answer your letters as soon as can, being very busy with work.",
"1 always answer to your letters as soon as can, being very busy with work.",
"1 always answer your letters as soon as can, even though am very busy with work.",
"always answer to your letters as soon as can, even though am very busy with work.",
"always answer to all of your letters as soon as can, even though am very busy with my work."
],
"page": 10
},
{
"n": 66,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"Running late for an important meeting, the meeting started without me, and had to apologize to my boss for being late.",
"Running late for an appointment, the bus passed by without stopping, causing me to miss my scheduled meeting.",
"Running late for work, my car broke down on the highway, and had to calla tow truck to get it repaired.",
"Running late for my doctor's appointment, missed the bus, which made me even later, so had to reschedule.",
"Running late for a flight, the alarm clock woke me up late, and barely had time to pack my bags and leave the house."
],
"page": 10
},
{
"n": 67,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"Studying for the final exams all night, the notes reviewed seemed unclear and confusing the next day.",
"Studying for the final exams all night, found the notes reviewed seemed unclear and confusing the next day.",
"Studying for the final exams all night, the coffee drank helped keep me awake, but was exhausted.",
"Studying for the final exams all night, struggled to keep my eyes open and focus on the material the next morning.",
"Studying for the final exams all night, the textbook appeared much harder to understand the next day."
],
"page": 10
},
{
"n": 68,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"It was hard for the heavy-weight boxer to knock down the feather-weight champion.",
"It was hard for the heavy-weight boxer to knockdown the feather-weight champion.",
"It was hard for the heavy-weight boxer to knock-down the feather-weight champion.",
"It was hard for the heavy-weight boxer to down knock the feather-weight champion.",
"It was hard for the heavy weight boxer to down knock the feather weight champion. 89. 1. The captured prisoner was threatened, slapped, and beaten up witha cane. 2. The captured prisoner was slapped, threatened, and beaten up with a cane. 3. The captured prisoner was beaten up by a cane, slapped, and threatened. 4. The captured prisoner was beaten up by a cane, threatened, and slapped. 5. The captured prisoner was beaten-up by a cane, slapped, and threatened."
],
"page": 11
},
{
"n": 69,
"pre": "",
"text": "(Text not captured — see original page)",
"opts": [
"The captured prisoner was threatened, slapped, and beaten up with a cane.",
"The captured prisoner was slapped, threatened, and beaten up with a cane.",
"The captured prisoner was beaten up by a cane, slapped, and threatened.",
"The captured prisoner was beaten up by a cane, threatened, and slapped.",
"The captured prisoner was beaten-up by a cane, slapped, and threatened."
],
"page": 11
},
{
"n": 70,
"pre": "",
"text": "Which is expressed most satisfactorily in terms of grammar and correct usage?",
"opts": [
"After finishing the report, the computer crashed, and had to restart it.",
"After finishing the report, noticed the computer crashed, and had to restart it.",
"After finishing the report, the email was sent, and checked my inbox for replies.",
"After finishing the report, the email sent automatically, and checked my inbox for replies.",
"After finishing the report, my email account had been accessed by someone else."
],
"page": 11
},
{
"n": 71,
"pre": "DIRECTIONS: Determine which may be the best order in which the sentence should be arranged to result in a well-organized paragraph.",
"text": "I. Exercise is essential for maintaining good health.\nII. Regular physical activity helps improve cardiovascular health and boosts energy levels.\nIII. For instance, going for a daily run can increase stamina and reduce stress.\nIV. In addition, it also promotes better sleep and helps in weight management.",
"opts": [
"I-IV-II-III",
"I-II-III-IV",
"III-I-IV-II",
"I-III-II-IV",
"II-I-III-IV"
],
"page": 11
},
{
"n": 72,
"pre": "",
"text": "I. The fiesta, known as \"Wattah Wattah,\" in San Juan City holds religious significance centered around St. Joseph the Baptist.\nII. It involves the dousing of water, symbolizing purification and renewal, in homage to the saint known for baptizing Jesus in the Jordan River.\nIII. This tradition merges festive joy with spiritual reflection, emphasizing community solidarity and faith.\nIV. Participants engage in the joyful splashing of water to commemorate St. Joseph's feast day, fostering a deep sense of cultural identity and religious devotion among residents and visitors alike.",
"opts": [
"I-III-II-IV",
"I-II-III-IV",
"II-I-IV-III",
"IV-II-III-I",
"II-III-I-IV"
],
"page": 12
},
{
"n": 73,
"pre": "",
"text": "I. Government interventions, such as subsidies and importation adjustments, are being considered to stabilize prices and ensure affordable access to this staple food item.\nII. In the Philippines, the recent increase in rice prices has sparked concerns among consumers and policymakers alike.\nIII. Factors such as extreme weather events, supply chain disruptions, and fluctuating global market prices have contributed to this upward trend.\nIV. Vulnerable populations, including low-income families and farmers, are particularly affected by these price hikes, impacting food security and household budgets.",
"opts": [
"I-III-II-IV",
"III-II-IV-I",
"II-III-IV-I",
"II-IV-I-III",
"II-III-I-IV"
],
"page": 12
},
{
"n": 74,
"pre": "",
"text": "I. Iconic species like the Philippine eagle and the Tamaraw face extinction due to deforestation and poaching.\nII. Immediate action is essential to preserving these unique species and their habitats for future generations.\nIII. The Philippines faces a critical issue with endangered species, as habitat loss and illegal wildlife trade threaten its rich biodiversity.\nIV. Conservation efforts are underway, including protected area management and community engagement, but challenges persist due to poverty and a lack of resources.",
"opts": [
"I-III-II-IV",
"III-II-IV-I",
"I-II-III-IV",
"III-IV-I-II",
"III-I-IV-II"
],
"page": 13
},
{
"n": 75,
"pre": "",
"text": "I. This includes reducing waste, conserving energy, and supporting eco-friendly practices.\nII. Sustainable living is important for the well-being of our planet.\nIII. For example, using reusable bags and reducing plastic consumption can significantly decrease pollution.\nIV. In conclusion, adopting sustainable habits helps ensure a healthier environment for future generations.",
"opts": [
"I-II-III-IV",
"III-I-II-IV",
"I-III-II-IV",
"II-I-III-IV",
"IV-II-I-III"
],
"page": 13
},
{
"n": 76,
"pre": "DIRECTIONS: Read the selection and answer the questions that follow. Choose only the letter of the best answer for each item.\nThe ongoing train modernization efforts in the Philippines aim to improve the efficiency, safety, and reliability of the country's public transportation system. With the introduction of new trains, upgraded infrastructure, and advanced technologies, officials hope to address long-standing issues like overcrowding, delays, and safety concerns.",
"text": "The paragraph best supports the statement that:",
"opts": [
"The Philippine government is prioritizing the expansion of train networks to meet the growing demand for public transportation.",
"Train modernization in the Philippines is crucial to enhance safety and reduce transportation delays for commuters.",
"Upgrading the railway infrastructure in the Philippines will lead to a more sustainable and eco-friendly transportation system.",
"The introduction of advanced technology in trains will increase the cost of public transportation for Filipinos.",
"The modernization of the train system in the Philippines reflects the country's efforts to improve public transportation infrastructure across various modes of travel."
],
"page": 14
},
{
"n": 77,
"pre": "The number of reported rabies cases in the country has been steadily increasing, with health authorities warning of the growing risks to both humans and animals. Despite efforts to promote vaccination for pets and awareness campaigns about rabies prevention, many areas still experience a rise in cases. Experts attribute this to poor implementation of vaccination programs, lack of awareness in rural communities, and inadequate animal control measures.",
"text": "The best title for the above article is:",
"opts": [
"Rabies Awareness: A Growing Concern",
"Rising Rabies Cases: A National Health Crisis",
"Vaccination Programs: A Solution to Rabies",
"Pet Vaccination and Rabies Prevention in Rural Areas",
"Rabies: A Preventable Disease with Increasing Incidence"
],
"page": 14
},
{
"n": 78,
"pre": "Item nos. 78–80: The Philippine Constitution mandates that the highest allocation of the national budget be given to education, recognizing its crucial role in the development of individuals and the nation. Over the years, the government has committed to improving the quality of education, expanding access to learning, and ensuring that future generations are equipped with the knowledge and skills to succeed. Education is considered a cornerstone for achieving social and economic progress, which is why it continues to receive the largest share of public funds.",
"text": "The best title for the above article is:",
"opts": [
"Prioritizing Education: A Constitutional Duty",
"Education: The Cornerstone of National Development",
"The Role of Government in Educational Funding",
"Constitutional Mandates and the Budget for Education",
"Investing in Future Generations: The Budget for Education"
],
"page": 14
},
{
"n": 79,
"pre": "Item nos. 78–80: The Philippine Constitution mandates that the highest allocation of the national budget be given to education, recognizing its crucial role in the development of individuals and the nation. Over the years, the government has committed to improving the quality of education, expanding access to learning, and ensuring that future generations are equipped with the knowledge and skills to succeed. Education is considered a cornerstone for achieving social and economic progress, which is why it continues to receive the largest share of public funds.",
"text": "Based on the paragraph, why does the Philippine Constitution allocate the highest share of the national budget to education?",
"opts": [
"Because education is key to improving the quality of life for all citizens.",
"Because education is essential for the social and economic progress of the country",
"Because it is easier to manage than other sectors of the government.",
"Because the government needs to reduce funding for other sectors.",
"Because education is the only sector that directly affects national development."
],
"page": 15
},
{
"n": 80,
"pre": "Item nos. 78–80: The Philippine Constitution mandates that the highest allocation of the national budget be given to education, recognizing its crucial role in the development of individuals and the nation. Over the years, the government has committed to improving the quality of education, expanding access to learning, and ensuring that future generations are equipped with the knowledge and skills to succeed. Education is considered a cornerstone for achieving social and economic progress, which is why it continues to receive the largest share of public funds.",
"text": "Which of the following conclusions best summarizes the passage above?",
"opts": [
"Education is vital for national progress, and the Philippine Constitution ensures it receives the highest budget allocation to promote societal growth.",
"The Philippine Constitution prioritizes education, but it must also balance funding for other sectors such as healthcare and infrastructure.",
"The allocation of the highest budget for education is a temporary measure that will decrease as the country develops.",
"While education is important, the Constitution should allocate more resources to sectors like agriculture and defense to strengthen the nation.",
"The government should focus only on expanding the education sector without considering the broader implications for other parts of society."
],
"page": 15
},
{
"n": 81,
"pre": "DIRECTIONS: Each question below consists of a related pair of words. From among the suggested answers, choose the word or group of words that best expresses a similar relationship from the original pair. On your answer sheet, shade completely the box that corresponds to your answer.",
"text": "Intransigent is to Compliant as Recalcitrantisto__.",
"opts": [
"Obedient",
"Stubborn",
"Disobedient",
"Cooperative",
"Defiant"
],
"page": 15
},
{
"n": 82,
"pre": "",
"text": "Sycophantic is to Acerbic as Lugubrious isto__.",
"opts": [
"Mournful",
"Jovial",
"Sanguine",
"Melancholic",
"Cheerful"
],
"page": 16
},
{
"n": 83,
"pre": "",
"text": "Dilettante is to Master as Noviceisto_",
"opts": [
"Apprentice",
"Guru",
"Expert",
"Connoisseur",
"Specialist"
],
"page": 16
},
{
"n": 84,
"pre": "",
"text": "Paper is to Treeas Glassisto___.",
"opts": [
"sand",
"window",
"stone",
"mirror",
"transparency"
],
"page": 16
},
{
"n": 85,
"pre": "",
"text": "INTELLECT : STUDY ::___: workout",
"opts": [
"composure",
"muscle",
"physique",
"poise",
"build-up"
],
"page": 16
},
{
"n": 86,
"pre": "",
"text": "RESIGNATION : OFFICE ::__:_",
"opts": [
"competition : game",
"illness : hospital",
"abdication : throne",
"education : school",
"moisture : rain"
],
"page": 16
},
{
"n": 87,
"pre": "",
"text": "ENIGMA: MYSTERIOUS ::___:__",
"opts": [
"bigot : prejudiced",
"beetle : venomous",
"politician : obtuse",
"professor : glib",
"potion : potent"
],
"page": 16
},
{
"n": 88,
"pre": "",
"text": "VEIL: ENSHROUD ::___:__",
"opts": [
"beautician : paint",
"lampoon : mock",
"laureate : preside",
"flare : locate",
"lantern : identify"
],
"page": 17
},
{
"n": 89,
"pre": "",
"text": "KAHARIAN : MONARKO :: Bayan: _____",
"opts": [
"Gobernador",
"Alkalde",
"Datu",
"Hari",
"Sultan"
],
"page": 11
},
{
"n": 90,
"pre": "",
"text": "Lihim: Alamin :: Pagsubok:_",
"opts": [
"Matutunan",
"Malampasan",
"Mapagtanto",
"Mahirapan",
"Mapagtagumpayan"
],
"page": 17
},
{
"n": 91,
"pre": "DIRECTIONS: For abstract reasoning, analyze the given figures, numbers, letters, and symbols, then answer the questions provided for each item. For logical reasoning, analyze the given statement, and then answer the questions related to the statement.",
"text": "Find the next term in the sequence: (A180, + B2DQ, CU3FS, Hx D4HU, CESJW,",
"opts": [
"%&FOLY",
"GEKY",
"%&G6LQ",
"B7KX",
"WFELX"
],
"page": 17
},
{
"n": 92,
"pre": "",
"text": "Find the next term in the sequence:\n⊗M5MZ, ⊙N6KX, ⊗O7IV, △P8GT, ⊗Q9ER, ______",
"opts": [
"⊙R10CP",
"△R10GT",
"⊗R10FS",
"⊙S10FT",
"△S10FQ"
],
"page": 18
},
{
"n": 93,
"pre": "",
"text": "Find the next term in the sequence (see the figure; choices 1–5 are shown in it):",
"opts": [
"Choice 1",
"Choice 2",
"Choice 3",
"Choice 4",
"Choice 5"
],
"page": 18,
"fig": "images/fig93.jpg"
},
{
"n": 94,
"pre": "",
"text": "Find the missing number from the diagram. Three triangles: (1) top 3, bottom-left 4, bottom-right 7, center 84; (2) top 5, bottom-left 3, bottom-right 2, center ?; (3) top 7, bottom-left 2, bottom-right 5, center 70.",
"opts": [
"25",
"30",
"45",
"50",
"55"
],
"page": 18
},
{
"n": 95,
"pre": "",
"text": "Which of the boxes comes next in the sequence? (See the figure; the boxes in the top row are the sequence, and the bottom row shows choices 1–5.)",
"opts": [
"Box 1",
"Box 2",
"Box 3",
"Box 4",
"Box 5"
],
"page": 19,
"fig": "images/fig95.jpg"
},
{
"n": 96,
"pre": "",
"text": "If tomorrow is Monday, what day is three days before yesterday?",
"opts": [
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday"
],
"page": 19
},
{
"n": 97,
"pre": "",
"text": "If Mia is the daughter of the sister of Emma's mother, which of the following accurately describes the relationship between Mia and Emma?",
"opts": [
"Mia is Emma's niece.",
"Mia is Emma's aunt.",
"Mia is Emma's cousin.",
"Ana is Emma's sister.",
"Ana is Emma's mother"
],
"page": 19
},
{
"n": 98,
"pre": "",
"text": "Premises:\nAll mammals are animals.\nAll dogs are mammals.\nTherefore:\nI. All mammals are dogs.\nII. All dogs are animals.\nIII. Some mammals are dogs.\nIV. No dogs are animals.",
"opts": [
"I only",
"II only",
"IV only",
"II and III",
"I, II, and III"
],
"page": 19
},
{
"n": 99,
"pre": "",
"text": "If VICTORY is coded as YLFWRUB, how can SUCCESS be coded?",
"opts": [
"VXEEIVV",
"VXFFHVV",
"VYEEHVV",
"VYEFIVV",
"VVEEIIV"
],
"page": 20
},
{
"n": 100,
"pre": "",
"text": "0.2 is to 0.4 as 0.3 is to ___.",
"opts": [
"0.6",
"0.9",
"0.12",
"1.2",
"5"
],
"page": 20
},
{
"n": 101,
"pre": "DIRECTIONS: Each item in this section consists of a statement or a passage followed by several assumptions. Determine the best assumption that can be logically made from the given statement or passage. On your Answer Sheet, shade completely the box that corresponds to your answer.",
"text": "Statement: Electric cars are the future of transportation because they reduce environmental pollution. Assumption:",
"opts": [
"Reducing pollution is a key factor in determining the future of transportation.",
"Electric cars are the most environmentally friendly form of transportation.",
"All future transportation methods will focus on reducing environmental pollution.",
"Gasoline cars contribute significantly to environmental pollution.",
"People will stop using gasoline cars in the future."
],
"page": 20
},
{
"n": 102,
"pre": "",
"text": "Statement: Traveling to new countries can significantly broaden one's perspective because it exposes you to different cultures, languages, and ways of life. Assumption:",
"opts": [
"Exposure to different cultures leads to personal growth.",
"Traveling is the best way to broaden one's perspective.",
"People who travel are more open-minded than those who don't.",
"Traveling to new countries is more impactful than traveling within one's own country.",
"Experiencing new cultures, languages, and ways of life is crucial for broadening one's perspective."
],
"page": 20
},
{
"n": 103,
"pre": "",
"text": "Statement: Reading books is essential for personal growth because they expand our knowledge and improve critical thinking skills. Assumption:",
"opts": [
"Personal growth is primarily achieved through learning.",
"Books are the best source of knowledge.",
"Critical thinking skills are important for personal growth.",
"People can improve critical thinking skills through activities other than reading books.",
"Reading books leads to immediate personal growth."
],
"page": 21
},
{
"n": 104,
"pre": "",
"text": "Statement: Regular exercise is essential for maintaining good health because it helps improve cardiovascular fitness, builds strength, and boosts mental well- being. Assumption:",
"opts": [
"Good health is achieved through physical activity.",
"Mental well-being is a key component of overall health.",
"Cardiovascular fitness is the most important aspect of good health.",
"Strength is necessary for maintaining good health.",
"Regular exercise is the only way to achieve good health."
],
"page": 21
},
{
"n": 105,
"pre": "",
"text": "Statement: During a school art project, Liam was asked to paint a mural on the classroom wall. When the teacher returned, she was disappointed to find that Liam had not completed the mural. Liam, who had been enthusiastic about the project, seemed visibly distressed but refused to explain why he hadn't finished the work. What is the most reasonable assumption?",
"opts": [
"Liam is upset about the paint colors used in the mural.",
"Liam is afraid of the teacher's reaction but was unable to finish the mural due to an unexpected issue.",
"Liam is uninterested in art and purposely avoided finishing the mural.",
"Liam had trouble with the mural but did not want to seek help from the teacher.",
"Liam had an argument with a classmate about the mural and did not complete it as a result."
],
"page": 21
},
{
"n": 106,
"pre": "DIRECTIONS: Each item in this section consists of statements followed by several possible conclusions. Assume that all statements are true, then determine the best conclusion that can be logically made from the given statements. On your Answer Sheet, shade completely the box that corresponds to your answer.",
"text": "Statement: If you pay your taxes, then more roads will be built. If more roads are built, then all farmers will be self-reliant. Conclusion:",
"opts": [
"If Mang Ninoy is. a farmer, then he is self- reliant.",
"If more farmers are self-reliant, then you pay your taxes.",
"If taxes collected are below target, then infrastructure will be lesser.",
"If you pay your taxes, then more farmers will be self-reliant.",
"Roads are built for farmers."
],
"page": 22
},
{
"n": 107,
"pre": "",
"text": "Statement: A recent study shows that students who attend extracurricular activities, such as sports, music, or art, tend to perform better academically and have higher self-esteem compared to those who do not participate in such activities. Conclusion:",
"opts": [
"Students who participate in extracurricular activities are always more successful than those who don't.",
"Extracurricular activities directly cause better academic performance and higher self-esteem.",
"Students who participate in extracurricular activities have higher self-esteem and perform better academically than non-participating students.",
"Students who do not attend extracurricular activities perform worse academically and have lower self-esteem.",
"Students involved in extracurricular activities develop better social skills."
],
"page": 22
},
{
"n": 108,
"pre": "",
"text": "Statement: Studies show that regular exercise improves mental health, reduces stress, and boosts mood. People who engage in physical activity for at least 30 minutes a day report feeling more energized and less anxious compared to those who do not exercise regularly. Conclusion:",
"opts": [
"Everyone who exercises regularly feels less anxious.",
"Exercise is the only way to reduce stress and improve mood.",
"People who do not exercise regularly experience more stress and anxiety.",
"Exercising for 30 minutes every day can help improve mental health.",
"People who are mentally healthy are more likely to exercise regularly."
],
"page": 22
},
{
"n": 109,
"pre": "",
"text": "Statement: Some managers are not analytical. All managers are ruthless. Ben is ruthless. Conclusion:",
"opts": [
"All ruthless people are analytical.",
"Not all analytical managers are ruthless.",
"Some ruthless managers are not analytical.",
"Ben is a manager but is not analytical.",
"Ben is analytical but is not a manager."
],
"page": 23
},
{
"n": 110,
"pre": "",
"text": "Statement: If you study hard, you will pass the exam. If you pass the exam, you will be eligible for the scholarship. Conclusion:",
"opts": [
"If you pass the exam, you will definitely study hard.",
"If you are eligible for the scholarship, then you study hard.",
"If you study hard, then you will be eligible for the scholarship.",
"If you do not study hard, you will not be eligible for the scholarship.",
"If you are eligible for the scholarship, then you passed the exam."
],
"page": 23
},
{
"n": 111,
"pre": "Item nos. 111–120: The Finance Department of the company was tasked with preparing the 2025 budget allocation. After careful consideration, the department presented a pie chart with the data below.\nTotal Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "The biggest component of the budget is:",
"opts": [
"Research and Development (R&D) or Miscellaneous",
"Operations and Marketing",
"Supplies and Equipment",
"Salaries and Benefits",
"Training and Development"
],
"page": 24
},
{
"n": 112,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "What percentage of the total budget is allocated for Employee Salaries and Benefits compared to the combined allocation for Operations and Marketing and R&D or Miscellaneous?",
"opts": [
"50% more",
"10% more",
"25% more",
"50% less",
"Equal allocation"
],
"page": 25
},
{
"n": 113,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the total budgeted expense is ₱35,000,000, the total allocation for supplies and equipment amount to:",
"opts": [
"₱210,000",
"₱21,000",
"₱200,100",
"₱2,100,000",
"₱21,000,000"
],
"page": 25
},
{
"n": 114,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the total budgeted expense is ₱35,000,000, what is the allocation for Employee Training and Development?",
"opts": [
"₱1,400,000",
"₱140,000",
"₱14,000,000",
"₱140,000,000",
"₱14,000"
],
"page": 25
},
{
"n": 115,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the total budgeted expense is ₱35,000,000, the combined amount of “R&D or Miscellaneous” and “Operations and Marketing” expenses would amount to:",
"opts": [
"₱1,400,000",
"₱140,000",
"₱14,000,000",
"₱140,000,000",
"₱14,000"
],
"page": 25
},
{
"n": 116,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the budget for R&D or Miscellaneous was to be cut by one-third, how much will be left? Assuming the total budget is ₱40,000,000.",
"opts": [
"₱3,000,000",
"₱3,500,000",
"₱4,000,000",
"₱5,700,000",
"₱6,000,000"
],
"page": 25
},
{
"n": 117,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the budget for R&D or Miscellaneous was to be increased by 50% of its current total, how much of the budget would have been allocated for R&D or Miscellaneous? Assuming the total budget is ₱50,000,000.",
"opts": [
"₱7,000,000",
"₱12,500,000",
"₱10,000,000",
"₱9,000,000",
"₱11,250,000"
],
"page": 26
},
{
"n": 118,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the allocation for \"Operations and Marketing\" was decreased by 20%, what would be the new amount allocated for Operations and Marketing? Assuming the total budget is ₱50,000,000.",
"opts": [
"₱2,500,000",
"₱6,500,000",
"₱8,000,000",
"₱9,000,000",
"₱10,000,000"
],
"page": 26
},
{
"n": 119,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the total budgeted expense is ₱35,000,000, allocation for “Training and Development” and “Supplies and Equipment” combined would amount to:",
"opts": [
"₱3,500,000",
"₱3,050,000",
"₱3,000,000",
"₱3,005,000",
"₱3,500,500"
],
"page": 26
},
{
"n": 120,
"pre": "Refer to the budget data — Total Budgeted Expenses (pie chart): Salaries and Benefits 50% · Operations and Marketing 25% · Research and Development (R&D) or Miscellaneous 15% · Supplies and Equipment 6% · Training and Development 4%",
"text": "If the budget for \"Employee Training and Development\" is increased by 30%, what would be the new allocation for this category? Assuming the total budget is ₱45,000,000.",
"opts": [
"₱540,000",
"₱2,340,000",
"₱13,500,000",
"₱14,040,000",
"₱15,300,000"
],
"page": 26
},
{
"n": 121,
"pre": "DIRECTION: Each item section contains a series of numbers, letters, symbols, or a combination arranged according to a certain rule or order. Study the series and determine which number, letter, or symbol is next. You may use the margin of the page for your computations. On your answer sheet, completely shade the box that corresponds to your answer.",
"text": "Solve: 70 + 35 ÷ 7 × (6 − 2) + (8 − 4)²",
"opts": [
"0.79",
"55.6",
"106",
"115",
"241"
],
"page": 27
},
{
"n": 122,
"pre": "",
"text": "Solve: 45.6 + 12.4 ÷ 4 × (8.2 − 3.2) + 5.5",
"opts": [
"51.72",
"66.6",
"78",
"121.2",
"175.8"
],
"page": 27
},
{
"n": 123,
"pre": "",
"text": "If A + A + A = 30, B + B + B = 15, and C + C + C = 12, then A ÷ B × C = n. What is n?",
"opts": [
"1/2",
"6",
"8",
"24",
"57"
],
"page": 27
},
{
"n": 124,
"pre": "",
"text": "Change 15 1/4% to a decimal form:",
"opts": [
"15.25",
"152.5",
"1.525",
"0.1525",
"0.01525"
],
"page": 27
},
{
"n": 125,
"pre": "",
"text": "−14ab − (−27ab)",
"opts": [
"13",
"13ab",
"-13ab",
"41ab",
"-41ab"
],
"page": 28
},
{
"n": 126,
"pre": "",
"text": "Given 36:y = 12:18, solve for y.",
"opts": [
"6",
"24",
"42",
"48",
"54"
],
"page": 28
},
{
"n": 127,
"pre": "",
"text": "What is the reciprocal of 22 1/2?",
"opts": [
"2/55",
"45/2",
"2/47",
"55/2",
"2/45"
],
"page": 28
},
{
"n": 128,
"pre": "",
"text": "If A:B = 3:4 and B:C = 8:9, what is A:B:C?",
"opts": [
"1:4:6",
"3:4:9",
"4:6:9",
"6:8:9",
"3:7:15"
],
"page": 28
},
{
"n": 129,
"pre": "",
"text": "20% of what number is 55?",
"opts": [
"1",
"11",
"27",
"110",
"275"
],
"page": 28
},
{
"n": 130,
"pre": "",
"text": "Fill in the missing term: 15, 20, 30, 50, 90, ____,",
"opts": [
"100",
"120",
"130",
"150",
"170"
],
"page": 28
},
{
"n": 131,
"pre": "",
"text": "Fill in the missing term: 35, 33, 46, 44, 59, 57, 74, ____, ____,",
"opts": [
"67, 89",
"68, 88",
"72, 83",
"68, 83",
"72,91"
],
"page": 29
},
{
"n": 132,
"pre": "",
"text": "Which of the following fractions has the greatest value?",
"opts": [
"6/10",
"8/12",
"17/24",
"9/14",
"7/9"
],
"page": 29
},
{
"n": 133,
"pre": "",
"text": "Complete the statement: If 25% of 50% of 80 is ___, then 1/4 of 5/10 of 80 is ___.",
"opts": [
"0.1,0.1",
"10, 10",
"1/10, 1/10",
"10%, 10%",
"100, 100"
],
"page": 29
},
{
"n": 134,
"pre": "",
"text": "What number must be added to −9 to give a sum of 4?",
"opts": [
"13",
"5",
"−3",
"4",
"−13"
],
"page": 29
},
{
"n": 135,
"pre": "",
"text": "Simplify: √27",
"opts": [
"3√3",
"9√3",
"3",
"9√3",
"2√3"
],
"page": 29
},
{
"n": 136,
"pre": "",
"text": "The ratio of two numbers is 5:12, and the smaller number is 45. What is the larger number?",
"opts": [
"18.75",
"105",
"108",
"135",
"545"
],
"page": 30
},
{
"n": 137,
"pre": "",
"text": "Subtract 3 from 5, and then add your answer to the product of 15 and 7. What is the final result after performing these operations?",
"opts": [
"103",
"107",
"-103",
"-107",
"113"
],
"page": 30
},
{
"n": 138,
"pre": "",
"text": "What is the GCF of 45, 370, and 590?",
"opts": [
"1",
"3",
"5",
"7",
"10"
],
"page": 30
},
{
"n": 139,
"pre": "",
"text": "Convert the given measurement: 14.5 km = ___ cm",
"opts": [
"145",
"1,450",
"14,500",
"145,000",
"1,450,000"
],
"page": 30
},
{
"n": 140,
"pre": "",
"text": "What is the sum of all integers from 6 to 120, inclusive?",
"opts": [
"126",
"7,200",
"7,245",
"7,260",
"14,400"
],
"page": 30
},
{
"n": 141,
"pre": "DIRECTION: For each of the problems below, choose the correct answer from the choices given. You may use the space at the right portion of the page for your computations. On your Answer Sheet, shade completely the box that corresponds to your answer.",
"text": "Raymond put ₱780.00 into a savings account. After a while, his money earned an interest of ₱39.74. How much is the current balance?",
"opts": [
"₱819.74",
"₱780.00",
"₱740.26",
"₱780.74",
"₱39.74"
],
"page": 31
},
{
"n": 142,
"pre": "",
"text": "Mark deposited ₱5,000.00 into a savings account with an interest of 6% per year. After 2 years, how much interest did he earn?",
"opts": [
"₱300.00",
"₱600.00",
"₱650.00",
"₱700.00",
"₱800.00"
],
"page": 31
},
{
"n": 143,
"pre": "",
"text": "How many different ways can the letters in the word “physics” be arranged?",
"opts": [
"49",
"2,520",
"5,040",
"20,160",
"40,320"
],
"page": 31
},
{
"n": 144,
"pre": "",
"text": "The average of three consecutive numbers is 15. What are the numbers?",
"opts": [
"11, 12, and 13",
"12, 13, and 14",
"14, 15, and 16",
"15, 16, and 17",
"16, 17, and 18"
],
"page": 31
},
{
"n": 145,
"pre": "",
"text": "Mr. Jones sells square tiles of all sizes. He packs them in cartons. The base of one of the cartons measures 34 cm by 50 cm. What are the dimensions of the largest square tile that are best fit and can be packed in the carton such that the base is completely covered?",
"opts": [
"2-cm square tile",
"4-cm square tile",
"5-cm square tile",
"10-cm square tile",
"25-cm square tile"
],
"page": 32
},
{
"n": 146,
"pre": "",
"text": "The gas tank of Mr. Toyota's car is 5/8 full. If he used 2/5 of this travelling from his house to his province, what part of the tank has now filled with gas?",
"opts": [
"3/8",
"3/10",
"7/12",
"7/15",
"9/15"
],
"page": 32
},
{
"n": 147,
"pre": "",
"text": "Successive discounts of 10% and 30% are equivalent to what single discount?",
"opts": [
"60%",
"40%",
"37%",
"27%",
"15%"
],
"page": 32
},
{
"n": 148,
"pre": "",
"text": "Two cyclists start at the same point and travel in opposite directions. One cyclist travels at 12 miles per hour, while the other travels at 18 miles per hour. How long will it take for them to be 240 miles apart?",
"opts": [
"2 hrs",
"6 hrs",
"8 hrs",
"18hrs and 30 minutes",
"40 hrs"
],
"page": 32
},
{
"n": 149,
"pre": "",
"text": "Carlos received a 20% raise in his annual salary from his employer. He is now earning ₱360,000 per year. What was his salary before the raise?",
"opts": [
"₱288,000",
"₱300,000",
"₱310,000",
"₱320,000",
"₱330,000"
],
"page": 32
},
{
"n": 150,
"pre": "",
"text": "Sarah can paint a fence in 4 hours. Jason can paint the same fence in 6 hours. How long will it take for them to paint the fence if they work together?",
"opts": [
"2 hours",
"2 hours and 4 minutes",
"2 hours and 24 minutes",
"2 hours and 40 minutes",
"5 hours"
],
"page": 33
},
{
"n": 151,
"pre": "",
"text": "Catherine can complete a puzzle in 15 hours. When Daniel helped Catherine, it took them only 10 hours. How long it will take Daniel to complete a puzzle alone?",
"opts": [
"5 hours",
"10 hours",
"15 hours",
"20 hours",
"30 hours"
],
"page": 33
},
{
"n": 152,
"pre": "",
"text": "Santa has a square-shaped gift box with each side measuring 8 inches. If the box is wrapped with wrapping paper, what is the total area of the wrapping paper needed to cover the box (excluding the top)?",
"opts": [
"32 square inches",
"320 square inches",
"64 square inches",
"384 square inches",
"720 square inches"
],
"page": 33
},
{
"n": 153,
"pre": "",
"text": "Alice is 4 years older than Bob today. The sum of their ages three years ago is 30. What are their present ages?",
"opts": [
"Alice's current age is 24, and Bob's current age is 20",
"Alice's current age is 20, and Bob's current age is 16",
"Alice's current age is 18, and Bob's current age is 14",
"Alice's current age is 18, and Bob's current age is 12",
"Alice's current age is 17, and Bob's current age is 12"
],
"page": 33
},
{
"n": 154,
"pre": "",
"text": "The population of a town decreased from 12,000 to 9,000 due to a natural disaster. What is the percentage decrease in the population?",
"opts": [
"7%",
"15%",
"25%",
"75%",
"133.33%"
],
"page": 33
},
{
"n": 155,
"pre": "",
"text": "In a pre-employment exam conducted by one of the local governments in Metro Manila, 45 applicants who took the exam passed and 75% failed; this number does not include the 120 applicants who were granted special privileges or who were not required to take the exam. What is the total number of applicants?",
"opts": [
"135 applicants",
"165 applicants",
"180 applicants",
"300 applicants",
"660 applicants"
],
"page": 34
},
{
"n": 156,
"pre": "",
"text": "Suppose 2 people can rake an orchard in 8 hours. How long will it take 5 people to rake the same orchard?",
"opts": [
"1 hour and 15 minutes",
"3 hours and 2 minutes",
"3 hours and 12 minutes",
"4 hours",
"20 hours"
],
"page": 34
},
{
"n": 157,
"pre": "",
"text": "The ages of the father, mother, daughter, and son are in the ratio 11:9:3:2. The mother is 36 years old. What is the sum of their ages?",
"opts": [
"100 years",
"104 years",
"110 years",
"112 years",
"120 years"
],
"page": 34
},
{
"n": 158,
"pre": "",
"text": "Mr. Saliva invested part of his money at 8 percent per year and twice that sum at 5 percent per year. If the return last year in two investments was ₱9,000.00, how much did Mr. Saliva invest at each rate?",
"opts": [
"₱50,000.00 and ₱100,000.00",
"₱40,000.00 and ₱80,000.00",
"₱25,000.00 and ₱50,000.00",
"₱15,000.00 and ₱30,000.00",
"₱10,000.00 and ₱20,000.00"
],
"page": 34
},
{
"n": 159,
"pre": "",
"text": "By selling 45 candies for ₱40, a man loses 20%. How many should he sell for ₱24 to gain 20% in the transaction?",
"opts": [
"8",
"18",
"24",
"53",
"112"
],
"page": 35
},
{
"n": 160,
"pre": "",
"text": "What will be the interest on ₱1,000.00 borrowed for 3 years at 10% compounded annually?",
"opts": [
"₱100.00",
"₱210.50",
"₱300.00",
"₱310.00",
"₱331.00"
],
"page": 35
},
{
"n": 161,
"pre": "DIRECTION: The following items pertain to the Philippine Constitution, peace and human rights concepts R.A. 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), values, and environmental protection and conservation. Read each question carefully and choose the best answer from the given options. On your answer sheet, shade completely the box that corresponds to your answer.",
"text": "Which principle is enshrined in the 1987 Philippine Constitution regarding the structure of government?",
"opts": [
"Unitary system of government",
"Federalism",
"Separation of powers",
"Monarchy",
"Authoritarianism"
],
"page": 35
},
{
"n": 162,
"pre": "",
"text": "Which branch of government is responsible for interpreting the laws and ensuring they align with the Constitution?",
"opts": [
"Executive",
"Legislative",
"Judicial",
"Administrative",
"Regulatory"
],
"page": 35
},
{
"n": 163,
"pre": "",
"text": "Based on the 1987 Constitution, the Philippines is considered an archipelago because:",
"opts": [
"It was declared an archipelago by an international treaty.",
"It is composed of islands separated by international borders.",
"It has a constitution that allows for the creation of new islands.",
"It has a single large landmass with numerous smaller islands attached to it.",
"It is made up of over 7,000 islands grouped into three main geographical divisions: Luzon, Visayas, and Mindanao."
],
"page": 36
},
{
"n": 164,
"pre": "",
"text": "Which power allows the President of the Philippines to reject a bill passed by Congress?",
"opts": [
"Pardon",
"Veto",
"Amnesty",
"Impeachment",
"Clemency"
],
"page": 36
},
{
"n": 165,
"pre": "",
"text": "Mark is a government employee. He should therefore abide by the moral principles and personal conduct outlined in Republic Act No. 6713. What is R.A. No. 6713 also called?",
"opts": [
"Code of Conduct and Ethical Standards for Public Officials and Employees",
"Code of Ethical Standards and Conduct for Government Officials and Employees",
"Code of Moral Principles and Personal Conduct for Government Employee",
"Ethical Standards and Personal Conduct for Public Officials and Employees",
"Code of Ethical Standards and Conduct for Government Officials and Employees"
],
"page": 36
},
{
"n": 166,
"pre": "",
"text": "The SALN Form is to exhibit transparency and accountability while in government service. The SALN stands for:",
"opts": [
"Secret Associate, Loyalty and Network",
"Service and Assets, Liabilities, and Network",
"Statement of Accords, Laws, and Net Worth",
"Statement of Assets, Liabilities, and Net Worth",
"Statement of Associates, Liberties, and Networking"
],
"page": 36
},
{
"n": 167,
"pre": "",
"text": "Name which replaced the National Statistics Authority.",
"opts": [
"Philippine Statistics Authority",
"Philippine National Statistics",
"National Statistics of the Philippines",
"Philippines Statistics Office",
"Philippine National Office of Statistics"
],
"page": 36
},
{
"n": 168,
"pre": "",
"text": "Which of the following encompasses the basic rights and freedoms to which all individuals are inherently entitled, regardless of nationality, ethnicity, or religion?",
"opts": [
"Civil liberties",
"Political rights",
"Constitutional rights",
"Human rights",
"Economic rights"
],
"page": 37
},
{
"n": 169,
"pre": "",
"text": "Maria's parents chain her to a house post and padlock her room door, depriving her of food, water, and sunlight every time they leave. She was untidy and emaciated. What rights were violated?\nI. The right to travel and abode\nII. The rights to healthful well being and ecology\nIII. The right of the child to protection, care and support of his parents\nIV. The natural and primary right of parents to raise their offspring in a way that suits them both.",
"opts": [
"I only",
"II only",
"III only",
"II and III",
"III and IV"
],
"page": 37
},
{
"n": 170,
"pre": "",
"text": "Which of the following is the main reason for planting trees and plants in parking lots?",
"opts": [
"Promoting biodiversity for wildlife",
"Improving air quality by absorbing pollutants",
"Providing shade and reducing heat island effect",
"Enhancing aesthetic appeal and creating green spaces",
"Providing shelter for street animals and other wildlife near the forest"
],
"page": 37
}
];
