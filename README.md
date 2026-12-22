Quizmotor-projekt
Byggde denna quizmotor med hjälp av HTML, CSS och JavaScript. Quizmotorn innehåller 5 stycken olika frågetyper som finns i filen questions.json med hjälp av fetch() vilket låter frågorna att ändras utan att behöva göra någon ändring i JavaScript-koden.
Det finns som sagt 5 olika frågetyper: Single där man väljer endast ett svar. Finns även Multiple där man väljer flera svar. Det finns även "questions.json" där användare skriver text. Boolean där man väljer alternativt sant eller falskt och sista är scale som innebär att användaren väljer ett värde mellan exempel i mitt fall 1 till 5.

I mitt projekt har jag flera olika filer som ansvarar för sitt eget jobb. "index.html" är filen där man strukturerar quizet. I "style.css" programmerade jag sidans utseende. Jag har även "script.js" där jag skrev quizmotorns funktioner och det finns även "text" där man skriver frågor "questions.json". Den sista filen är "README.md" där all information om detta projektet ligger.

Hur startar man quizet? 
Alternativ 1:
Först öppnar man Visual Studio Code. Sedan klickar man på filen i menyn längst upp där ska man välja "Open folder". I den letar man efter mappen som kallas för "quizmotor-projekt". Efter att den har öppnats klickar man på filen index.html. Högerklickar i HTML-kode och väljer "Open with live server" då öppnas quiz i webbläsaren.

Alternativ 2:
Det finns ett annat alternativ att öppna quizet genom att öppna "New terminal". Viktigt är att man är i rätt projektmapp, i terminalen skriver man "npx live-server" och trycker på enter. Man får upp adressen i terminalen som man ska öppna och kan sedan starta med quizet.

Hur är frågefilen uppbyggd?
Frågorna finns i "questions.json". Varje fråga har sin egen id, frågetyp,svarsalternativ och det rätta svaret. För att kunna lägga till en ny fråga ska man öppna "questions.json" lägga till där ett nytt frågeobjekt med en id som inte skapats tidigare och frågetyp, frågetext och rättsvar om det inte är scale-fråga. Efter att man har skrivit in frågan krävs det inte att ändra något i JavaScript, eftersom quizet är byggt så att det följer samma struktur som de andra frågorna, för att de hämtas direkt från JSON-filen.
Exempel på frågan från mitt quiz:
"id": 10,
"type": "single",
"text": "Vilket språk använder vi för webbsidors funktionalitet?",
"options": ["HTML", "CSS", "JavaScript"],
"answer": 2

Begränsning i quizet
Koden körs och quiz fungerar utan problem. Det som kan vara lite konstigt är att när man svarar på scale-frågan har den varken rätt eller fel därför räknas det inte i slutpoängen, vilket leder till att maxpoängen man får är lägre än den totala man borde ha fått.
