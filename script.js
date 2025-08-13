document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // English questions with Urdu translations
        {"question": "What is the primary function of a system?", "urdu_question": "ایک سسٹم کا بنیادی کام کیا ہے؟", "options": ["To work independently", "To achieve a common goal", "To create new systems", "To provide entertainment"], "answer": "To achieve a common goal"},
        {"question": "What is one of the fundamental concepts of any system?", "urdu_question": "کسی بھی سسٹم کے بنیادی تصورات میں سے ایک کیا ہے؟", "options": ["Its size", "Its objective", "Its age", "Its price"], "answer": "Its objective"},
        {"question": "What is an example of a simple system?", "urdu_question": "ایک سادہ سسٹم کی مثال کیا ہے؟", "options": ["A human body", "A computer network", "A thermostat regulating temperature", "The Internet"], "answer": "A thermostat regulating temperature"},
        {"question": "What type of environment remains unchanged unless the system provides an output?", "urdu_question": "کون سا ماحول غیر تبدیل شدہ رہتا ہے جب تک کہ سسٹم آؤٹ پٹ فراہم نہ کرے؟", "options": ["Dynamic", "Static", "Deterministic", "Non-deterministic"], "answer": "Static"},
        {"question": "What concept does the theory of systems aim to understand?", "urdu_question": "سسٹمز کا نظریہ کس تصور کو سمجھنے کا مقصد رکھتا ہے؟", "options": ["Hardware design", "System interactions and development over time", "Software applications", "Network security"], "answer": "System interactions and development over time"},
        {"question": "What role does the Operating System (OS) play in a computer?", "urdu_question": "کمپیوٹر میں آپریٹنگ سسٹم (OS) کا کیا کردار ہے؟", "options": ["It performs calculations and executes instructions", "It temporarily stores data and instructions for the CPU", "It receives input from interface components and decides what to do", "It provides long-term storage of data and software"], "answer": "It receives input from interface components and decides what to do"},
        {"question": "Which of the following describes the main characteristic of the Von Neumann architecture?", "urdu_question": "درج ذیل میں سے کون وان نیومان آرکیٹیکچر کی اہم خصوصیت کو بیان کرتا ہے؟", "options": ["Separate memory for data and instructions", "Parallel execution of instructions", "Single memory store for both program instructions and data", "Multiple CPUs for different tasks"], "answer": "Single memory store for both program instructions and data"},
        {"question": "What is a disadvantage of the Von Neumann architecture?", "urdu_question": "وان نیومان آرکیٹیکچر کا نقصان کیا ہے؟", "options": ["Complex design due to separate memory spaces", "Difficult to modify programs stored in memory", "Bottleneck due to a single memory space for instructions and data", "Lack of flexibility in executing instructions"], "answer": "Bottleneck due to a single memory space for instructions and data"},
        {"question": "Which of the following transports data inside a computer among different components?", "urdu_question": "درج ذیل میں سے کون کمپیوٹر کے اندر مختلف اجزاء کے درمیان ڈیٹا منتقل کرتا ہے؟", "options": ["Control Unit", "System Bus", "Memory", "Processor"], "answer": "System Bus"},
        {"question": "An Information System is an organized set of components that perform what function?", "urdu_question": "ایک انفارمیشن سسٹم منظم اجزاء کا ایک مجموعہ ہے جو کون سا کام انجام دیتا ہے؟", "options": ["A random function", "A designated function", "Multiple unrelated functions", "An entertainment function"], "answer": "A designated function"},
        // ... (Remaining 90 questions will be added here)
        {"question": "What does Systems Theory study?", "urdu_question": "سسٹمز تھیوری کیا مطالعہ کرتی ہے؟", "options": ["Only computer systems", "Complicated structures in living organisms and their relation to society", "The history of technology", "Software programming"], "answer": "Complicated structures in living organisms and their relation to society"},
        {"question": "What is the main goal of a computer system?", "urdu_question": "کمپیوٹر سسٹم کا بنیادی مقصد کیا ہے؟", "options": ["To run a single program", "To process data and provide useful information to users", "To connect to the internet", "To store media files"], "answer": "To process data and provide useful information to users"},
        {"question": "A thermostat maintaining a set temperature is an example of which system objective?", "urdu_question": "ایک تھرموسٹیٹ جو مقررہ درجہ حرارت کو برقرار رکھتا ہے، کس سسٹم کے مقصد کی مثال ہے؟", "options": ["Information processing", "Supporting other systems", "Achieving specific goals", "Interacting with the environment"], "answer": "Achieving specific goals"},
        {"question": "How much electrical power does the human brain produce approximately?", "urdu_question": "انسانی دماغ تقریباً کتنی برقی طاقت پیدا کرتا ہے؟", "options": ["100 watts", "5 watts", "Around 20 watts", "1 watt"], "answer": "Around 20 watts"},
        {"question": "What are the building blocks of any specific system called?", "urdu_question": "کسی بھی مخصوص سسٹم کے تعمیراتی بلاکس کو کیا کہتے ہیں؟", "options": ["Units", "Modules", "Components", "Parts"], "answer": "Components"},
        {"question": "The 'Components of Computer Systems' diagram shows the CPU consists of which two main parts?", "urdu_question": "'کمپیوٹر سسٹمز کے اجزاء' کا خاکہ دکھاتا ہے کہ سی پی یو کن دو اہم حصوں پر مشتمل ہے؟", "options": ["RAM and ROM", "Control Unit and Processor", "Hard Drive and Motherboard", "Input and Output"], "answer": "Control Unit and Processor"},
        {"question": "What does the 'environment' of a system consist of?", "urdu_question": "ایک سسٹم کا 'ماحول' کس پر مشتمل ہوتا ہے؟", "options": ["Only the internal components", "All external factors that affect the system's operation", "The software running on the system", "The power supply of the system"], "answer": "All external factors that affect the system's operation"},
        {"question": "A system characterized by its fully known and certain impact on its output is known as:", "urdu_question": "ایک ایسا نظام جس کی آؤٹ پٹ پر مکمل طور پر معلوم اور یقینی اثرات ہوں، اسے کیا کہتے ہیں؟", "options": ["Dynamic", "Stochastic", "Non-deterministic", "Deterministic"], "answer": "Deterministic"},
        {"question": "What ensures that system components work together to achieve the system's objectives?", "urdu_question": "کون سی چیز اس بات کو یقینی بناتی ہے کہ سسٹم کے اجزاء سسٹم کے مقاصد کو حاصل کرنے کے لیے مل کر کام کریں؟", "options": ["The power supply", "The hardware", "Communication and interaction", "The operating system"], "answer": "Communication and interaction"},
        {"question": "In a biological system, what do animals interact with to form a food chain?", "urdu_question": "ایک حیاتیاتی نظام میں، جانور فوڈ چین بنانے کے لیے کس چیز کے ساتھ تعامل کرتے ہیں؟", "options": ["Only with other animals", "With plants and other animals", "Only with the environment", "Only with humans"], "answer": "With plants and other animals"},
        {"question": "Systems can be broadly categorized into which two types?", "urdu_question": "سسٹمز کو وسیع پیمانے پر کن دو اقسام میں تقسیم کیا جا سکتا ہے؟", "options": ["Simple and complex", "Natural and artificial", "Mechanical and electronic", "Open and closed"], "answer": "Natural and artificial"},
        {"question": "Which type of system exists in nature and operates independently of human involvement?", "urdu_question": "کون سا نظام فطرت میں موجود ہے اور انسانی مداخلت سے آزادانہ طور پر کام کرتا ہے؟", "options": ["Artificial systems", "Social systems", "Natural systems", "Engineering systems"], "answer": "Natural systems"},
        {"question": "What governs the behavior of physical systems?", "urdu_question": "فزیکل سسٹمز کے رویے کو کیا کنٹرول کرتا ہے؟", "options": ["The laws of chemistry", "The laws of physics", "Social rules", "Software algorithms"], "answer": "The laws of physics"},
        {"question": "Biological systems are governed by processes like growth, reproduction, and what else?", "urdu_question": "حیاتیاتی نظام نمو، تولید اور کس دوسرے عمل سے چلتے ہیں؟", "options": ["Computation", "Communication", "Metabolism", "Construction"], "answer": "Metabolism"},
        {"question": "Which type of system is designed to capture, process, facilitate, store, retrieve, and manage information?", "urdu_question": "کون سا نظام معلومات کو حاصل کرنے، پروسیس کرنے، سہولت فراہم کرنے، ذخیرہ کرنے، بازیافت کرنے اور منظم کرنے کے لیے ڈیزائن کیا گیا ہے؟", "options": ["A mechanical system", "A knowledge system", "A biological system", "A physical system"], "answer": "A knowledge system"},
        {"question": "Which field is described as a theoretical model consisting of concepts and strategies on identifying and assessing rationale?", "urdu_question": "کون سا شعبہ ایک نظریاتی ماڈل کے طور پر بیان کیا گیا ہے جو منطق کی شناخت اور تشخیص پر مبنی تصورات اور حکمت عملیوں پر مشتمل ہے؟", "options": ["Mathematics", "Logic", "Physics", "Biology"], "answer": "Logic"},
        {"question": "A robotic arm on an assembly line is an example of what kind of engineering system?", "urdu_question": "اسمبلی لائن پر ایک روبوٹک بازو کس قسم کے انجینئرنگ سسٹم کی مثال ہے؟", "options": ["Civil Engineering Systems", "Software Engineering Systems", "Mechanical Engineering Systems", "Electrical Engineering Systems"], "answer": "Mechanical Engineering Systems"},
        {"question": "The Metro Train System in Lahore is an example of what kind of system?", "urdu_question": "لاہور میں میٹرو ٹرین سسٹم کس قسم کے نظام کی مثال ہے؟", "options": ["Natural system", "Artificial Engineering System", "Social system", "Biological system"], "answer": "Artificial Engineering System"},
        {"question": "Virtual Reality (VR) has applications in gaming, teaching, and what else?", "urdu_question": "ورچوئل رئیلٹی (VR) کا استعمال گیمنگ، تعلیم اور کس دوسرے شعبے میں ہوتا ہے؟", "options": ["Farming", "Cooking", "Astronaut training", "Mining"], "answer": "Astronaut training"},
        {"question": "What is the main objective of natural science?", "urdu_question": "قدرتی سائنس کا بنیادی مقصد کیا ہے؟", "options": ["To create new artifacts", "To uncover the objectivity and functionality of natural systems", "To design software", "To improve business processes"], "answer": "To uncover the objectivity and functionality of natural systems"},
        {"question": "What is the focus of design science?", "urdu_question": "ڈیزائن سائنس کا مرکز کیا ہے؟", "options": ["Observing nature", "Designing and creating artifacts to achieve specific goals", "Studying human behavior", "Analyzing historical data"], "answer": "Designing and creating artifacts to achieve specific goals"},
        {"question": "Developing a new programming language is an example of:", "urdu_question": "ایک نئی پروگرامنگ زبان تیار کرنا کس کی مثال ہے؟", "options": ["Natural science of computer science", "Design science of computer science", "System analysis", "Hardware engineering"], "answer": "Design science of computer science"},
        {"question": "What is the main objective of a computer?", "urdu_question": "ایک کمپیوٹر کا بنیادی مقصد کیا ہے؟", "options": ["Only for playing games", "To perform computations, process data, and execute tasks", "Only for browsing the internet", "Only for storing photos"], "answer": "To perform computations, process data, and execute tasks"},
        {"question": "The CPU, which acts as the Central Processing Unit, is what type of component?", "urdu_question": "سی پی یو، جو سنٹرل پروسیسنگ یونٹ کے طور پر کام کرتا ہے، کس قسم کا جزو ہے؟", "options": ["Interface component", "Communication component", "Processing component", "Storage component"], "answer": "Processing component"},
        {"question": "What kind of memory is RAM (Random Access Memory)?", "urdu_question": "ریم (RAM) کس قسم کی میموری ہے؟", "options": ["A permanent storage", "A transient storage that holds data and instructions", "A read-only device", "An input device"], "answer": "A transient storage that holds data and instructions"},
        {"question": "A system bus consists of a data bus, an address bus, and what other type of bus?", "urdu_question": "ایک سسٹم بس ڈیٹا بس، ایڈریس بس اور کس دوسری قسم کی بس پر مشتمل ہوتی ہے؟", "options": ["Control bus", "Memory bus", "I/O bus", "Speed bus"], "answer": "Control bus"},
        {"question": "Which component provides electrical power to enable the computer to work?", "urdu_question": "کون سا جزو کمپیوٹر کو کام کرنے کے قابل بنانے کے لیے برقی طاقت فراہم کرتا ہے؟", "options": ["The CPU", "The Motherboard", "The Power Supply", "The Hard Drive"], "answer": "The Power Supply"},
        {"question": "In which decade was the Von Neumann model developed?", "urdu_question": "وان نیومان ماڈل کس دہائی میں تیار کیا گیا تھا؟", "options": ["1960s", "1950s", "1940s", "1970s"], "answer": "1940s"},
        {"question": "In the Von Neumann architecture, what does the memory contain?", "urdu_question": "وان نیومان آرکیٹیکچر میں، میموری میں کیا ہوتا ہے؟", "options": ["Only the program instructions", "Only the input data", "Both input data and instructions", "Only the operating system"], "answer": "Both input data and instructions"},
        {"question": "What is the function of the Arithmetic Logic Unit (ALU)?", "urdu_question": "ارتھمیٹک لاجک یونٹ (ALU) کا کیا کام ہے؟", "options": ["To control data flow", "To perform mathematical calculations and logical operations", "To store data temporarily", "To communicate with I/O devices"], "answer": "To perform mathematical calculations and logical operations"},
        {"question": "What is the function of the Control Unit (CU)?", "urdu_question": "کنٹرول یونٹ (CU) کا کیا کام ہے؟", "options": ["To perform calculations", "To govern the activities of the CPU by instructing the ALU", "To store results", "To display output on the monitor"], "answer": "To govern the activities of the CPU by instructing the ALU"},
        {"question": "What facilitates the movement of data between components inside a computational system?", "urdu_question": "ایک کمپیوٹیشنل سسٹم کے اندر اجزاء کے درمیان ڈیٹا کی نقل و حرکت کو کیا چیز سہولت فراہم کرتی ہے؟", "options": ["The cooling system", "The system bus", "The computer case", "The keyboard"], "answer": "The system bus"},
        {"question": "What is the Address Bus responsible for?", "urdu_question": "ایڈریس بس کس چیز کی ذمہ دار ہے؟", "options": ["Transporting the data", "Maintaining the data's destination information", "Sending control signals", "Supplying power"], "answer": "Maintaining the data's destination information"},
        {"question": "What is the first stage in the Von Neumann architecture's working cycle?", "urdu_question": "وان نیومان آرکیٹیکچر کے ورکنگ سائیکل میں پہلا مرحلہ کیا ہے؟", "options": ["Decoding", "Execution", "Fetching", "Storing"], "answer": "Fetching"},
        {"question": "Which hardware component stores the memory address of the next instruction?", "urdu_question": "کون سا ہارڈویئر جزو اگلی ہدایت کا میموری ایڈریس ذخیرہ کرتا ہے؟", "options": ["Instruction Register (IR)", "Accumulator", "Program Counter (PC)", "Memory Address Register (MAR)"], "answer": "Program Counter (PC)"},
        {"question": "In the decoding stage, what does the Control Unit (CU) decode?", "urdu_question": "ڈی کوڈنگ کے مرحلے میں، کنٹرول یونٹ (CU) کیا ڈی کوڈ کرتا ہے؟", "options": ["The data", "The operation code (opcode) of the instruction", "The memory address", "The clock signal"], "answer": "The operation code (opcode) of the instruction"},
        {"question": "Which characteristic of the Von Neumann architecture means instructions are processed one after another in sequence?", "urdu_question": "وان نیومان آرکیٹیکچر کی کون سی خصوصیت کا مطلب ہے کہ ہدایات کو ترتیب وار ایک کے بعد ایک پروسیس کیا جاتا ہے؟", "options": ["Parallel Execution", "Sequential Execution", "Multitasking", "Random Access"], "answer": "Sequential Execution"},
        {"question": "What is an advantage of the Von Neumann architecture related to its design?", "urdu_question": "اس کے ڈیزائن سے متعلق وان نیومان آرکیٹیکچر کا کیا فائدہ ہے؟", "options": ["Complex Design", "Simplified Design", "Modular Design", "Distributed Design"], "answer": "Simplified Design"},
        {"question": "What are computer programs that are stored in memory and can be changed called?", "urdu_question": "وہ کمپیوٹر پروگرام کیا کہلاتے ہیں جو میموری میں ذخیرہ ہوتے ہیں اور تبدیل کیے جا سکتے ہیں؟", "options": ["Hardware", "Firmware", "Stored Program Concept", "System software"], "answer": "Stored Program Concept"},
        {"question": "What is the tangible component of a computer system?", "urdu_question": "کمپیوٹر سسٹم کا ٹھوس جزو کیا ہے؟", "options": ["Software", "Data", "Hardware", "Operating system"], "answer": "Hardware"},
        {"question": "Which type of network connects computers in a specific area, such as a single building?", "urdu_question": "کون سا نیٹ ورک ایک مخصوص علاقے، جیسے ایک عمارت، میں کمپیوٹرز کو جوڑتا ہے؟", "options": ["Wide Area Network (WAN)", "Local Area Network (LAN)", "Metropolitan Area Network (MAN)", "Personal Area Network (PAN)"], "answer": "Local Area Network (LAN)"},
        {"question": "What is the core protocol that governs data transmission over the Internet?", "urdu_question": "انٹرنیٹ پر ڈیٹا کی ترسیل کو کنٹرول کرنے والا بنیادی پروٹوکول کون سا ہے؟", "options": ["HTTP", "FTP", "TCP/IP", "POP"], "answer": "TCP/IP"},
        {"question": "What is the File Transfer Protocol (FTP) used for?", "urdu_question": "فائل ٹرانسفر پروٹوکول (FTP) کس لیے استعمال ہوتا ہے؟", "options": ["For sending emails", "For browsing websites", "For transforming files between computers", "For online chat"], "answer": "For transforming files between computers"},
        {"question": "What does the Post Office Protocol (POP) do?", "urdu_question": "پوسٹ آفس پروٹوکول (POP) کیا کرتا ہے؟", "options": ["Displays web pages", "Retrieves emails from the server/network", "Transfers files", "Secures the connection"], "answer": "Retrieves emails from the server/network"},
        {"question": "In systems theory, what are subsystems?", "urdu_question": "سسٹمز تھیوری میں، سب سسٹمز کیا ہیں؟", "options": ["Completely separate systems", "Smaller systems operating within a larger system", "The system's environment", "The system's goals"], "answer": "Smaller systems operating within a larger system"},
        {"question": "Which example of a system is used in the book to explain components, objectives, and environment?", "urdu_question": "کتاب میں اجزاء، مقاصد اور ماحول کی وضاحت کے لیے کس نظام کی مثال استعمال کی گئی ہے؟", "options": ["A bicycle", "A clock", "A car", "A building"], "answer": "A car"},
        {"question": "The information traveling through your brain moves faster than...", "urdu_question": "آپ کے دماغ سے گزرنے والی معلومات کس سے تیز حرکت کرتی ہے؟", "options": ["A snail", "A Formula 1 race car", "A walking person", "An airplane"], "answer": "A Formula 1 race car"},
        {"question": "What is communication in the context of a system?", "urdu_question": "ایک سسٹم کے تناظر میں کمیونیکیشن کیا ہے؟", "options": ["The power the system uses", "The way components interact and exchange information", "The physical size of the system", "The color of the system"], "answer": "The way components interact and exchange information"},
        {"question": "Which type of systems are created by humans to fulfill specific needs or purposes?", "urdu_question": "کون سے نظام انسانوں کے ذریعے مخصوص ضروریات یا مقاصد کو پورا کرنے کے لیے بنائے جاتے ہیں؟", "options": ["Natural systems", "Biological systems", "Physical systems", "Artificial systems"], "answer": "Artificial systems"},
        {"question": "MongoDB is an example of what type of database management system?", "urdu_question": "مونگو ڈی بی کس قسم کے ڈیٹا بیس مینجمنٹ سسٹم کی مثال ہے؟", "options": ["Relational like MySQL", "NoSQL", "Hierarchical", "Network"], "answer": "NoSQL"},
        {"question": "A water treatment plant that purifies water using processes like coagulation is an example of:", "urdu_question": "ایک واٹر ٹریٹمنٹ پلانٹ جو کوایگولیشن جیسے عمل کے ذریعے پانی کو صاف کرتا ہے، کس کی مثال ہے؟", "options": ["Civil Engineering System", "Chemical Engineering System", "Mechanical Engineering System", "Software Engineering System"], "answer": "Chemical Engineering System"},
        {"question": "A home automation system that controls lighting and heating is an example of:", "urdu_question": "ایک ہوم آٹومیشن سسٹم جو روشنی اور حرارت کو کنٹرول کرتا ہے، کس کی مثال ہے؟", "options": ["Electrical Engineering System", "Civil Engineering System", "Chemical Engineering System", "Mechanical Engineering System"], "answer": "Electrical Engineering System"},
        {"question": "Academic institutions, colleges, and universities are examples of:", "urdu_question": "تعلیمی ادارے، کالج اور یونیورسٹیاں کس کی مثالیں ہیں؟", "options": ["Knowledge systems", "Engineering systems", "Social systems", "Natural systems"], "answer": "Social systems"},
        {"question": "Which type of science is prescriptive, meaning it aims to prescribe and create artificial systems?", "urdu_question": "کون سی سائنس نسخہ جاتی ہے، یعنی اس کا مقصد مصنوعی نظام تجویز کرنا اور بنانا ہے؟", "options": ["Natural science", "Social science", "Design science", "Formal science"], "answer": "Design science"},
        {"question": "What is an example of an interface component in a computer system?", "urdu_question": "کمپیوٹر سسٹم میں انٹرفیس جزو کی مثال کیا ہے؟", "options": ["The CPU", "The RAM", "The keyboard and mouse", "The power supply"], "answer": "The keyboard and mouse"},
        {"question": "Which computer component is considered permanent storage?", "urdu_question": "کون سا کمپیوٹر جزو مستقل اسٹوریج سمجھا جاتا ہے؟", "options": ["RAM", "CPU Cache", "Hard Drive (HDD) or SSD", "Registers"], "answer": "Hard Drive (HDD) or SSD"},
        {"question": "When you double-click an icon, the mouse's signal is sent to the operating system through a... connection.", "urdu_question": "جب آپ کسی آئیکن پر ڈبل کلک کرتے ہیں، تو ماؤس کا سگنل آپریٹنگ سسٹم کو کس کنکشن کے ذریعے بھیجا جاتا ہے؟", "options": ["Bluetooth", "Wi-Fi", "USB", "HDMI"], "answer": "USB"},
        {"question": "The Network in a computer system's environment connects the computer to other systems and to what else?", "urdu_question": "کمپیوٹر سسٹم کے ماحول میں نیٹ ورک کمپیوٹر کو دوسرے سسٹمز اور کس چیز سے جوڑتا ہے؟", "options": ["The power supply", "The printer", "The Internet", "The monitor"], "answer": "The Internet"},
        {"question": "In the Von Neumann model, which component is responsible for performing addition and subtraction?", "urdu_question": "وان نیومان ماڈل میں، کون سا جزو جمع اور تفریق کرنے کا ذمہ دار ہے؟", "options": ["Control Unit (CU)", "Memory", "Arithmetic Logic Unit (ALU)", "Input devices"], "answer": "Arithmetic Logic Unit (ALU)"},
        {"question": "Examples of input devices in the Von Neumann model include the keyboard, mouse, and what else?", "urdu_question": "وان نیومان ماڈل میں ان پٹ ڈیوائسز کی مثالوں میں کی بورڈ، ماؤس اور کیا شامل ہیں؟", "options": ["Printer", "Monitor", "Microphone", "Speakers"], "answer": "Microphone"},
        {"question": "In the 'Storing' stage of the Von Neumann cycle, where is the output sent?", "urdu_question": "وان نیومان سائیکل کے 'اسٹورنگ' مرحلے میں، آؤٹ پٹ کہاں بھیجا جاتا ہے؟", "options": ["Only to memory", "Only to an output device", "To a designated memory location or an output device", "Back to the CPU"], "answer": "To a designated memory location or an output device"},
        {"question": "What is 'flexibility' as an advantage of the Von Neumann architecture?", "urdu_question": "وان نیومان آرکیٹیکچر کے فائدے کے طور پر 'لچک' کیا ہے؟", "options": ["The hardware can be changed easily", "Programs can be easily changed by changing memory contents", "The system is physically flexible", "The operating system can be changed easily"], "answer": "Programs can be easily changed by changing memory contents"},
        {"question": "What is application software?", "urdu_question": "ایپلیکیشن سافٹ ویئر کیا ہے؟", "options": ["Software for managing system resources", "Software developed specifically to carry out certain functions for the user", "The operating system", "Software for controlling hardware"], "answer": "Software developed specifically to carry out certain functions for the user"},
        {"question": "What is a Wide Area Network (WAN)?", "urdu_question": "وائڈ ایریا نیٹ ورک (WAN) کیا ہے؟", "options": ["A network in a single building", "A network connecting computers across a city", "A network connecting computers across large geographical regions", "A network for a single user"], "answer": "A network connecting computers across large geographical regions"},
        {"question": "Which of these is not a basic component of a system according to the book?", "urdu_question": "کتاب کے مطابق، ان میں سے کون سا نظام کا بنیادی جزو نہیں ہے؟", "options": ["Objectives", "Components", "Price", "Environment"], "answer": "Price"},
        {"question": "What type of system is characterized by uncertainty or randomness?", "urdu_question": "کون سا نظام غیر یقینی یا بے ترتیب پن کی خصوصیت رکھتا ہے؟", "options": ["Deterministic", "Static", "Non-deterministic", "Closed"], "answer": "Non-deterministic"},
        {"question": "What does the 'Conclusion' represent in the empirical cycle of natural science?", "urdu_question": "قدرتی سائنس کے تجرباتی چکر میں 'نتیجہ' کیا ظاہر کرتا ہے؟", "options": ["The start of the experiment", "The formulation of a hypothesis", "The result of the analysis", "The initial observation"], "answer": "The result of the analysis"},
        {"question": "What is a peripheral in the context of a computer's environment?", "urdu_question": "کمپیوٹر کے ماحول کے تناظر میں ایک پیریفرل کیا ہے؟", "options": ["An internal component of the CPU", "An external device that expands the computer's capabilities", "The operating system", "A type of memory"], "answer": "An external device that expands the computer's capabilities"},
        {"question": "What does the control bus transport?", "urdu_question": "کنٹرول بس کیا منتقل کرتی ہے؟", "options": ["Memory addresses", "Data", "Electrical control signals and commands", "Power"], "answer": "Electrical control signals and commands"},
        {"question": "In the Von Neumann working cycle, which component decodes instructions?", "urdu_question": "وان نیومان ورکنگ سائیکل میں، کون سا جزو ہدایات کو ڈی کوڈ کرتا ہے؟", "options": ["ALU", "Memory", "Control Unit", "System bus"], "answer": "Control Unit"},
        {"question": "The 'Stored Program Concept' means that instructions are stored in memory just like...", "urdu_question": "'اسٹورڈ پروگرام کا تصور' کا مطلب ہے کہ ہدایات میموری میں کس طرح ذخیرہ کی جاتی ہیں؟", "options": ["Electrical signals", "Data", "Physical hardware", "Images"], "answer": "Data"},
        {"question": "Windows, macOS, and Linux are examples of:", "urdu_question": "ونڈوز، میک او ایس، اور لینکس کس کی مثالیں ہیں؟", "options": ["Application software", "Hardware", "System software (Operating Systems)", "Utility software"], "answer": "System software (Operating Systems)"},
        {"question": "What type of system emerges from biological systems when the brain is influenced by experience and environment?", "urdu_question": "جب دماغ تجربے اور ماحول سے متاثر ہوتا ہے تو حیاتیاتی نظاموں سے کس قسم کا نظام ابھرتا ہے؟", "options": ["Physical system", "Chemical system", "Psychological system", "Artificial system"], "answer": "Psychological system"},
        {"question": "What is a non-profit organization like the Edhi Foundation?", "urdu_question": "ایدھی فاؤنڈیشن جیسی غیر منافع بخش تنظیم کیا ہے؟", "options": ["A for-profit corporation", "A government institution", "An example of a social system (organization)", "A natural system"], "answer": "An example of a social system (organization)"},
        {"question": "According to the book, what is the first step in the interaction process when opening a file?", "urdu_question": "کتاب کے مطابق، فائل کھولنے کے تعامل کے عمل میں پہلا قدم کیا ہے؟", "options": ["CPU Action", "User Action", "Hard Drive Action", "Operating System Action"], "answer": "User Action"},
        {"question": "Which component of the CPU supervises the entire procedure of a calculation?", "urdu_question": "سی پی یو کا کون سا جزو حساب کتاب کے پورے طریقہ کار کی نگرانی کرتا ہے؟", "options": ["ALU", "Registers", "Control Unit", "Cache"], "answer": "Control Unit"},
        {"question": "Sequential execution is a key characteristic of which architecture?", "urdu_question": "ترتیب وار عمل درآمد کس آرکیٹیکچر کی ایک اہم خصوصیت ہے؟", "options": ["Harvard architecture", "Dataflow architecture", "Von Neumann architecture", "Parallel architecture"], "answer": "Von Neumann architecture"},
        {"question": "The 'Von Neumann bottleneck' is a problem related to:", "urdu_question": "وان نیومان کی رکاوٹ' کس سے متعلق ایک مسئلہ ہے؟", "options": ["The processor speed", "The hard drive size", "The memory capacity", "The shared data bus for instructions and data"], "answer": "The shared data bus for instructions and data"},
        {"question": "Web browsers and word processors are examples of:", "urdu_question": "ویب براؤزر اور ورڈ پروسیسر کس کی مثالیں ہیں؟", "options": ["Hardware", "System software", "Utility software", "Application software"], "answer": "Application software"},
        {"question": "The Internet is the largest example of a:", "urdu_question": "انٹرنیٹ کس کی سب سے بڑی مثال ہے؟", "options": ["LAN", "WAN", "MAN", "PAN"], "answer": "WAN"},
        {"question": "What kind of system is the human body, according to the book's description?", "urdu_question": "کتاب کی تفصیل کے مطابق، انسانی جسم کس قسم کا نظام ہے؟", "options": ["A simple system", "A sophisticated and effective system", "An artificial system", "A deterministic system"], "answer": "A sophisticated and effective system"},
        {"question": "What is a system's 'dynamic environment'?", "urdu_question": "ایک نظام کا 'متحرک ماحول' کیا ہے؟", "options": ["An environment that never changes", "An environment that can change independently of the system", "An environment with no inputs", "An environment with no outputs"], "answer": "An environment that can change independently of the system"}
    ];
    
    // State variables
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let timerId = null;

    // DOM Elements
    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();

        if (!userName || !userDetail) {
            alert("Please enter both your name and class/roll number.\n(براہ کرم اپنا نام اور کلاس/رول نمبر دونوں درج کریں۔)");
            return;
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500); // 2.5 second delay
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        showScreen(loginScreen);
    }

    function showRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = recordDetails.innerText;
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }
    
    // Event Listeners
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});