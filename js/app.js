{
const LOGO=window.RHHS_LOGO||"img/logo.webp";
/*Google Form link */
const FORM_URL="https://docs.google.com/forms/d/e/1FAIpQLSec0tIC52FOV1LqLTgxw2rgSTDXvuHICuRD0fCKFZuDTByZOw/viewform";
/* Google Form question codes (from the pre-filled link) */
const FORM_FIELDS={name:"entry.734260922",role:"entry.1995210063",division:"entry.764260097",score:"entry.1353320976",confBefore:"entry.1465496697",confAfter:"entry.294592827",rating:"entry.1771206142",reflection:"entry.1884041493",
/* Email and station scores */
email:"entry.1869769353",s1:"entry.876604260",s2:"entry.1568470551",s3:"entry.1110901811",s4:"entry.771919013",s5:"entry.383711282"};
  /* Must match the Role options in the form exactly */
const FORM_ROLE={teacher:"Teacher",acad:"Academic Admin",admin:"Administrative Staff"};
/* Certificate signature: Principal only */
const CERT_SIGN="principal";
/* Principal's signature image (embedded, transparent PNG) */
const SIGN_IMG="data:image/png;base64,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";
const KEY="rhhs-ai-smart-staff-v1";
const o=(en,fr,ar)=>({en,fr,ar});

/* ---------- interface text ---------- */
const T={
  /* ---- Top bar and school name ---- */
tag:o("Learn · Prompt · Practice · Pledge","Apprendre · Formuler · Pratiquer · S'engager","تعلّم · اكتب · تدرّب · التزم"),
school:o("Rafic Hariri High School","Rafic Hariri High School","ثانوية رفيق الحريري"),
  /* ---- Welcome page: title, introduction and Get Started button ---- */
welcomeT:o("Welcome to Your AI Journey!","Bienvenue dans votre parcours IA !","مرحباً بك في رحلتك مع الذكاء الاصطناعي!"),
welcomeLead:o("Discover how Artificial Intelligence can enhance your daily work and support your professional growth.","Découvrez comment l'intelligence artificielle peut enrichir votre travail quotidien et soutenir votre développement professionnel.","اكتشف كيف يمكن للذكاء الاصطناعي أن يُثري عملك اليومي ويدعم نموّك المهني."),
welcomeS:o("7 interactive learning stations. Learn by doing, earn badges, and receive your certificate upon completion.","7 étapes d'apprentissage interactives. Apprenez en pratiquant, gagnez des badges et recevez votre certificat à la fin du parcours.","٧ محطات تعلّم تفاعلية. تعلّم بالممارسة، واجمع الشارات، واحصل على شهادتك عند الإتمام."),
getStarted:o("Get Started","Commencer","ابدأ الآن"),
  /* ---- Welcome page: the 3 section titles and helper lines ---- */
sec1:o("Personal Information","Informations personnelles","المعلومات الشخصية"),
sec2:o("Your AI Experience","Votre expérience de l'IA","خبرتك في الذكاء الاصطناعي"),
sec3:o("Begin Your Journey","Commencez votre parcours","ابدأ رحلتك"),
roleH:o("Please select your role:","Veuillez sélectionner votre fonction :","يرجى اختيار وظيفتك:"),
divH:o("Please select your division:","Veuillez sélectionner votre section :","يرجى اختيار قسمك:"),
confH:o("Rate your confidence on a scale of 1 to 5:","Évaluez votre niveau de confiance de 1 à 5 :","قيّم مستوى ثقتك من ١ إلى ٥:"),
  /* ---- Welcome page: notes under the Start button ---- */
note1:o("Your progress is automatically saved on this device.","Votre progression est automatiquement enregistrée sur cet appareil.","يُحفظ تقدّمك تلقائياً على هذا الجهاز."),
note2:o("When you create your certificate in Station 7, your results are sent to the school automatically.","Lorsque vous créez votre certificat à l'étape 7, vos résultats sont envoyés automatiquement à l'école.","عند إنشاء شهادتك في المحطة ٧، تُرسَل نتائجك إلى المدرسة تلقائياً."),
  /* ---- Welcome page: form labels and choices ---- */
name:o("Full Name","Nom complet","الاسم الكامل"),
email:o("School Email","E-mail scolaire","البريد الإلكتروني المدرسي"),
emailPh:o("name@rhhs.edu.lb","nom@rhhs.edu.lb","name@rhhs.edu.lb"),
emailErr:o("Please use your school email ending in @rhhs.edu.lb.","Veuillez utiliser votre e-mail scolaire se terminant par @rhhs.edu.lb.","يرجى استخدام بريدك المدرسي المنتهي بـ @rhhs.edu.lb."),
namePh:o("Enter your full name.","Saisissez votre nom complet.","أدخل اسمك الكامل."),
role:o("Your Role","Votre fonction","وظيفتك"),
division:o("Your Division","Votre section","قسمك"),
choose:o("Choose…","Choisir…","اختر…"),
usage:o("How often do you currently use AI tools?","À quelle fréquence utilisez-vous actuellement des outils d'IA ?","كم مرة تستخدم أدوات الذكاء الاصطناعي حالياً؟"),
conf:o("How confident are you in writing effective AI prompts?","Dans quelle mesure êtes-vous à l'aise pour rédiger des prompts efficaces ?","ما مدى ثقتك في كتابة أوامر فعّالة للذكاء الاصطناعي؟"),
low:o("Not confident","Pas à l'aise","غير واثق"),high:o("Very confident","Très à l'aise","واثق جداً"),
  /* ---- Welcome page: Start button and missing-information message ---- */
start:o("Start My Journey","Commencer mon parcours","ابدأ رحلتي"),
fill:o("Please enter your full name and school email, and select your role and division.","Veuillez saisir votre nom complet et votre e-mail scolaire, et sélectionner votre fonction et votre section.","يرجى إدخال اسمك الكامل وبريدك المدرسي واختيار وظيفتك وقسمك."),
  /* ---- Home page (journey map): greeting, progress and stats ---- */
hello:o("Hello","Bonjour","مرحباً"),
heroS:o("Keep going, one station at a time.","Continuez, une étape à la fois.","تابع، محطة تلو الأخرى."),
heroDone:o("Journey complete. Well done!","Parcours terminé. Bravo !","اكتملت الرحلة. أحسنت!"),
cont:o("Continue","Continuer","تابع"),
of7:o("stations","étapes","محطات"),
badgesN:o("badges","badges","شارات"),
bestScore:o("Test","Test","الاختبار"),
  /* ---- Station cards and navigation ---- */
station:o("Station","Étape","المحطة"),
done:o("Completed","Terminé","مكتملة"),
go:o("Start","Commencer","ابدأ"),
resume:o("In progress","En cours","قيد الإنجاز"),
next:o("Next station","Étape suivante","المحطة التالية"),
home:o("Journey map","Carte du parcours","خريطة الرحلة"),
mySpace:o("My space","Mon espace","مساحتي"),
  /* ---- Activity feedback: correct / wrong / try again / check ---- */
correct:o("Correct!","Correct !","صحيح!"),
notQuite:o("Not quite.","Pas tout à fait.","ليس تماماً."),
right:o("right","justes","صحيحة"),
retry:o("Try again","Réessayer","حاول مجدداً"),
check:o("Check","Vérifier","تحقّق"),
selected:o("selected","sélectionnés","محدّدة"),
  /* ---- Activity messages: privacy & hallucination check, matching, badge earned ---- */
tokTry:o("Not yet. Look again: green = found, red = not needed, dashed = missed.","Pas encore. Vert = trouvé, rouge = inutile, pointillé = oublié.","ليس بعد. الأخضر = صحيح، الأحمر = غير مطلوب، المتقطّع = فاتك."),
matchOk:o("Perfect match!","Parfait !","مطابقة تامة!"),
matchNo:o("Some answers need another look (in red).","Certaines réponses sont à revoir (en rouge).","بعض الإجابات تحتاج إلى مراجعة (بالأحمر)."),
stationDone:o("Station complete! Badge earned:","Étape terminée ! Badge obtenu :","اكتملت المحطة! حصلت على شارة:"),
  /* ---- Copy and save buttons (Prompt Lab, library, My space) ---- */
copied:o("Copied!","Copié !","تم النسخ!"),
copyFail:o("Select the text and copy it manually.","Sélectionnez le texte et copiez-le.","حدّد النص وانسخه يدوياً."),
copy:o("Copy","Copier","نسخ"),
save:o("Save to My prompts","Enregistrer dans Mes prompts","احفظ في أوامري"),
savedT:o("Saved to My prompts","Enregistré dans Mes prompts","تم الحفظ في أوامري"),
del:o("Delete","Supprimer","حذف"),
  /* ---- Prompt Lab (Station 4): builder preview and makeover ---- */
preview:o("Your prompt","Votre prompt","أمرك"),
previewEmpty:o("Fill the boxes or tap a suggestion…","Remplissez les cases ou touchez une suggestion…","املأ الخانات أو اضغط على اقتراح…"),
strength:o("Prompt strength","Force du prompt","قوة الأمر"),
mkPh:o("Rewrite it here using C.R.A.F.T.…","Réécrivez-le ici avec C.R.A.F.T.…","أعد كتابته هنا باستخدام C.R.A.F.T.…"),
model:o("See a model answer","Voir un modèle","شاهد نموذجاً"),
score:o("Score","Score","النتيجة"),
mkTip:o("Aim for at least 3 of 5.","Visez au moins 3 sur 5.","اهدف إلى ٣ من ٥ على الأقل."),
  /* ---- Prompt library (Station 5): filters, search, personalise ---- */
all:o("All","Tous","الكل"),
search:o("Search prompts…","Rechercher…","ابحث عن أمر…"),
makeMine:o("Make it mine","Personnaliser","خصّصه لي"),
noRes:o("No prompt matches.","Aucun prompt trouvé.","لا توجد نتائج."),
  /* ---- Final test (Station 6): intro, questions, result ---- */
testIntro:o("13 questions · one attempt · 80% for the certificate","13 questions · un seul essai · 80 % pour le certificat","١٣ سؤالاً · محاولة واحدة · ٨٠٪ للحصول على الشهادة"),
testStart:o("Start the test","Commencer le test","ابدأ الاختبار"),
q:o("Question","Question","السؤال"),
nextQ:o("Next","Suivant","التالي"),
finish:o("See my result","Voir mon résultat","اعرض نتيجتي"),
passT:o("You passed!","Réussi !","لقد نجحت!"),
failT:o("Almost there!","Presque !","اقتربت!"),
passS:o("Your certificate is waiting in Station 7.","Votre certificat vous attend à l'étape 7.","شهادتك بانتظارك في المحطة ٧."),
failS:o("You need 11 of 13 for the certificate. Go to Station 7 to submit your results.","Il faut 11 sur 13 pour le certificat. Allez à l'étape 7 pour envoyer vos résultats.","تحتاج إلى ١١ من ١٣ للحصول على الشهادة. اذهب إلى المحطة ٧ لإرسال نتائجك."),
best:o("Best score","Meilleur score","أفضل نتيجة"),
goCert:o("Go to my certificate","Aller à mon certificat","اذهب إلى شهادتي"),
  /* ---- Station 7: Responsible AI Pledge ---- */
pledgeT:o("RHHS Responsible AI Pledge","Engagement RHHS pour une IA responsable","تعهّد ثانوية رفيق الحريري للاستخدام المسؤول للذكاء الاصطناعي"),
pledgeH:o("Tick each promise.","Cochez chaque engagement.","ضع علامة على كل تعهّد."),
  /* ---- Station 7: reflection, confidence after, app rating ---- */
reflT:o("Reflect","Réfléchir","تأمّل"),
reflQ:o("One way I will use AI next week…","Une façon dont j'utiliserai l'IA la semaine prochaine…","طريقة سأستخدم بها الذكاء الاصطناعي الأسبوع المقبل…"),
confAfter:o("Now, how confident are you writing prompts?","Maintenant, êtes-vous à l'aise pour écrire des prompts ?","الآن، ما مدى ثقتك في كتابة الأوامر؟"),
before:o("Before","Avant","قبل"),after:o("After","Après","بعد"),
rateT:o("Rate this app","Notez cette application","قيّم هذا التطبيق"),
suggPh:o("One suggestion to improve it (optional)","Une suggestion pour l'améliorer (facultatif)","اقتراح لتحسينه (اختياري)"),
  /* ---- Station 7: certificate (locked messages, create, save) ---- */
certT:o("Your certificate","Votre certificat","شهادتك"),
lockTest:o("Complete the final test (Station 6) first.","Terminez d'abord le test final (étape 6).","أكمل الاختبار النهائي (المحطة ٦) أولاً."),
lockPledge:o("Tick all 5 pledge promises to unlock your certificate.","Cochez les 5 engagements pour débloquer votre certificat.","ضع علامة على التعهّدات الخمسة لفتح شهادتك."),
certMake:o("Create my certificate","Créer mon certificat","أنشئ شهادتي"),
certSave:o("Save as image","Enregistrer l'image","احفظها كصورة"),
certHint:o("Tip: you can also long-press (phone) or right-click (computer) the certificate to save it.","Astuce : appui long (téléphone) ou clic droit (ordinateur) sur le certificat pour l'enregistrer.","نصيحة: يمكنك أيضاً الضغط مطوّلاً (الهاتف) أو النقر بزر الفأرة الأيمن (الحاسوب) على الشهادة لحفظها."),
  /* ---- Station 7: send results to the Google Form ---- */
sendT:o("Send my results","Envoyer mes résultats","أرسل نتائجي"),
sendH:o("Your answers will be filled in automatically. Open the form, check them, then press Submit.","Vos réponses seront remplies automatiquement. Ouvrez le formulaire, vérifiez-les, puis cliquez sur Envoyer.","ستُملأ إجاباتك تلقائياً. افتح النموذج وتحقّق منها ثم اضغط إرسال."),
openForm:o("Open the form (answers filled in)","Ouvrir le formulaire (réponses remplies)","افتح النموذج (الإجابات معبّأة)"),
formSoon:o("The form link will be added by the IT Department.","Le lien du formulaire sera ajouté par le département informatique.","سيضيف قسم تكنولوجيا المعلومات رابط النموذج قريباً."),
copyAll:o("Copy my answers","Copier mes réponses","انسخ إجاباتي"),
  /* ---- Station 7: automatic sending of results ---- */
lockRate:o("Rate the app above to unlock your certificate.","Notez l'application ci-dessus pour débloquer votre certificat.","قيّم التطبيق في الأعلى لفتح شهادتك."),
sentOk:o("Your results have been sent to the school. Thank you!","Vos résultats ont été envoyés à l'école. Merci !","تم إرسال نتائجك إلى المدرسة. شكراً لك!"),
sentFail:o("Your results could not be sent. Check your internet connection.","Vos résultats n'ont pas pu être envoyés. Vérifiez votre connexion internet.","تعذّر إرسال نتائجك. تحقّق من اتصالك بالإنترنت."),
sendAgain:o("Try again","Réessayer","حاول مجدداً"),
  /* ---- One attempt only, results without certificate, email check ---- */
oneTry:o("One try only: your first answer counts.","Un seul essai : votre première réponse compte.","محاولة واحدة فقط: إجابتك الأولى هي المعتمدة."),
answersShown:o("Here are the correct answers.","Voici les bonnes réponses.","إليك الإجابات الصحيحة."),
completeAll:o("Choose an answer for each line, then check.","Choisissez une réponse pour chaque ligne, puis vérifiez.","اختر إجابة لكل سطر ثم تحقّق."),
mkEmpty:o("Write your prompt first.","Écrivez d'abord votre prompt.","اكتب أمرك أولاً."),
toS7:o("Go to Station 7","Aller à l'étape 7","اذهب إلى المحطة ٧"),
resT:o("Your results","Vos résultats","نتائجك"),
notPassedMsg:o("Your score is below 80%, so there is no certificate this time. Please submit your results so the school can plan the right support for you.","Votre score est inférieur à 80 % : pas de certificat cette fois. Envoyez vos résultats pour que l'école puisse prévoir l'accompagnement adapté.","نتيجتك أقل من ٨٠٪، لذا لا شهادة هذه المرة. أرسل نتائجك لتتمكّن المدرسة من تخطيط الدعم المناسب لك."),
submitRes:o("Submit my results","Envoyer mes résultats","أرسل نتائجي"),
lockEmail:o("Add your school email to continue.","Ajoutez votre e-mail scolaire pour continuer.","أضف بريدك المدرسي للمتابعة."),
saveEmail:o("Save","Enregistrer","حفظ"),
  /* ---- Results summary labels (Station 7 box; first line partly unused) ---- */
lName:o("Name","Nom","الاسم"),lRole:o("Role","Fonction","الوظيفة"),lDiv:o("Division","Section","القسم"),lScore:o("Test score","Score au test","نتيجة الاختبار"),lConf:o("Confidence","Confiance","الثقة"),lRate:o("App rating","Note de l'application","تقييم التطبيق"),lRefl:o("Reflection","Réflexion","التأمّل"),lSugg:o("Suggestion","Suggestion","الاقتراح"),
lCB:o("Confidence before (1–5)","Confiance avant (1–5)","الثقة قبل (١–٥)"),lCA:o("Confidence after (1–5)","Confiance après (1–5)","الثقة بعد (١–٥)"),lRS:o("Reflection and suggestion","Réflexion et suggestion","التأمّل والاقتراح"),
  /* ---- My space: badges, prompts, favourites, glossary, profile, reset ---- */
myBadges:o("My badges","Mes badges","شاراتي"),
myPrompts:o("My prompts","Mes prompts","أوامري"),
favs:o("Favourite prompts","Prompts favoris","الأوامر المفضّلة"),
noPrompts:o("Nothing saved yet. Build one in the Prompt Lab.","Rien pour l'instant. Créez-en un au Labo de prompts.","لا شيء بعد. أنشئ أمراً في مختبر الأوامر."),
noFavs:o("Tap the star on a library prompt to keep it here.","Touchez l'étoile d'un prompt pour le garder ici.","اضغط على النجمة في أي أمر لحفظه هنا."),
glossary:o("Mini glossary","Mini glossaire","مسرد مصغّر"),
profile:o("My profile","Mon profil","ملفي"),
reset:o("Reset my progress","Réinitialiser ma progression","إعادة ضبط تقدّمي"),
resetSure:o("Yes, erase everything","Oui, tout effacer","نعم، احذف كل شيء"),
cancel:o("Cancel","Annuler","إلغاء"),
  /* ---- Saved-progress note (My space) ---- */
local:o("Your progress is automatically saved on this device. When you create your certificate in Station 7, your results are sent to the school automatically.","Votre progression est automatiquement enregistrée sur cet appareil. Lorsque vous créez votre certificat à l'étape 7, vos résultats sont envoyés automatiquement à l'école.","يُحفظ تقدّمك تلقائياً على هذا الجهاز. عند إنشاء شهادتك في المحطة ٧، تُرسَل نتائجك إلى المدرسة تلقائياً."),
  /* ---- Certificate preview page (#cert-preview, for the Principal's choice) ---- */
previewMode:o("Certificate preview (for the Principal's decision)","Aperçu du certificat (choix de la Direction)","معاينة الشهادة (لقرار الإدارة)"),
sigOpt:o("Signature option","Option de signature","خيار التوقيع"),
sigP:o("Principal","Direction","المديرة"),sigI:o("IT Department","Département informatique","قسم تكنولوجيا المعلومات"),sigB:o("Both","Les deux","كلاهما"),
sample:o("Sample Staff Member","Exemple de membre du personnel","اسم موظف تجريبي"),
  /* ---- Certificate wording and Principal's name/title ---- */
certTitle:o("Certificate of Completion","Certificat de réussite","شهادة إتمام"),
certThis:o("This certifies that","Ce certificat atteste que","تشهد ثانوية رفيق الحريري بأنّ"),
certDid:o("has successfully completed","a suivi avec succès le programme","قد أتمّ بنجاح برنامج"),
certSub:o("Smart and responsible use of AI · Prompt engineering","Usage intelligent et responsable de l'IA · Ingénierie de prompt","الاستخدام الذكي والمسؤول للذكاء الاصطناعي · هندسة الأوامر"),
pName:o("Mrs. Nadine Zeidan El Hariri","Mme Nadine Zeidan El Hariri","السيدة نادين زيدان الحريري"),
pTitle:o("Principal","Directrice","المديرة"),
  /* ---- UNUSED: old illustration texts (safe to keep or delete) ---- */
bubble:o("Let's try!","On essaie !","لنجرّب!"),
board:o("= a great prompt","= un super prompt","= أمر ممتاز"),
  /* ---- IT team note label on each station ---- */
coachL:o("A note from the IT team","Un mot de l'équipe informatique","ملاحظة من فريق تكنولوجيا المعلومات"),
  /* ---- Footer ---- */
footHand:o("Made with care for RHHS Staff","Conçu avec soin pour le personnel de RHHS","صُمّم بعناية لفريق ثانوية رفيق الحريري"),
  /* ---- UNUSED: old laptop picture texts (safe to keep or delete) ---- */
sceneAlt:o("A laptop showing a C.R.A.F.T. prompt and the AI answer","Un ordinateur portable montrant un prompt C.R.A.F.T. et la réponse de l'IA","حاسوب محمول يعرض أمراً بمعادلة C.R.A.F.T. وإجابة الذكاء الاصطناعي"),
aiName:o("AI assistant","Assistant IA","المساعد الذكي"),
aiReply:o("Here is your 45-minute lesson plan:","Voici votre plan de cours de 45 minutes :","إليك خطة الدرس لمدة ٤٥ دقيقة:"),
  /* ---- Footer: app name and department ---- */
footer:o("RHHS AI Smart Staff | IT Department","RHHS AI Smart Staff | Département informatique","RHHS AI Smart Staff | قسم تكنولوجيا المعلومات")
};

const ROLES=[{k:"teacher",n:o("Teacher","Enseignant(e)","معلّم/ة")},{k:"acad",n:o("Academic Administrator","Administrateur pédagogique","إداري أكاديمي")},{k:"admin",n:o("Administrative Staff","Personnel administratif","موظف إداري")}];
const DIVS=[o("Administrative","Administration","الإدارة"),o("Preschool","Préscolaire","الروضة"),o("Elementary","Élémentaire","المرحلة الابتدائية"),o("Intermediate","Intermédiaire","المرحلة المتوسطة"),o("Secondary","Secondaire","المرحلة الثانوية"),o("Technical","Technique","القسم التقني")];
const USE=[o("Never","Jamais","أبداً"),o("Sometimes","Parfois","أحياناً"),o("Daily","Tous les jours","يومياً")];

/* ---------- stations ---------- */
const ST=[
{k:"s1",ic:"spark",t:o("AI warm-up","Échauffement IA","الإحماء"),s:o("What can AI really do?","Que peut vraiment faire l'IA ?","ماذا يستطيع الذكاء الاصطناعي فعلاً؟"),b:o("AI Explorer","Explorateur IA","مستكشف الذكاء الاصطناعي"),acts:["mf","hh"]},
{k:"s2",ic:"shield",t:o("Smart & safe use","Usage intelligent et sûr","الاستخدام الذكي والآمن"),s:o("Protect data. Check facts.","Protégez les données. Vérifiez les faits.","احمِ البيانات. تحقّق من المعلومات."),b:o("Safe User","Utilisateur prudent","المستخدم الآمن"),acts:["sr","pv","hl"]},
{k:"s3",ic:"blocks",t:o("The C.R.A.F.T. formula","La formule C.R.A.F.T.","معادلة C.R.A.F.T."),s:o("Five parts make a great prompt.","Cinq éléments font un excellent prompt.","خمسة عناصر تصنع أمراً ممتازاً."),b:o("Prompt Apprentice","Apprenti du prompt","متدرّب الأوامر"),acts:["mt","lb","ws"]},
{k:"s4",ic:"flask",t:o("Prompt Lab","Labo de prompts","مختبر الأوامر"),s:o("Build, fix and save your prompts.","Créez, corrigez et enregistrez vos prompts.","ابنِ أوامرك وحسّنها واحفظها."),b:o("Prompt Engineer","Ingénieur du prompt","مهندس الأوامر"),acts:["bd","mk"]},
{k:"s5",ic:"book",t:o("Prompt library","Bibliothèque de prompts","مكتبة الأوامر"),s:o("Ready-to-use prompts for your work.","Des prompts prêts à l'emploi.","أوامر جاهزة لعملك اليومي."),b:o("Prompt Collector","Collectionneur de prompts","جامع الأوامر"),acts:["lib"]},
{k:"s6",ic:"test",t:o("Final test","Test final","الاختبار النهائي"),s:o("13 questions. One attempt.","13 questions. Un seul essai.","١٣ سؤالاً. محاولة واحدة."),b:o("AI Smart Staff","AI Smart Staff","AI Smart Staff"),acts:["test"]},
{k:"s7",ic:"medal",t:o("Pledge & certificate","Engagement et certificat","التعهّد والشهادة"),s:o("Commit, reflect, celebrate.","Engagez-vous, réfléchissez, célébrez.","التزم، تأمّل، احتفل."),b:o("Responsible User","Utilisateur responsable","المستخدم المسؤول"),acts:["cert"]}
];
const ACT={
mf:o("Myth or fact?","Mythe ou réalité ?","خرافة أم حقيقة؟"),
hh:o("AI helps or a human decides?","L'IA aide ou l'humain décide ?","يساعد الذكاء الاصطناعي أم يقرّر الإنسان؟"),
sr:o("Smart or risky?","Intelligent ou risqué ?","ذكي أم خطِر؟"),
pv:o("Privacy check","Contrôle de confidentialité","فحص الخصوصية"),
hl:o("Spot the hallucination","Repérez l'hallucination","اكتشف الهلوسة"),
mt:o("Match the formula","Associez la formule","طابِق المعادلة"),
lb:o("Label the prompt","Étiquetez le prompt","صنّف أجزاء الأمر"),
ws:o("Weak or strong?","Faible ou efficace ?","ضعيف أم قوي؟"),
bd:o("Prompt builder","Générateur de prompt","منشئ الأوامر"),
mk:o("Prompt makeover","Relooking de prompt","تحسين الأوامر"),
lib:o("Copy, star or personalise a prompt","Copiez, aimez ou personnalisez un prompt","انسخ أمراً أو ميّزه بنجمة أو خصّصه"),
test:o("Complete the test","Terminer le test","أكمل الاختبار"),
cert:o("Get your certificate","Obtenir le certificat","احصل على شهادتك")
};
const HINT={
mf:o("Decide for each card, then read why.","Décidez pour chaque carte, puis lisez pourquoi.","قرّر لكل بطاقة ثم اقرأ السبب."),
hh:o("Where can AI help, and where must a person decide?","Où l'IA peut-elle aider, et où une personne doit-elle décider ?","أين يساعد الذكاء الاصطناعي، وأين يجب أن يقرّر الإنسان؟"),
sr:o("10 real school situations. Smart or risky?","10 situations réelles. Intelligent ou risqué ?","١٠ مواقف مدرسية حقيقية. ذكي أم خطِر؟"),
pv:o("Tap the personal data you must remove before using AI.","Touchez les données personnelles à retirer avant d'utiliser l'IA.","اضغط على البيانات الشخصية التي يجب حذفها قبل استخدام الذكاء الاصطناعي."),
hl:o("An AI tool wrote these quiz facts. Tap the 2 false ones.","Une IA a écrit ces faits pour un quiz. Touchez les 2 faux.","كتبت أداة ذكاء اصطناعي هذه المعلومات لاختبار. اضغط على المعلومتين الخاطئتين."),
mt:o("Match each description to its letter.","Associez chaque description à sa lettre.","طابِق كل وصف مع حرفه."),
lb:o("Which C.R.A.F.T. part is each sentence?","Quel élément C.R.A.F.T. pour chaque phrase ?","إلى أي عنصر من C.R.A.F.T. تنتمي كل جملة؟"),
ws:o("Pick the stronger prompt each round. Careful: longer is not always stronger!","Choisissez le prompt le plus efficace. Attention : plus long ne veut pas dire meilleur !","اختر الأمر الأقوى في كل جولة. انتبه: الأطول ليس دائماً الأقوى!"),
bd:o("Fill the 5 boxes (or tap ideas), copy your prompt, then save it.","Remplissez les 5 cases (ou touchez une idée), copiez, puis enregistrez.","املأ الخانات الخمس (أو اضغط على فكرة)، انسخ أمرك ثم احفظه."),
mk:o("Turn each weak prompt into a strong one.","Transformez chaque prompt faible en prompt efficace.","حوّل كل أمر ضعيف إلى أمر قوي.")
};

/* ---------- C.R.A.F.T. ---------- */
const CR=[
{k:"C",n:o("Context","Contexte","السياق"),d:o("Your audience and the situation","Votre public et la situation","جمهورك والموقف")},
{k:"R",n:o("Role","Rôle","الدور"),d:o("Who the AI should act as","Le rôle que l'IA doit jouer","الدور الذي يؤديه الذكاء الاصطناعي")},
{k:"A",n:o("Action","Action","المهمة"),d:o("Exactly what you want done","Ce que vous voulez exactement","ما تريده بالضبط")},
{k:"F",n:o("Format","Format","الشكل"),d:o("Table, list, length, number of items","Tableau, liste, longueur, nombre d'éléments","جدول، قائمة، طول، عدد العناصر")},
{k:"T",n:o("Tone","Ton","الأسلوب"),d:o("Formal, friendly, simple, encouraging","Formel, amical, simple, encourageant","رسمي، ودّي، بسيط، مشجّع")}
];

/* ---------- activity content ---------- */
const MF_L=[o("Myth","Mythe","خرافة"),o("Fact","Fait","حقيقة")];
const MF=[
{s:o("AI is always right.","L'IA a toujours raison.","الذكاء الاصطناعي دائماً على حق."),a:0,why:o("AI can sound sure and still be wrong. Always check.","L'IA peut sembler sûre et se tromper. Vérifiez toujours.","قد يبدو واثقاً ويخطئ. تحقّق دائماً.")},
{s:o("AI can draft a lesson plan in seconds.","L'IA peut rédiger un plan de cours en quelques secondes.","يمكن للذكاء الاصطناعي إعداد مسودة خطة درس في ثوانٍ."),a:1,why:o("A great first draft that you adapt to your class.","Un bon premier jet, à adapter à votre classe.","مسودة أولى ممتازة تكيّفها مع صفّك.")},
{s:o("AI knows my students as well as I do.","L'IA connaît mes élèves aussi bien que moi.","الذكاء الاصطناعي يعرف طلابي كما أعرفهم."),a:0,why:o("Only you know your students and their needs.","Vous seul(e) connaissez vos élèves et leurs besoins.","أنت وحدك تعرف طلابك واحتياجاتهم.")},
{s:o("A clearer prompt gives a better answer.","Un prompt plus clair donne une meilleure réponse.","الأمر الأوضح يعطي إجابة أفضل."),a:1,why:o("That is what prompt engineering is all about.","C'est tout l'art du prompt.","وهذا هو جوهر هندسة الأوامر.")},
{s:o("It is fine to paste student grades into AI.","On peut coller les notes des élèves dans l'IA.","لا بأس بلصق علامات الطلاب في أداة الذكاء الاصطناعي."),a:0,why:o("Never share personal data with AI tools.","Ne partagez jamais de données personnelles.","لا تشارك البيانات الشخصية أبداً.")},
{s:o("AI can simplify and translate texts.","L'IA peut simplifier et traduire des textes.","يمكن للذكاء الاصطناعي تبسيط النصوص وترجمتها."),a:1,why:o("Very useful, but always review the result.","Très utile, mais relisez toujours le résultat.","مفيد جداً، لكن راجع النتيجة دائماً.")}
];
const HH_L=[o("AI can help","L'IA peut aider","يساعد الذكاء الاصطناعي"),o("A human decides","L'humain décide","الإنسان يقرّر")];
const HH=[
{s:o("Drafting a parent newsletter","Rédiger une lettre d'information aux parents","صياغة نشرة إخبارية للأهل"),a:0,why:o("AI drafts, you review.","L'IA rédige, vous relisez.","الذكاء الاصطناعي يكتب المسودة وأنت تراجع.")},
{s:o("Deciding a student's final grade","Décider de la note finale d'un élève","تحديد العلامة النهائية لطالب"),a:1,why:o("Grades need professional judgment.","La note exige un jugement professionnel.","العلامات تحتاج إلى حكم مهني.")},
{s:o("Generating quiz ideas","Trouver des idées de quiz","توليد أفكار لاختبار قصير"),a:0,why:o("Fast ideas, and you choose the best.","Des idées rapides, et vous choisissez.","أفكار سريعة وأنت تختار الأفضل.")},
{s:o("A sensitive talk with a parent","Une discussion délicate avec un parent","حديث حسّاس مع أحد الأهل"),a:1,why:o("Empathy and trust are human work.","L'empathie et la confiance sont humaines.","التعاطف والثقة عمل إنساني.")},
{s:o("Summarizing a long document","Résumer un long document","تلخيص مستند طويل"),a:0,why:o("A great time-saver. Check the key points.","Gain de temps. Vérifiez l'essentiel.","يوفّر الوقت. تحقّق من النقاط الأساسية.")},
{s:o("A concern about a student's well-being","Une inquiétude sur le bien-être d'un élève","قلق بشأن رفاه أحد الطلاب"),a:1,why:o("Refer to the school psychologist, not to AI.","Orientez vers le psychologue, pas vers l'IA.","أحِله إلى المرشد النفسي، لا إلى الذكاء الاصطناعي.")}
];
const SR_L=[o("Smart","Intelligent","ذكي"),o("Risky","Risqué","خطِر")];
const SR=[
{s:o("Asking AI for 5 warm-up ideas on fractions","Demander 5 idées d'échauffement sur les fractions","طلب ٥ أفكار تمهيدية عن الكسور"),a:0,why:o("No personal data, quick ideas.","Aucune donnée personnelle, idées rapides.","بلا بيانات شخصية، وأفكار سريعة.")},
{s:o("Pasting a student's name and medical details","Coller le nom et les données médicales d'un élève","لصق اسم طالب وتفاصيله الطبية"),a:1,why:o("Private data must never go into AI.","Les données privées ne vont jamais dans l'IA.","البيانات الخاصة لا تُدخل أبداً في الذكاء الاصطناعي.")},
{s:o("Using AI exam questions without reading them","Utiliser des questions d'examen IA sans les lire","استخدام أسئلة امتحان من الذكاء الاصطناعي دون قراءتها"),a:1,why:o("Always review before students see it.","Relisez toujours avant les élèves.","راجعها دائماً قبل أن يراها الطلاب.")},
{s:o("Asking AI to simplify a text for young learners","Demander à l'IA de simplifier un texte pour de jeunes élèves","طلب تبسيط نص لطلاب صغار"),a:0,why:o("Great for differentiation.","Idéal pour différencier.","ممتاز للتعليم المتمايز.")},
{s:o("Sharing a colleague's phone number with AI","Partager le numéro d'un collègue avec l'IA","مشاركة رقم هاتف زميل مع الذكاء الاصطناعي"),a:1,why:o("Personal data stays private.","Les données personnelles restent privées.","البيانات الشخصية تبقى خاصة.")},
{s:o("Drafting a polite reminder email with no names","Rédiger un rappel poli sans aucun nom","صياغة بريد تذكير مهذّب دون أسماء"),a:0,why:o("Safe and saves time.","Sûr et rapide.","آمن ويوفّر الوقت.")},
{s:o("Copying AI statistics into a report unchecked","Copier des statistiques de l'IA sans vérifier","نسخ إحصاءات من الذكاء الاصطناعي إلى تقرير دون تحقّق"),a:1,why:o("AI can invent numbers. Verify.","L'IA peut inventer des chiffres. Vérifiez.","قد يخترع أرقاماً. تحقّق منها.")},
{s:o("Asking for a rubric, then editing it","Demander une grille, puis l'adapter","طلب سُلّم تقييم ثم تعديله"),a:0,why:o("AI drafts, your expertise finishes.","L'IA ébauche, votre expertise finalise.","يبدأ الذكاء الاصطناعي وتُكمل خبرتك.")},
{s:o("Letting AI decide which student gets a warning","Laisser l'IA décider quel élève reçoit un avertissement","ترك الذكاء الاصطناعي يقرّر أي طالب ينال إنذاراً"),a:1,why:o("Decisions about people stay human.","Les décisions sur les personnes restent humaines.","القرارات المتعلّقة بالأشخاص تبقى بشرية.")},
{s:o("Telling students when AI helped make a material","Dire aux élèves quand l'IA a aidé","إخبار الطلاب عندما يساعد الذكاء الاصطناعي في إعداد مادة"),a:0,why:o("Transparency builds trust.","La transparence crée la confiance.","الشفافية تبني الثقة.")}
];
const PRIV={
en:["Please write a report about ",["Lina Haddad",1]," in ",["EB8",0],". Her mother's phone is ",["03 123 456",1],". She scored ",["42/100",1]," in ",["Math",0]," and needs more confidence in ",["group work",0],"."],
fr:["Rédige un rapport sur ",["Lina Haddad",1]," en ",["EB8",0],". Le téléphone de sa mère est le ",["03 123 456",1],". Elle a eu ",["42/100",1]," en ",["maths",0]," et manque de confiance en ",["travail de groupe",0],"."],
ar:["اكتب تقريراً عن ",["لينا حداد",1]," في صف ",["EB8",0],". رقم هاتف والدتها ",["03 123 456",1],". حصلت على ",["42/100",1]," في ",["الرياضيات",0]," وتحتاج إلى ثقة أكبر في ",["العمل الجماعي",0],"."]
};
const PRIV_OK=o("Well done! The name, phone number and exact score are personal. A safe version: “Write a short progress report for an EB8 student who is below average in Math and needs more confidence in group work.”","Bravo ! Le nom, le téléphone et la note exacte sont personnels. Version sûre : « Rédige un court rapport de progrès pour un élève d'EB8, en dessous de la moyenne en maths, qui manque de confiance en travail de groupe. »","أحسنت! الاسم ورقم الهاتف والعلامة الدقيقة بيانات شخصية. نسخة آمنة: «اكتب تقرير تقدّم قصيراً لطالب في صف EB8 مستواه دون المتوسط في الرياضيات ويحتاج إلى ثقة أكبر في العمل الجماعي».");
const HAL={
en:[["Water boils at 100 °C at sea level.",0]," ",["The Great Wall of China is easy to see from the Moon with the naked eye.",1]," ",["Plants use sunlight to make their food (photosynthesis).",0]," ",["Shakespeare wrote the novel Pride and Prejudice.",1]," ",["Beirut is the capital of Lebanon.",0]],
fr:[["L'eau bout à 100 °C au niveau de la mer.",0]," ",["La Grande Muraille de Chine est visible à l'œil nu depuis la Lune.",1]," ",["Les plantes utilisent la lumière du soleil pour fabriquer leur nourriture (photosynthèse).",0]," ",["Shakespeare a écrit le roman Orgueil et Préjugés.",1]," ",["Beyrouth est la capitale du Liban.",0]],
ar:[["يغلي الماء عند ١٠٠ درجة مئوية عند مستوى سطح البحر.",0]," ",["يمكن رؤية سور الصين العظيم بالعين المجرّدة من القمر.",1]," ",["تستخدم النباتات ضوء الشمس لصنع غذائها (التمثيل الضوئي).",0]," ",["كتب شكسبير رواية «كبرياء وتحامل».",1]," ",["بيروت عاصمة لبنان.",0]]
};
const HAL_OK=o("Great eye! The Wall is not visible from the Moon, and Pride and Prejudice is by Jane Austen. AI said both with confidence, so always verify.","Bien vu ! La Muraille n'est pas visible depuis la Lune, et Orgueil et Préjugés est de Jane Austen. L'IA l'a affirmé avec assurance : vérifiez toujours.","أحسنت الملاحظة! السور لا يُرى من القمر، ورواية «كبرياء وتحامل» لجين أوستن. قالها الذكاء الاصطناعي بثقة، لذا تحقّق دائماً.");
const LB=[
{s:o("Act as an experienced English teacher.","Agis comme un professeur d'anglais expérimenté.","تصرّف كمعلّم لغة إنجليزية ذي خبرة."),a:"R"},
{s:o("My EB7 class has 25 mixed-level students.","Ma classe d'EB7 compte 25 élèves de niveaux variés.","في صفّي EB7 ٢٥ طالباً بمستويات مختلفة."),a:"C"},
{s:o("Create a 45-minute lesson plan on finding the main idea.","Crée un plan de cours de 45 minutes sur l'idée principale.","أنشئ خطة درس مدتها ٤٥ دقيقة عن إيجاد الفكرة الرئيسة."),a:"A"},
{s:o("Present it as a table with timings and an exit ticket.","Présente-le en tableau avec les durées et un ticket de sortie.","اعرضها في جدول مع التوقيت وبطاقة خروج."),a:"F"},
{s:o("Use clear, student-friendly language.","Utilise un langage clair et adapté aux élèves.","استخدم لغة واضحة ومناسبة للطلاب."),a:"T"}
];
const MT=[{s:"T"},{s:"A"},{s:"C"},{s:"F"},{s:"R"}].map(x=>({s:CR.find(c=>c.k===x.s).d,a:x.s}));
const WS_Q=o("Which prompt is stronger?","Quel prompt est le plus efficace ?","أي أمر أقوى؟");
const WS=[
/* 1. Long but empty vs short and clear (answer: 2nd) */
{opts:[o("Hi! I hope you are well. I am a teacher and I have so much work, so please, if you can, help me with something for my science class, anything you think is good. Thank you so much!","Bonjour ! J'espère que tu vas bien. Je suis enseignant et j'ai beaucoup de travail, alors s'il te plaît, aide-moi avec quelque chose pour mon cours de sciences, ce que tu trouves bien. Merci beaucoup !","مرحباً! أتمنى أن تكون بخير. أنا معلّم ولديّ عمل كثير، فأرجوك ساعدني بشيء لحصة العلوم، أي شيء تراه مناسباً. شكراً جزيلاً!"),o("Write 5 true/false questions on plant parts for EB3, with answers.","Écris 5 questions vrai/faux sur les parties de la plante pour EB3, avec les réponses.","اكتب ٥ أسئلة صح/خطأ عن أجزاء النبتة لصف EB3 مع الإجابات.")],a:1,why:o("Longer is not stronger: the first is polite but says nothing clear.","Plus long ne veut pas dire plus efficace : le premier est poli mais ne dit rien de précis.","الأطول ليس الأقوى: الأول مهذّب لكنه لا يحدّد شيئاً.")},
/* 2. Same goal, one shares private data (answer: 1st) */
{opts:[o("Write a kind report-card comment for a Grade 7 student who is struggling in Math. Add 2 next steps. Max 50 words.","Rédige une appréciation bienveillante pour un élève de Grade 7 en difficulté en maths. Ajoute 2 pistes. 50 mots max.","اكتب ملاحظة لطيفة في الشهادة لطالب في الصف السابع يواجه صعوبة في الرياضيات. أضف خطوتين للتحسّن. ٥٠ كلمة كحد أقصى."),o("Write a kind report-card comment for Lara Haddad, 7B, who got 42% in Math because her father lost his job.","Rédige une appréciation bienveillante pour Lara Haddad, 7B, qui a eu 42 % en maths car son père a perdu son emploi.","اكتب ملاحظة لطيفة في الشهادة للطالبة لارا حداد، 7B، التي نالت ٤٢٪ في الرياضيات لأن والدها فقد عمله.")],a:0,why:o("Same task, but no name, marks or family details. Privacy first.","Même tâche, sans nom, notes ni détails familiaux. La confidentialité d'abord.","المهمة نفسها لكن من دون اسم أو علامات أو تفاصيل عائلية. الخصوصية أولاً.")},
/* 3. Contradictions vs clear (answer: 2nd) */
{opts:[o("Write a very detailed lesson plan covering everything about fractions for all grades, in one short sentence, formal but very funny.","Écris un plan de leçon très détaillé sur tout ce qui concerne les fractions pour tous les niveaux, en une phrase courte, formel mais très drôle.","اكتب خطة درس مفصّلة جداً تغطي كل شيء عن الكسور لكل الصفوف، في جملة قصيرة واحدة، رسمية ومضحكة جداً."),o("Write a 40-minute EB4 lesson plan on equivalent fractions: aim, warm-up, activity, exit ticket.","Écris un plan de leçon de 40 min pour EB4 sur les fractions équivalentes : objectif, mise en route, activité, ticket de sortie.","اكتب خطة درس ٤٠ دقيقة لصف EB4 عن الكسور المتكافئة: الهدف، التمهيد، النشاط، بطاقة الخروج.")],a:1,why:o("The first contradicts itself: “very detailed” in “one sentence”, “all grades” at once.","Le premier se contredit : « très détaillé » en « une phrase », « tous les niveaux » à la fois.","الأول يناقض نفسه: «مفصّلة جداً» في «جملة واحدة» و«لكل الصفوف» معاً.")},
/* 4. Asks AI for official facts vs uses AI well (answer: 1st) */
{opts:[o("Give me 5 tips to prepare Grade 9 students for the official exams. I will check the dates on the Ministry website.","Donne-moi 5 conseils pour préparer les élèves de Grade 9 aux examens officiels. Je vérifierai les dates sur le site du Ministère.","أعطني ٥ نصائح لتحضير طلاب الصف التاسع للامتحانات الرسمية. سأتحقق من المواعيد على موقع الوزارة."),o("Tell me the exact dates of next year's Lebanese official exams and the new Ministry grading rules.","Donne-moi les dates exactes des examens officiels libanais de l'an prochain et les nouvelles règles de notation du Ministère.","أعطني المواعيد الدقيقة للامتحانات الرسمية اللبنانية للعام المقبل وقواعد التصحيح الجديدة للوزارة.")],a:0,why:o("AI can invent dates and rules. Use it for ideas; take official facts from the source.","L'IA peut inventer dates et règles. Utilisez-la pour des idées, et prenez les faits officiels à la source.","قد يخترع الذكاء الاصطناعي مواعيد وقواعد. استخدمه للأفكار وخذ المعلومات الرسمية من مصدرها.")},
/* 5. One clear task vs a pile of tasks (answer: 1st) */
{opts:[o("Translate this circular into Arabic for parents. Keep it formal and simple.","Traduis cette circulaire en arabe pour les parents. Garde un ton formel et simple.","ترجم هذا التعميم إلى العربية للأهل. اجعله رسمياً وبسيطاً."),o("Translate this, and also fix it, make it nicer, shorter or longer if needed, add emojis, turn it into a poster, write a reply, and anything else you think of.","Traduis ça, corrige-le aussi, rends-le plus joli, plus court ou plus long si besoin, ajoute des emojis, fais-en une affiche, écris une réponse, et tout ce que tu veux.","ترجم هذا، وصحّحه أيضاً، واجعله أجمل، أقصر أو أطول إذا لزم، وأضف رموزاً تعبيرية، وحوّله إلى ملصق، واكتب رداً، وأي شيء آخر تراه.")],a:0,why:o("One clear task beats a list of mixed tasks.","Une tâche claire vaut mieux qu'une liste de tâches mélangées.","مهمة واحدة واضحة أفضل من قائمة مهام متداخلة.")},
/* 6. Wrong role vs right role (answer: 2nd) */
{opts:[o("You are a famous Hollywood director. Write the fire-evacuation steps for Grade 1 students.","Tu es un célèbre réalisateur d'Hollywood. Écris les étapes d'évacuation incendie pour les élèves de Grade 1.","أنت مخرج مشهور في هوليوود. اكتب خطوات الإخلاء عند الحريق لطلاب الصف الأول."),o("You are a school safety officer. Write fire-evacuation steps for Grade 1 in 5 short, simple sentences.","Tu es responsable de la sécurité de l'école. Écris les étapes d'évacuation incendie pour Grade 1 en 5 phrases courtes et simples.","أنت مسؤول السلامة في المدرسة. اكتب خطوات الإخلاء عند الحريق للصف الأول في ٥ جمل قصيرة وبسيطة.")],a:1,why:o("The role must fit the task. Safety needs a safety expert, not drama.","Le rôle doit correspondre à la tâche. La sécurité demande un expert, pas du spectacle.","يجب أن يناسب الدور المهمة. السلامة تحتاج خبيراً لا عرضاً درامياً.")},
/* 7. Clear criteria vs vague request (answer: 1st) */
{opts:[o("Grade this Grade 8 essay out of 20: ideas /8, organization /6, language /6. Give 2 strengths and 2 tips.","Note cette rédaction de Grade 8 sur 20 : idées /8, organisation /6, langue /6. Donne 2 points forts et 2 conseils.","صحّح هذا الإنشاء للصف الثامن على ٢٠: الأفكار /٨، التنظيم /٦، اللغة /٦. اذكر نقطتي قوة ونصيحتين."),o("Read this essay, tell me what you think, maybe give it a mark and some comments if you can.","Lis cette rédaction, dis-moi ce que tu en penses, mets peut-être une note et quelques commentaires si tu peux.","اقرأ هذا الإنشاء وقل لي رأيك، وربما ضع علامة وبعض الملاحظات إن استطعت.")],a:0,why:o("Clear criteria give a fair, useful grade.","Des critères clairs donnent une note juste et utile.","المعايير الواضحة تعطي علامة عادلة ومفيدة.")},
/* 8. (answer: 2nd) */
{opts:[o("Make it better.","Améliore-le.","حسّنه."),o("Rewrite this paragraph in a formal tone, under 80 words, and correct the grammar.","Réécris ce paragraphe dans un ton formel, en moins de 80 mots, et corrige la grammaire.","أعد كتابة هذه الفقرة بأسلوب رسمي في أقل من ٨٠ كلمة وصحّح القواعد.")],a:1,why:o("It says exactly what “better” means.","Il dit précisément ce que « mieux » veut dire.","يوضح بالضبط معنى «أفضل».")}
];

/* ---------- builder suggestions ---------- */
const SUG={
teacher:{
R:[o("Act as an experienced EB6 science teacher.","Agis comme un professeur de sciences d'EB6 expérimenté.","تصرّف كمعلّم علوم ذي خبرة لصف EB6."),o("You are a creative primary-school English teacher.","Tu es un professeur d'anglais créatif au primaire.","أنت معلّم لغة إنجليزية مبدع في المرحلة الابتدائية.")],
C:[o("My class has 24 students with mixed levels; 3 need learning support.","Ma classe compte 24 élèves de niveaux variés ; 3 ont besoin de soutien.","في صفّي ٢٤ طالباً بمستويات مختلفة، و٣ منهم يحتاجون إلى دعم تعلّمي."),o("We are starting a new unit and students know little about it.","Nous commençons une nouvelle unité et les élèves la connaissent peu.","نبدأ وحدة جديدة ومعرفة الطلاب بها قليلة.")],
A:[o("Create a 40-minute lesson plan on the water cycle.","Crée un plan de cours de 40 minutes sur le cycle de l'eau.","أنشئ خطة درس مدتها ٤٠ دقيقة عن دورة الماء."),o("Write 8 differentiated questions on the text below.","Rédige 8 questions différenciées sur le texte ci-dessous.","اكتب ٨ أسئلة متمايزة عن النص أدناه.")]},
acad:{
R:[o("Act as an experienced academic coordinator.","Agis comme un coordinateur pédagogique expérimenté.","تصرّف كمنسّق أكاديمي ذي خبرة."),o("You are a head of division at a K–12 school.","Tu es responsable de section dans une école K–12.","أنت رئيس قسم في مدرسة من الروضة حتى الصف الثاني عشر.")],
C:[o("We have a department meeting with 12 teachers next week.","Nous avons une réunion de département avec 12 enseignants la semaine prochaine.","لدينا اجتماع قسم مع ١٢ معلّماً الأسبوع المقبل."),o("Teachers need feedback after classroom observations.","Les enseignants ont besoin d'un retour après les observations de classe.","يحتاج المعلّمون إلى تغذية راجعة بعد المشاهدات الصفية.")],
A:[o("Create a meeting agenda with 5 points.","Crée un ordre du jour en 5 points.","أنشئ جدول أعمال من ٥ نقاط."),o("Write a template for constructive observation feedback.","Rédige un modèle de retour d'observation constructif.","اكتب نموذجاً لتغذية راجعة بنّاءة بعد المشاهدة الصفية.")]},
admin:{
R:[o("Act as a professional school secretary.","Agis comme un secrétaire d'école professionnel.","تصرّف كسكرتير مدرسة محترف."),o("You are a school communication officer.","Tu es chargé de communication de l'école.","أنت مسؤول التواصل في المدرسة.")],
C:[o("Parents need to know about a schedule change next Monday.","Les parents doivent connaître un changement d'horaire lundi prochain.","يجب إبلاغ الأهل بتغيير في الجدول يوم الإثنين المقبل."),o("We must announce a staff training day to all employees.","Nous devons annoncer une journée de formation à tout le personnel.","علينا الإعلان عن يوم تدريبي لجميع الموظفين.")],
A:[o("Write a short announcement for parents.","Rédige une courte annonce pour les parents.","اكتب إعلاناً قصيراً للأهل."),o("Draft a clear email to staff with the key details.","Rédige un e-mail clair au personnel avec les informations clés.","صغ بريداً واضحاً للموظفين مع التفاصيل الأساسية.")]},
F:[o("Present it as a table.","Présente-le sous forme de tableau.","اعرضه في جدول."),o("Use 5 bullet points.","Utilise 5 puces.","استخدم ٥ نقاط."),o("Keep it under 120 words.","Moins de 120 mots.","أقل من ١٢٠ كلمة.")],
T:[o("Use a warm, professional tone.","Utilise un ton chaleureux et professionnel.","استخدم أسلوباً ودّياً ومهنياً."),o("Use simple, clear language.","Utilise un langage simple et clair.","استخدم لغة بسيطة وواضحة."),o("Use a formal tone.","Utilise un ton formel.","استخدم أسلوباً رسمياً.")]
};

/* ---------- makeover ---------- */
const MK=[
{w:o("Make a worksheet about verbs.","Fais une fiche sur les verbes.","اصنع ورقة عمل عن الأفعال."),m:o("Act as an experienced English teacher. My EB4 class is learning past simple verbs. Create a worksheet with 10 exercises: 5 fill-in-the-blank and 5 sentence-writing, plus an answer key. Use simple, encouraging language.","Agis comme un professeur de français expérimenté. Ma classe d'EB4 apprend le passé composé. Crée une fiche de 10 exercices : 5 textes à trous et 5 phrases à écrire, avec le corrigé. Utilise un langage simple et encourageant.","تصرّف كمعلّم لغة عربية ذي خبرة. طلاب صفي EB4 يتعلّمون الفعل الماضي. أنشئ ورقة عمل من ١٠ تمارين: ٥ لملء الفراغ و٥ لكتابة جمل، مع مفتاح الإجابات. استخدم لغة بسيطة ومشجّعة.")},
{w:o("Write an email to parents.","Écris un e-mail aux parents.","اكتب بريداً للأهل."),m:o("Act as a school administrator. Parents of EB6 students need to know the science fair is on 12 March at 10:00 in the main hall. Write an email that lists what students should bring. Keep it under 120 words, in a warm, professional tone.","Agis comme un administrateur scolaire. Les parents d'EB6 doivent savoir que la foire scientifique a lieu le 12 mars à 10 h dans la grande salle. Rédige un e-mail qui liste ce que les élèves doivent apporter. Moins de 120 mots, ton chaleureux et professionnel.","تصرّف كإداري في المدرسة. يجب أن يعرف أهالي طلاب EB6 أن معرض العلوم في ١٢ آذار الساعة ١٠:٠٠ في القاعة الرئيسية. اكتب بريداً يذكر ما يجب أن يحضره الطلاب. أقل من ١٢٠ كلمة وبأسلوب ودّي ومهني.")},
{w:o("Summarize this report.","Résume ce rapport.","لخّص هذا التقرير."),m:o("Act as an academic coordinator. The report below is for division heads preparing next term. Summarize it in 5 bullet points, then list 3 actions with owners. Use a clear, formal tone.","Agis comme coordinateur pédagogique. Le rapport ci-dessous est destiné aux responsables de section qui préparent le prochain trimestre. Résume-le en 5 puces, puis liste 3 actions avec leurs responsables. Ton clair et formel.","تصرّف كمنسّق أكاديمي. التقرير أدناه موجّه لرؤساء الأقسام الذين يحضّرون للفصل المقبل. لخّصه في ٥ نقاط، ثم اذكر ٣ إجراءات مع المسؤول عن كل منها. بأسلوب واضح ورسمي.")}
];
const RX={
R:/act as|you are|as an? |imagine you|agis|agissez|tu es|vous êtes|en tant que|tu joues|تصرّف|تصرف|أنت |بصفتك|كأنك/i,
C:/grade|class|student|staff|parent|teacher|level|unit|meeting|school|eb\d|division|classe|élève|eleve|niveau|personnel|enseignant|réunion|reunion|section|صف|طلاب|تلاميذ|طالب|مستوى|أهل|أهالي|معلم|معلّم|اجتماع|موظف|قسم/i,
A:/create|write|make|draft|design|summari[sz]e|suggest|generate|rewrite|translate|plan|explain|list|crée|creer|créer|rédige|écris|ecris|propose|résume|resume|génère|genere|traduis|conçois|prépare|أنشئ|اكتب|صمم|صمّم|اقترح|لخص|لخّص|ترجم|حضّر|حضر|أعد|صغ/i,
F:/table|bullet|list|\d+\s*(words?|questions?|points?|lines?|items?|exercises?|mots?|puces?|exercices?)|paragraph|steps|template|under \d+|max|answer key|tableau|liste|puce|paragraphe|étape|modèle|corrigé|جدول|نقاط|نقطة|قائمة|كلمة|أسئلة|فقرة|خطوات|نموذج|مفتاح|[٠-٩]+/i,
T:/tone|friendly|formal|simple|clear|warm|polite|professional|encouraging|kind|ton |amical|formel|clair|chaleureux|poli|professionnel|bienveillant|encourageant|أسلوب|ودّي|ودي|رسمي|بسيط|بسيطة|واضح|واضحة|لطيف|مهني|مشجّع|مشجع/i
};
function craftCheck(txt){return ["C","R","A","F","T"].map(k=>RX[k].test(txt||""))}

/* ---------- library ---------- */
const TASK={lesson:o("Lesson plan","Plan de cours","تحضير درس"),rubric:o("Rubric","Grille d'évaluation","سُلّم تقييم"),diff:o("Differentiation","Différenciation","التعليم المتمايز"),quiz:o("Quiz","Quiz","اختبار قصير"),feed:o("Student feedback","Retour aux élèves","تغذية راجعة للطلاب"),agenda:o("Meeting agenda","Ordre du jour","جدول أعمال"),obs:o("Observation feedback","Retour d'observation","تغذية راجعة للمشاهدة"),data:o("Data summary","Synthèse de données","تلخيص بيانات"),ann:o("Announcement","Annonce","إعلان"),letter:o("Formal letter","Lettre officielle","رسالة رسمية"),trans:o("Translation","Traduction","ترجمة"),proof:o("Proofreading","Relecture","تدقيق لغوي")};
const LIB=[
{r:"teacher",k:"lesson",p:o("Act as an experienced [subject] teacher. My [grade] class has [number] students with mixed levels. Create a 45-minute lesson plan on [topic] with a warm-up, guided practice, a group activity and a 3-question exit ticket. Present it as a table with timings. Use clear, student-friendly language.","Agis comme un professeur de [matière] expérimenté. Ma classe de [niveau] compte [nombre] élèves de niveaux variés. Crée un plan de cours de 45 minutes sur [thème] avec un échauffement, une pratique guidée, une activité de groupe et un ticket de sortie de 3 questions. Présente-le sous forme de tableau avec les durées. Utilise un langage clair et adapté aux élèves.","تصرّف كمعلّم [المادة] ذي خبرة. في صفّي [الصف] [العدد] طالباً بمستويات مختلفة. أنشئ خطة درس مدتها ٤٥ دقيقة عن [الموضوع] تتضمن نشاطاً تمهيدياً وتدريباً موجّهاً ونشاطاً جماعياً وبطاقة خروج من ٣ أسئلة. اعرضها في جدول مع التوقيت. استخدم لغة واضحة ومناسبة للطلاب.")},
{r:"teacher",k:"rubric",p:o("Act as an assessment expert. Create a 4-level rubric (Excellent, Good, Developing, Beginning) for a [grade] [task]. Criteria: [criteria]. Present it as a table with one short descriptor per cell. Use language students can understand.","Agis comme un expert en évaluation. Crée une grille à 4 niveaux (Excellent, Bien, En progrès, Débutant) pour [tâche] de [niveau]. Critères : [critères]. Présente-la en tableau avec un court descripteur par case. Langage compréhensible par les élèves.","تصرّف كخبير تقييم. أنشئ سُلّم تقييم من ٤ مستويات (ممتاز، جيد، في تقدّم، مبتدئ) لـ[المهمة] لصف [الصف]. المعايير: [المعايير]. اعرضه في جدول مع وصف قصير في كل خانة، بلغة يفهمها الطلاب.")},
{r:"teacher",k:"diff",p:o("You are a learning-support specialist. Rewrite the text below at three reading levels: beginner, intermediate and advanced. Keep the key facts the same. Add 2 comprehension questions for each level. Text: [paste text without names]","Tu es spécialiste du soutien à l'apprentissage. Réécris le texte ci-dessous à trois niveaux : débutant, intermédiaire et avancé. Garde les mêmes informations clés. Ajoute 2 questions de compréhension par niveau. Texte : [coller le texte sans noms]","أنت أخصائي دعم تعلّم. أعد كتابة النص أدناه بثلاثة مستويات قراءة: مبتدئ ومتوسط ومتقدّم، مع الحفاظ على المعلومات الأساسية. أضف سؤالَي فهم لكل مستوى. النص: [الصق النص دون أسماء]")},
{r:"teacher",k:"quiz",p:o("Act as a [subject] teacher. Create a 10-question quiz on [topic] for [grade]: 6 multiple-choice, 2 true/false and 2 short-answer. Add an answer key at the end. Keep the language simple.","Agis comme un professeur de [matière]. Crée un quiz de 10 questions sur [thème] pour [niveau] : 6 QCM, 2 vrai/faux et 2 réponses courtes. Ajoute le corrigé à la fin. Garde un langage simple.","تصرّف كمعلّم [المادة]. أنشئ اختباراً من ١٠ أسئلة عن [الموضوع] لصف [الصف]: ٦ اختيار من متعدد، ٢ صح/خطأ، ٢ إجابة قصيرة. أضف مفتاح الإجابات في النهاية. استخدم لغة بسيطة.")},
{r:"teacher",k:"feed",p:o("Act as a supportive [subject] teacher. Here is an anonymous student paragraph: [paste]. Give feedback in 3 parts: 2 strengths, 2 things to improve, 1 next step. Keep it under 100 words and encouraging.","Agis comme un professeur de [matière] bienveillant. Voici un paragraphe anonyme d'élève : [coller]. Donne un retour en 3 parties : 2 points forts, 2 points à améliorer, 1 prochaine étape. Moins de 100 mots, ton encourageant.","تصرّف كمعلّم [المادة] داعم. هذه فقرة لطالب دون اسم: [الصق]. قدّم تغذية راجعة من ٣ أجزاء: نقطتا قوة، نقطتان للتحسين، وخطوة تالية واحدة. أقل من ١٠٠ كلمة وبأسلوب مشجّع.")},
{r:"acad",k:"agenda",p:o("Act as an academic coordinator. Create an agenda for a 60-minute meeting with [number] teachers about [topic]. Include 5 points, the time for each and who leads it. Present it as a table. Use a professional tone.","Agis comme coordinateur pédagogique. Crée l'ordre du jour d'une réunion de 60 minutes avec [nombre] enseignants sur [thème]. Inclus 5 points, la durée et le responsable de chacun. Présente-le en tableau. Ton professionnel.","تصرّف كمنسّق أكاديمي. أنشئ جدول أعمال لاجتماع مدته ٦٠ دقيقة مع [العدد] معلّمين حول [الموضوع]. أدرج ٥ نقاط مع الوقت والمسؤول عن كل نقطة. اعرضه في جدول وبأسلوب مهني.")},
{r:"acad",k:"obs",p:o("You are a head of division. Based on these anonymous observation notes: [paste], write constructive feedback for the teacher: 3 strengths, 2 areas to develop and 2 practical suggestions. Respectful, encouraging tone. Max 150 words.","Tu es responsable de section. À partir de ces notes d'observation anonymes : [coller], rédige un retour constructif : 3 points forts, 2 axes de progrès et 2 suggestions pratiques. Ton respectueux et encourageant. 150 mots max.","أنت رئيس قسم. استناداً إلى ملاحظات المشاهدة هذه دون أسماء: [الصق]، اكتب تغذية راجعة بنّاءة للمعلّم: ٣ نقاط قوة، نقطتان للتطوير، واقتراحان عمليان. بأسلوب محترم ومشجّع، ١٥٠ كلمة كحد أقصى.")},
{r:"acad",k:"data",p:o("Act as a school data analyst. Here are anonymized class averages: [paste table with no names]. Summarize the 3 main trends in bullet points, then suggest 2 actions for teachers. Use simple, clear language.","Agis comme analyste de données scolaires. Voici des moyennes de classes anonymisées : [coller le tableau sans noms]. Résume les 3 grandes tendances en puces, puis propose 2 actions pour les enseignants. Langage simple et clair.","تصرّف كمحلّل بيانات مدرسية. هذه معدّلات صفوف دون أسماء: [الصق الجدول]. لخّص أبرز ٣ اتجاهات في نقاط، ثم اقترح إجراءين للمعلّمين، بلغة بسيطة وواضحة.")},
{r:"admin",k:"ann",p:o("Act as a school communication officer. Write a short announcement for parents: [event], on [date] at [time], at [place]. Include what they need to do. Keep it under 100 words, warm and clear.","Agis comme chargé de communication de l'école. Rédige une courte annonce pour les parents : [événement], le [date] à [heure], au [lieu]. Indique ce qu'ils doivent faire. Moins de 100 mots, ton chaleureux et clair.","تصرّف كمسؤول تواصل في المدرسة. اكتب إعلاناً قصيراً للأهل: [الحدث] في [التاريخ] الساعة [الوقت] في [المكان]. اذكر ما عليهم فعله. أقل من ١٠٠ كلمة وبأسلوب ودّي وواضح.")},
{r:"admin",k:"letter",p:o("Act as a professional school secretary. Write a formal letter to [recipient] about [subject]. Include a greeting, 2 short paragraphs and a polite closing. Keep it under 180 words.","Agis comme secrétaire d'école professionnel. Rédige une lettre formelle à [destinataire] au sujet de [objet]. Inclus une formule d'appel, 2 courts paragraphes et une formule de politesse. Moins de 180 mots.","تصرّف كسكرتير مدرسة محترف. اكتب رسالة رسمية إلى [الجهة] بخصوص [الموضوع]، تتضمن تحية وفقرتين قصيرتين وخاتمة مهذّبة. أقل من ١٨٠ كلمة.")},
{r:"admin",k:"trans",p:o("Act as a professional translator. Translate this school announcement into Arabic and French. Keep the formal tone and the same layout. Text: [paste]","Agis comme traducteur professionnel. Traduis cette annonce scolaire en arabe et en anglais. Garde le ton formel et la même mise en page. Texte : [coller]","تصرّف كمترجم محترف. ترجم هذا الإعلان المدرسي إلى الإنجليزية والفرنسية مع الحفاظ على الأسلوب الرسمي والتنسيق نفسه. النص: [الصق]")},
{r:"all",k:"proof",p:o("Act as an editor. Correct the grammar and spelling of the text below, keep my meaning, and list the 3 main changes you made. Text: [paste]","Agis comme correcteur. Corrige la grammaire et l'orthographe du texte ci-dessous, garde mon sens, et liste les 3 principales modifications. Texte : [coller]","تصرّف كمدقق لغوي. صحّح القواعد والإملاء في النص أدناه مع الحفاظ على المعنى، واذكر أهم ٣ تعديلات أجريتها. النص: [الصق]")}
];

/* ---------- test (first option is the correct one; options are shuffled) ---------- */
const QZ=[
{r:"all",q:o("Which is safe to paste into an AI tool?","Que peut-on coller sans risque dans un outil d'IA ?","ما الذي يمكن لصقه بأمان في أداة ذكاء اصطناعي؟"),o:[o("An anonymized sample paragraph","Un paragraphe anonymisé","فقرة نموذجية دون أسماء"),o("A list of student names and grades","Une liste de noms et de notes d'élèves","قائمة بأسماء الطلاب وعلاماتهم"),o("A parent's phone number","Le numéro de téléphone d'un parent","رقم هاتف أحد الأهل")],w:o("Remove all personal data first.","Retirez d'abord toute donnée personnelle.","احذف كل البيانات الشخصية أولاً.")},
{r:"all",q:o("AI gives you a statistic. What should you do?","L'IA vous donne une statistique. Que faire ?","أعطاك الذكاء الاصطناعي إحصائية. ماذا تفعل؟"),o:[o("Check it in a reliable source","La vérifier dans une source fiable","أتحقّق منها في مصدر موثوق"),o("Use it right away","L'utiliser tout de suite","أستخدمها فوراً"),o("Ask the AI if it is sure","Demander à l'IA si elle est sûre","أسأل الذكاء الاصطناعي إن كان متأكداً")],w:o("AI can invent numbers and sources.","L'IA peut inventer chiffres et sources.","قد يخترع أرقاماً ومصادر.")},
{r:"all",q:o("What is an AI “hallucination”?","Qu'est-ce qu'une « hallucination » de l'IA ?","ما المقصود بـ«هلوسة» الذكاء الاصطناعي؟"),o:[o("Confident but false information","Une information fausse donnée avec assurance","معلومة خاطئة تُقدَّم بثقة"),o("When AI refuses to answer","Quand l'IA refuse de répondre","رفضه الإجابة"),o("When AI is slow","Quand l'IA est lente","بطؤه في الرد")],w:o("That is why we always verify.","C'est pourquoi on vérifie toujours.","لهذا نتحقّق دائماً.")},
{r:"all",q:o("“Write a quiz about fractions.” What is missing?","« Écris un quiz sur les fractions. » Que manque-t-il ?","«اكتب اختباراً عن الكسور». ما الناقص؟"),o:[o("Context, format and tone","Contexte, format et ton","السياق والشكل والأسلوب"),o("Nothing, it is perfect","Rien, il est parfait","لا شيء، إنه ممتاز"),o("Only the word “please”","Seulement « s'il te plaît »","كلمة «من فضلك» فقط")],w:o("Add the grade, number and type of questions, and style.","Ajoutez le niveau, le nombre et le type de questions, et le style.","أضف الصف وعدد الأسئلة ونوعها والأسلوب.")},
{r:"all",q:o("In C.R.A.F.T., what does F stand for?","Dans C.R.A.F.T., que signifie F ?","في C.R.A.F.T.، إلامَ يرمز الحرف F؟"),o:[o("Format","Format","الشكل (Format)"),o("Facts","Faits","الحقائق"),o("Feedback","Feedback","التغذية الراجعة")],w:o("Format = table, list, length, number of items.","Format = tableau, liste, longueur, nombre d'éléments.","الشكل = جدول، قائمة، طول، عدد العناصر.")},
{r:"all",q:o("Which prompt is the strongest?","Quel prompt est le plus efficace ?","أي أمر هو الأقوى؟"),o:[o("Act as an EB4 teacher. Create 5 reading questions on the text below, with answers, in simple language.","Agis comme enseignant d'EB4. Crée 5 questions de lecture sur le texte ci-dessous, avec réponses, en langage simple.","تصرّف كمعلّم لصف EB4. أنشئ ٥ أسئلة قراءة عن النص أدناه مع الإجابات وبلغة بسيطة."),o("Questions about the text.","Des questions sur le texte.","أسئلة عن النص."),o("Help me with reading.","Aide-moi pour la lecture.","ساعدني في القراءة.")],w:o("It has role, action, format and tone.","Il a rôle, action, format et ton.","فيه الدور والمهمة والشكل والأسلوب.")},
{r:"all",q:o("AI-made exam questions can be used without review.","Les questions d'examen créées par l'IA peuvent être utilisées sans relecture.","يمكن استخدام أسئلة الامتحان التي ينتجها الذكاء الاصطناعي دون مراجعة."),o:[o("False","Faux","خطأ"),o("True","Vrai","صح")],w:o("Always review for accuracy and fairness.","Relisez toujours : exactitude et équité.","راجعها دائماً للتأكد من الدقة والعدالة.")},
{r:"all",q:o("The AI answer is not good. Best next step?","La réponse de l'IA n'est pas bonne. Que faire ?","إجابة الذكاء الاصطناعي ليست جيدة. ما الخطوة الأفضل؟"),o:[o("Refine the prompt with more details","Affiner le prompt avec plus de détails","أحسّن الأمر بتفاصيل أكثر"),o("Give up on AI","Abandonner l'IA","أتخلّى عن الذكاء الاصطناعي"),o("Use it anyway","L'utiliser quand même","أستخدمها على أي حال")],w:o("Prompting is a conversation: refine and retry.","Le prompt est un dialogue : affinez et réessayez.","كتابة الأوامر حوار: حسّن وأعد المحاولة.")},
{r:"all",q:o("Who is responsible for AI content you use at school?","Qui est responsable du contenu IA utilisé à l'école ?","من المسؤول عن محتوى الذكاء الاصطناعي الذي تستخدمه في المدرسة؟"),o:[o("You, the staff member","Vous, le membre du personnel","أنت، الموظف أو المعلّم"),o("The AI tool","L'outil d'IA","أداة الذكاء الاصطناعي"),o("The AI company","L'entreprise de l'IA","الشركة المطوّرة")],w:o("AI assists; you decide and sign off.","L'IA assiste ; vous décidez et validez.","الذكاء الاصطناعي يساعد، وأنت تقرّر وتعتمد.")},
{r:"all",q:o("Being transparent about AI means…","Être transparent sur l'IA, c'est…","الشفافية في استخدام الذكاء الاصطناعي تعني…"),o:[o("Saying when AI helped create something","Dire quand l'IA a aidé à créer quelque chose","أن تذكر متى ساعد في إعداد شيء ما"),o("Hiding that you used AI","Cacher que vous avez utilisé l'IA","أن تُخفي استخدامك له"),o("Using AI only at home","N'utiliser l'IA qu'à la maison","أن تستخدمه في المنزل فقط")],w:o("Openness builds trust with students and colleagues.","La transparence crée la confiance avec élèves et collègues.","الانفتاح يبني الثقة مع الطلاب والزملاء.")},
{r:"teacher",q:o("Best AI use for differentiation?","Meilleur usage de l'IA pour différencier ?","ما أفضل استخدام للذكاء الاصطناعي في التعليم المتمايز؟"),o:[o("Rewrite a text at 3 reading levels","Réécrire un texte à 3 niveaux de lecture","إعادة كتابة نص بثلاثة مستويات قراءة"),o("Let AI group students by name","Laisser l'IA grouper les élèves par nom","ترك الذكاء الاصطناعي يوزّع الطلاب بأسمائهم"),o("Give everyone the same text","Donner le même texte à tous","إعطاء الجميع النص نفسه")],w:o("Same content, different levels, no names needed.","Même contenu, niveaux différents, sans noms.","المحتوى نفسه بمستويات مختلفة، ودون أسماء.")},
{r:"teacher",q:o("Before using an AI lesson plan, you should…","Avant d'utiliser un plan de cours IA, il faut…","قبل استخدام خطة درس من الذكاء الاصطناعي يجب…"),o:[o("Check it and adapt it to your class","Le vérifier et l'adapter à votre classe","التحقق منها وتكييفها مع صفّك"),o("Use it exactly as it is","L'utiliser tel quel","استخدامها كما هي"),o("Send it straight to students","L'envoyer directement aux élèves","إرسالها مباشرة إلى الطلاب")],w:o("You know your class best.","Vous connaissez votre classe mieux que personne.","أنت أعلم بصفّك.")},
{r:"teacher",q:o("Which detail helps AI most when planning a lesson?","Quel détail aide le plus l'IA pour préparer un cours ?","أي تفصيل يساعد الذكاء الاصطناعي أكثر عند تحضير درس؟"),o:[o("Your students' grade and level","Le niveau et la classe de vos élèves","صف طلابك ومستواهم"),o("Your favourite colour","Votre couleur préférée","لونك المفضّل"),o("A student's full name","Le nom complet d'un élève","الاسم الكامل لأحد الطلاب")],w:o("Context makes answers fit your class.","Le contexte adapte la réponse à votre classe.","السياق يجعل الإجابة مناسبة لصفّك.")},
{r:"acad",q:o("You want AI to summarize assessment results. First you…","Vous voulez résumer des résultats avec l'IA. D'abord…","تريد تلخيص نتائج التقييم بالذكاء الاصطناعي. أولاً…"),o:[o("Remove all names and IDs","Retirez tous les noms et identifiants","تحذف كل الأسماء والأرقام التعريفية"),o("Paste the full gradebook","Collez tout le carnet de notes","تلصق سجل العلامات كاملاً"),o("Add parents' contacts","Ajoutez les contacts des parents","تضيف أرقام الأهل")],w:o("Anonymize first, always.","Anonymisez d'abord, toujours.","أخفِ الهوية أولاً، دائماً.")},
{r:"acad",q:o("A strong prompt for a meeting agenda includes…","Un bon prompt pour un ordre du jour inclut…","الأمر القوي لجدول أعمال اجتماع يتضمن…"),o:[o("Duration, number of points and audience","La durée, le nombre de points et le public","المدة وعدد النقاط والجمهور"),o("Only the word “agenda”","Seulement le mot « ordre du jour »","كلمة «جدول أعمال» فقط"),o("Teachers' personal details","Les données personnelles des enseignants","البيانات الشخصية للمعلّمين")],w:o("Details give a ready-to-use agenda.","Les détails donnent un ordre du jour prêt à l'emploi.","التفاصيل تعطي جدول أعمال جاهزاً للاستخدام.")},
{r:"acad",q:o("AI-written observation feedback should be…","Un retour d'observation rédigé par l'IA doit être…","التغذية الراجعة للمشاهدة التي يكتبها الذكاء الاصطناعي يجب أن تكون…"),o:[o("A draft you review and personalize","Un brouillon que vous relisez et personnalisez","مسودة تراجعها وتخصّصها"),o("Sent without reading","Envoyé sans lecture","تُرسل دون قراءة"),o("Final and unchangeable","Définitif et non modifiable","نهائية وغير قابلة للتعديل")],w:o("Professional judgment stays with you.","Le jugement professionnel vous revient.","الحكم المهني يبقى لك.")},
{r:"admin",q:o("A parent announcement prompt should include…","Un prompt d'annonce aux parents doit inclure…","أمر كتابة إعلان للأهل يجب أن يتضمن…"),o:[o("Date, time, place, audience and tone","Date, heure, lieu, public et ton","التاريخ والوقت والمكان والجمهور والأسلوب"),o("Only the word “announcement”","Seulement le mot « annonce »","كلمة «إعلان» فقط"),o("Parents' phone numbers","Les numéros des parents","أرقام هواتف الأهل")],w:o("Clear details, no personal data.","Des détails clairs, sans données personnelles.","تفاصيل واضحة دون بيانات شخصية.")},
{r:"admin",q:o("You translated an official letter with AI. Next step?","Vous avez traduit une lettre officielle avec l'IA. Ensuite ?","ترجمت رسالة رسمية بالذكاء الاصطناعي. ما الخطوة التالية؟"),o:[o("Have a fluent colleague review it","La faire relire par un collègue qui maîtrise la langue","أطلب من زميل متمكّن مراجعتها"),o("Send it right away","L'envoyer tout de suite","أرسلها فوراً"),o("Delete the original","Supprimer l'original","أحذف الأصل")],w:o("Official texts need a human check.","Les textes officiels exigent une relecture humaine.","النصوص الرسمية تحتاج إلى مراجعة بشرية.")},
{r:"admin",q:o("Which is safe to use with AI?","Qu'est-ce qui est sûr à utiliser avec l'IA ?","أيّ مما يلي آمن للاستخدام مع الذكاء الاصطناعي؟"),o:[o("A template letter with no names","Un modèle de lettre sans noms","نموذج رسالة دون أسماء"),o("Staff ID numbers","Les numéros d'identité du personnel","أرقام هويات الموظفين"),o("The salary list","La liste des salaires","قائمة الرواتب")],w:o("No personal or financial data.","Aucune donnée personnelle ou financière.","لا بيانات شخصية أو مالية.")}
];

const PLEDGE=[
o("I use AI as an assistant: my professional judgment comes first.","J'utilise l'IA comme assistant : mon jugement professionnel passe en premier.","أستخدم الذكاء الاصطناعي كمساعد، وحكمي المهني يأتي أولاً."),
o("I never enter personal data about students, parents or staff.","Je ne saisis jamais de données personnelles d'élèves, de parents ou du personnel.","لا أُدخل أبداً بيانات شخصية عن الطلاب أو الأهل أو الموظفين."),
o("I check AI content for accuracy and bias before using it.","Je vérifie l'exactitude et les biais du contenu IA avant de l'utiliser.","أتحقّق من دقة المحتوى وخلوّه من التحيّز قبل استخدامه."),
o("I am transparent about when AI helped me.","Je suis transparent(e) quand l'IA m'a aidé(e).","أكون شفافاً عندما يساعدني الذكاء الاصطناعي."),
o("I model and encourage responsible AI use at RHHS.","Je montre l'exemple d'un usage responsable de l'IA à RHHS.","أكون قدوة في الاستخدام المسؤول للذكاء الاصطناعي في الثانوية.")
];
const GLOSS=[
[o("Artificial Intelligence (AI)","Intelligence artificielle (IA)","الذكاء الاصطناعي"),o("Computer systems that can write, summarize and answer questions.","Systèmes informatiques capables d'écrire, de résumer et de répondre à des questions.","أنظمة حاسوبية تستطيع الكتابة والتلخيص والإجابة عن الأسئلة.")],
[o("Generative AI","IA générative","الذكاء الاصطناعي التوليدي"),o("AI that creates new text, images or audio.","IA qui crée du texte, des images ou du son.","ذكاء اصطناعي يُنشئ نصوصاً أو صوراً أو أصواتاً جديدة.")],
[o("Chatbot","Agent conversationnel","روبوت المحادثة"),o("A tool you talk to in writing, like Copilot, ChatGPT, Gemini or Claude.","Un outil avec lequel on échange par écrit : Copilot, ChatGPT, Gemini, Claude.","أداة تتحاور معها كتابياً مثل Copilot وChatGPT وGemini وClaude.")],
[o("Prompt","Prompt","الأمر (Prompt)"),o("The instruction you give to an AI tool.","L'instruction que vous donnez à l'IA.","التعليمات التي تعطيها لأداة الذكاء الاصطناعي.")],
[o("Prompt engineering","Ingénierie de prompt","هندسة الأوامر"),o("The skill of writing clear prompts that get great results.","L'art d'écrire des prompts clairs et efficaces.","مهارة كتابة أوامر واضحة تعطي نتائج ممتازة.")],
[o("Hallucination","Hallucination","الهلوسة"),o("When AI gives false information with confidence.","Quand l'IA donne une information fausse avec assurance.","عندما يقدّم الذكاء الاصطناعي معلومات خاطئة بثقة.")],
[o("Bias","Biais","التحيّز"),o("Unfair or one-sided answers that come from the data AI learned from.","Réponses injustes ou partiales issues des données d'apprentissage.","إجابات غير منصفة أو أحادية مصدرها البيانات التي تعلّم منها.")],
[o("Anonymize","Anonymiser","إخفاء الهوية"),o("Remove names and personal details before using a text with AI.","Retirer noms et données personnelles avant d'utiliser un texte avec l'IA.","حذف الأسماء والبيانات الشخصية قبل استخدام النص مع الذكاء الاصطناعي.")]
];

const COACH=[
o("No pressure here. Tap, guess, learn: that's the whole idea.","Pas de pression. Touchez, devinez, apprenez : c'est tout le principe.","لا ضغط هنا. اضغط، خمّن، تعلّم: هذه هي الفكرة كلها."),
o("Think of AI as a new colleague: helpful, but you still check the work.","Voyez l'IA comme un nouveau collègue : utile, mais vous vérifiez son travail.","اعتبر الذكاء الاصطناعي زميلاً جديداً: مفيد، لكنك تراجع عمله."),
o("Five letters, one habit. Once you know C.R.A.F.T., you'll use it every day.","Cinq lettres, une habitude. Une fois C.R.A.F.T. acquis, vous l'utiliserez chaque jour.","خمسة أحرف وعادة واحدة. حين تتقن C.R.A.F.T. ستستخدمها كل يوم."),
o("Write a prompt for something real you have to do this week.","Écrivez un prompt pour une vraie tâche de cette semaine.","اكتب أمراً لمهمة حقيقية لديك هذا الأسبوع."),
o("Help yourself! Copy, change the [brackets], and go.","Servez-vous ! Copiez, changez les [crochets], et c'est parti.","تفضّل! انسخ، غيّر ما بين [الأقواس]، وانطلق."),
o("You've practised everything already. Take a breath, you've got this.","Vous avez déjà tout pratiqué. Respirez, vous allez y arriver.","تدرّبت على كل شيء. خذ نفساً، أنت قادر على ذلك."),
o("Thank you for learning with us. Smart, safe and human: the RHHS way.","Merci d'avoir appris avec nous. Intelligent, sûr et humain : l'esprit RHHS.","شكراً لتعلّمك معنا. ذكي وآمن وإنساني: هذا أسلوب ثانويتنا.")
];
const AV='<svg class="av" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="23" fill="#c9a557"/><path d="M9 42c2-9 8-13 14-13s12 4 14 13" fill="#2c522b"/><circle cx="23" cy="19" r="8" fill="#e2a878"/><path d="M15 18c0-6 4-9 8-9s8 3 8 9c-2-3-5-4-8-4s-6 1-8 4z" fill="#3b2a20"/></svg>';
const AI_ROWS=[["0–5′",o("Warm-up","Échauffement","نشاط تمهيدي")],["5–20′",o("Guided practice","Pratique guidée","تدريب موجّه")],["20–40′",o("Group activity","Activité de groupe","نشاط جماعي")],["40–45′",o("Exit ticket","Ticket de sortie","بطاقة خروج")]];
function scene(){
 const segs=LB.map((x,i)=>`<span class="seg s${x.a}" style="animation-delay:${.4+i*.55}s"><sup>${x.a}</sup>${L(x.s)}</span>`).join(" ");
 return `<div class="laptop" role="img" aria-label="${esc(t("sceneAlt"))}"><div class="lid" aria-hidden="true"><span class="postit">C.R.A.F.T. ✓</span><div class="scr">
 <div class="bar"><i></i><i></i><i></i><span>${t("aiName")}</span></div>
 <div class="chat"><div class="msg me">${segs}</div>
 <div class="typing"><i></i><i></i><i></i></div>
 <div class="msg ai"><b>${t("aiReply")}</b><div class="tbl">${AI_ROWS.map(r=>`<span dir="ltr">${r[0]}</span><span>${L(r[1])}</span>`).join("")}</div></div></div>
 </div></div><div class="base" aria-hidden="true"></div></div>`}

/* ---------- icons ---------- */
const IC={
spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
blocks:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/>',
flask:'<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h5"/>',
test:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14 9h3M14 15h3"/>',
medal:'<circle cx="12" cy="14" r="6"/><path d="M8.5 3 12 8l3.5-5"/><path d="m12 11.3.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
back:'<path d="M15 18 9 12l6-6"/>',fwd:'<path d="m9 18 6-6-6-6"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
check:'<path d="m5 12 5 5L20 7"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- state ---------- */
let S={};
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
if(S.sendSt==="sending")S.sendSt=null;
S.lang=S.lang||"en";S.ans=S.ans||{};S.saved=S.saved||[];S.fav=S.fav||[];S.badges=S.badges||{};S.b=S.b||{};S.mk=S.mk||{};S.pledge=S.pledge||[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const t=k=>T[k]?(T[k][S.lang]??T[k].en):k;
const L=x=>x==null?"":typeof x==="string"?x:(x[S.lang]??x.en);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>S.lang==="ar"?Number(n).toLocaleString("ar-EG"):String(n);
const roleName=k=>L((ROLES.find(r=>r.k===k)||{}).n);
const emailOk=v=>/^[^\s@]+@rhhs\.edu\.lb$/i.test((v||"").trim());
const ONE=["mf","hh","sr","pv","hl","mt","lb","ws","mk"];
const app=document.getElementById("app");
let libQ="",libEdit=-1,resetAsk=false,certURL="",prevSign=CERT_SIGN;

/* ---------- progress logic ---------- */
function choiceDone(id,n){const a=S.ans[id];return !!a&&Object.keys(a).length>=n}
function tokSolved(id,data){const st=S.ans[id];if(!st||!st.sel)return false;return data.en.every((s,i)=>!Array.isArray(s)||(!!s[1]===st.sel.includes(i)))}
function matchSolved(id,items){const st=S.ans[id];return !!st&&items.every((it,i)=>st.v&&st.v[i]===it.a)}
const ACTDONE={
mf:()=>choiceDone("mf",MF.length),hh:()=>choiceDone("hh",HH.length),sr:()=>choiceDone("sr",SR.length),
pv:()=>!!(S.ans.pv&&S.ans.pv.chk),hl:()=>!!(S.ans.hl&&S.ans.hl.chk),
mt:()=>!!(S.ans.mt&&S.ans.mt.chk),lb:()=>!!(S.ans.lb&&S.ans.lb.chk),ws:()=>choiceDone("ws",WS.length),
bd:()=>S.saved.length>0,mk:()=>MK.every((m,i)=>!!S.mk[i]),
lib:()=>!!S.libUsed,test:()=>!!S.test,cert:()=>!!(S.certAt||S.subAt)
};
const stDone=s=>s.acts.every(a=>ACTDONE[a]());
/* ---------- station scores (first attempt only) ---------- */
function choiceScore(id,items){const st=S.ans[id]||{};return items.filter((it,i)=>st[i]===it.a).length}
function tokScore(id,data){const st=S.ans[id];if(!st||!st.chk)return 0;let c=0,w=0;data.en.forEach((x,i)=>{if(Array.isArray(x)&&st.sel.includes(i)){x[1]?c++:w++}});return Math.max(0,c-w)}
function matchScore(id,items){const st=S.ans[id];if(!st||!st.chk)return 0;return items.filter((it,i)=>st.v[i]===it.a).length}
const pct=(a,b)=>Math.round(a/b*100);
function stationScores(){return{
 s1:pct(choiceScore("mf",MF)+choiceScore("hh",HH),12),
 s2:pct(choiceScore("sr",SR)+tokScore("pv",PRIV)+tokScore("hl",HAL),15),
 s3:pct(matchScore("mt",MT)+matchScore("lb",LB)+choiceScore("ws",WS),MT.length+LB.length+WS.length),
 s4:pct((S.bdScore||0)+MK.reduce((a,m,i)=>a+((S.mk[i]&&S.mk[i].sc)||0),0),20),
 s5:S.libN||0}}
function checkBadges(){for(const s of ST){if(stDone(s)&&!S.badges[s.k]){S.badges[s.k]=Date.now();save();toast(`${t("stationDone")} ${L(s.b)}`)}}}

/* ---------- toast & confetti ---------- */
const tEl=document.getElementById("toast");let tT;
function toast(msg){tEl.innerHTML=ic("medal")+"<span></span>";tEl.querySelector("span").textContent=msg;tEl.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>tEl.classList.remove("show"),3200)}
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const cols=["#2c522b","#c9a557","#8a6d2b","#e9dcb8","#5d8f5a"];for(let i=0;i<90;i++){const d=document.createElement("i");d.className="cf-pc";d.style.left=Math.random()*100+"vw";d.style.background=cols[i%cols.length];d.style.animationDuration=(1.8+Math.random()*1.8)+"s";d.style.animationDelay=Math.random()*.5+"s";d.style.borderRadius=i%3?"2px":"50%";document.body.appendChild(d);setTimeout(()=>d.remove(),4200)}}

/* ---------- copy ---------- */
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast(t("copied"))}catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}ta.remove();toast(ok?t("copied"):t("copyFail"))}}

/* ---------- top bar ---------- */
function renderTop(){
 document.getElementById("top").innerHTML=`<a class="brand" href="#home"><img src="${LOGO}" alt="RHHS logo"><span><b>RHHS AI Smart Staff</b><small>${t("tag")}</small></span></a>
 <div class="lang" role="group" aria-label="Language">${[["en","EN"],["fr","FR"],["ar","عربي"]].map(([k,l])=>`<button data-do="lang" data-v="${k}" class="${S.lang===k?"on":""}" aria-pressed="${S.lang===k}">${l}</button>`).join("")}</div>
 ${S.profile?`<a class="iconbtn" href="#me" aria-label="${esc(t("mySpace"))}" title="${esc(t("mySpace"))}">${ic("user")}</a>`:""}`;
}

/* ---------- components ---------- */
function choiceBlock(id,items,labels,col){
 const st=S.ans[id]||{};let n=0,r=0;
 const h=items.map((it,i)=>{const p=st[i];const d=p!=null;if(d){n++;if(p===it.a)r++}
  const opts=labels||it.opts;
  return `<div class="q ${d?(p===it.a?"ok":"no"):""}">${it.s?`<p class="qs">${L(it.s)}</p>`:`<p class="qs">${L(WS_Q)}</p>`}
  <div class="opts ${col?"col":""}">${opts.map((op,j)=>`<button class="opt ${d&&j===it.a?"right":""} ${d&&j===p&&p!==it.a?"wrong":""}" data-do="ch" data-id="${id}" data-i="${i}" data-o="${j}" ${d?"disabled":""}>${L(op)}</button>`).join("")}</div>
  ${d?`<p class="why"><b>${p===it.a?t("correct"):t("notQuite")}</b> ${L(it.why)}</p>`:""}</div>`}).join("");
 return `<div class="qgrid">${h}</div><div class="row"><span class="tally grow">${num(n)}/${num(items.length)} · ${num(r)} ${t("right")}</span></div>`;
}
function tokBlock(id,data,okMsg,sent){
 const segs=L(data);const st=S.ans[id]||{sel:[],chk:0};
 const h=segs.map((s,i)=>{if(!Array.isArray(s))return esc(s);const on=st.sel.includes(i);let c="tok"+(on?" on":"");if(st.chk){if(s[1]&&on)c+=" right";else if(!s[1]&&on)c+=" wrong";else if(s[1])c+=" miss"}
  return `<button class="${c}" data-do="tok" data-id="${id}" data-i="${i}" aria-pressed="${on}" ${st.chk?"disabled":""}>${esc(s[0])}</button>`}).join("");
 const ok=tokSolved(id,data);
 return `<div class="para ${sent?"sent":""}">${h}</div><div class="row"><span class="tally grow">${num(st.sel.length)} ${t("selected")}</span>${st.chk?"":`<button class="btn sm" data-do="tokchk" data-id="${id}" ${st.sel.length?"":"disabled"}>${t("check")}</button>`}</div>
 ${st.chk?(ok?`<div class="fb ok"><b>${t("correct")}</b> ${L(okMsg)}</div>`:`<div class="fb no"><b>${t("notQuite")}</b> ${t("answersShown")} ${L(okMsg)}</div>`):""}`;
}
function matchBlock(id,items){
 const st=S.ans[id]||{v:{},chk:0};const allSel=items.every((it,i)=>st.v[i]);
 const rows=items.map((it,i)=>{const good=CR.find(c=>c.k===it.a);return `<div class="mrow ${st.chk?(st.v[i]===it.a?"ok":"no"):""}"><span>${L(it.s)}${st.chk&&st.v[i]!==it.a?`<br><small class="sub">✓ ${good.k} · ${L(good.n)}</small>`:""}</span>
 <select data-do="msel" data-id="${id}" data-i="${i}" aria-label="C.R.A.F.T." ${st.chk?"disabled":""}><option value="">${t("choose")}</option>${CR.map(c=>`<option value="${c.k}" ${st.v[i]===c.k?"selected":""}>${c.k} · ${L(c.n)}</option>`).join("")}</select></div>`}).join("");
 const ok=matchSolved(id,items);
 return rows+`<div class="row">${st.chk?`<span class="tally grow">${num(matchScore(id,items))}/${num(items.length)} ${t("right")}</span>`:`<span class="tally grow">${allSel?"":t("completeAll")}</span><button class="btn sm" data-do="mchk" data-id="${id}" ${allSel?"":"disabled"}>${t("check")}</button>`}</div>${st.chk?(ok?`<div class="fb ok">${t("matchOk")}</div>`:`<div class="fb no">${t("answersShown")}</div>`):""}`;
}
function card(n,k,body){return `<section class="card ${ACTDONE[k]()?"done":""}"><div class="hd"><span class="num">${ACTDONE[k]()?ic("check"):num(n)}</span><h3>${L(ACT[k])}</h3></div>${HINT[k]?`<p class="hint">${L(HINT[k])}${ONE.includes(k)?` <b>${t("oneTry")}</b>`:""}</p>`:""}${body}</section>`}
function stHead(s){const i=ST.indexOf(s);return `<a class="back" href="#home">${ic(S.lang==="ar"?"fwd":"back")} ${t("home")}</a>
 <div class="shead"><div class="ic">${ic(s.ic)}</div><div><div class="kick">${t("station")} ${num(i+1)} / ${num(7)}</div><h1>${L(s.t)}</h1><p class="sub">${L(s.s)}</p></div></div>
 <div class="coach">${AV}<div><small>${t("coachL")}</small><p>${L(COACH[i])}</p></div></div>
 ${s.acts.length>1?`<div class="steps">${s.acts.map(a=>`<span class="${ACTDONE[a]()?"ok":""}">${ACTDONE[a]()?"✓ ":""}${L(ACT[a])}</span>`).join("")}</div>`:""}`}
function stFoot(s){const i=ST.indexOf(s);if(!stDone(s))return "";const nx=ST[i+1];
 return `<div class="card center" style="background:var(--goldsoft);border-color:var(--gold)"><div class="kick">${t("done")}</div><h2 style="margin:6px 0 14px">${L(s.b)}</h2>${nx?`<a class="btn" href="#${nx.k}">${t("next")}: ${L(nx.t)} ${ic(S.lang==="ar"?"back":"fwd")}</a>`:`<a class="btn" href="#home">${t("home")}</a>`}</div>`}

/* ---------- views ---------- */
function vOnboard(){const p=S.draft||{};const typed=typedLang===S.lang;const full=t("welcomeT");
 const sec=(n,k)=>`<div class="osec"><span class="num">${num(n)}</span><h2>${t(k)}</h2></div>`;
 return `<div class="onb"><div class="card"><div class="center ohead"><img class="logo" src="${LOGO}" alt="Rafic Hariri High School">
 <div class="hand okick">${t("school")}</div>
 <h1 aria-label="${esc(full)}"><span class="scrib" id="tw" aria-hidden="true">${typed?esc(full):""}</span><span class="caret ${typed?"done":""}" aria-hidden="true"></span></h1>
 <p class="lead">${t("welcomeLead")}</p><p class="sub">${t("welcomeS")}</p>
 <button type="button" class="btn gold" data-do="gostart" style="margin-top:20px">${t("getStarted")} ${ic("fwd").replace('class="i"','class="i down"')}</button></div>
 <form id="onb" novalidate>
 <section id="sec1">${sec(1,"sec1")}
 <label class="f" for="nm">${t("name")}</label><input type="text" id="nm" autocomplete="name" placeholder="${esc(t("namePh"))}" value="${esc(p.name||"")}">
 <label class="f" for="em">${t("email")}</label><input type="text" id="em" inputmode="email" autocomplete="email" dir="ltr" placeholder="${esc(t("emailPh"))}" value="${esc(p.email||"")}">
 <label class="f">${t("role")}</label><p class="ohint">${t("roleH")}</p><div class="choices">${ROLES.map(r=>`<button type="button" class="choice ${p.role===r.k?"on":""}" data-do="prole" data-v="${r.k}" aria-pressed="${p.role===r.k}"><span class="dot"></span>${L(r.n)}</button>`).join("")}</div>
 <label class="f" for="dv">${t("division")}</label><p class="ohint">${t("divH")}</p><select id="dv"><option value="">${t("choose")}</option>${DIVS.map((d,i)=>`<option value="${i}" ${String(p.div)===String(i)?"selected":""}>${L(d)}</option>`).join("")}</select></section>
 <section>${sec(2,"sec2")}
 <label class="f">${t("usage")}</label><div class="choices">${USE.map((u,i)=>`<button type="button" class="choice ${p.use===i?"on":""}" data-do="puse" data-v="${i}" aria-pressed="${p.use===i}"><span class="dot"></span>${L(u)}</button>`).join("")}</div>
 <label class="f">${t("conf")}</label><p class="ohint">${t("confH")}</p>
 <div class="scale" role="group" aria-label="${esc(t("conf"))}">${[1,2,3,4,5].map(n=>`<button type="button" class="sc ${(p.conf||0)===n?"on":""}" data-do="pconf" data-v="${n}" aria-pressed="${(p.conf||0)===n}"><b>${num(n)}</b>${n===1?`<small>${t("low")}</small>`:n===5?`<small>${t("high")}</small>`:""}</button>`).join("")}</div></section>
 <section>${sec(3,"sec3")}
 <div id="onberr"></div>
 <div class="center" style="margin-top:18px"><button class="btn gold big" type="submit">${t("start")} ${ic(S.lang==="ar"?"back":"fwd")}</button></div>
 <p class="center hint" style="margin:16px 0 0">${t("note1")}<br>${t("note2")}</p></section>
 </form></div></div>`}
let typedLang=null,typeTimer=null;
function typeTitle(){const el=document.getElementById("tw");if(!el||typedLang===S.lang)return;clearInterval(typeTimer);
 const full=t("welcomeT"),caret=el.nextElementSibling;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=full;typedLang=S.lang;caret&&caret.classList.add("done");return}
 const ch=[...full];let i=0;el.textContent="";
 typeTimer=setInterval(()=>{if(!document.body.contains(el)){clearInterval(typeTimer);return}i++;el.textContent=ch.slice(0,i).join("");if(i>=ch.length){clearInterval(typeTimer);typedLang=S.lang;setTimeout(()=>caret&&caret.classList.add("done"),1200)}},65)}

function vHome(){
 const n=ST.filter(stDone).length;
 const nx=ST.find(s=>!stDone(s));
 return `<section class="hero"><div><div class="hand gold">${t("school")}</div><h1>${t("hello")}, <span class="scrib">${esc(S.profile.name.split(" ")[0])}</span></h1><p>${nx?t("heroS"):t("heroDone")}</p>
 <div class="trail" aria-label="${n}/7">${ST.map(s=>`<i class="${stDone(s)?"on":""}"></i>`).join("")}</div>
 <div class="stats"><span class="stat">${num(n)}/${num(7)} ${t("of7")}</span><span class="stat">${num(Object.keys(S.badges).length)} ${t("badgesN")}</span>${S.test?`<span class="stat">${t("bestScore")}: ${num(S.test.best)}/${num(13)}</span>`:""}</div>
 ${nx?`<a class="btn" href="#${nx.k}">${t("cont")}: ${L(nx.t)} ${ic(S.lang==="ar"?"back":"fwd")}</a>`:`<a class="btn" href="#s7">${t("certT")}</a>`}</div>
 <div class="ring" aria-label="${Math.round(n/7*100)}%"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="rgb(255 255 255/.15)" stroke-width="10"/><circle cx="50" cy="50" r="42" fill="none" stroke="#c9a557" stroke-width="10" stroke-linecap="round" stroke-dasharray="263.9" stroke-dashoffset="${263.9*(1-n/7)}"/></svg><b>${num(Math.round(n/7*100))}%</b><small class="hand">${num(n)}/${num(7)}</small></div></section>
 <div class="stations">${ST.map((s,i)=>{const d=stDone(s),started=s.acts.some(a=>ACTDONE[a]());return `<a class="st ${d?"done":""}" href="#${s.k}"><span class="no">${num(i+1)}</span><span class="ic">${ic(s.ic)}</span><span class="tx"><b>${L(s.t)}</b><small>${L(s.s)}</small>${d?`<span class="stamp">✓ ${L(s.b)}</span>`:`<span class="tag">${started?t("resume"):t("go")} ${S.lang==="ar"?"←":"→"}</span>`}</span></a>`}).join("")}</div>`}

function vS1(){const s=ST[0];return stHead(s)+card(1,"mf",choiceBlock("mf",MF,MF_L))+card(2,"hh",choiceBlock("hh",HH,HH_L))+stFoot(s)}
function vS2(){const s=ST[1];return stHead(s)+card(1,"sr",choiceBlock("sr",SR,SR_L))+card(2,"pv",tokBlock("pv",PRIV,PRIV_OK))+card(3,"hl",tokBlock("hl",HAL,HAL_OK,true))+stFoot(s)}
function vS3(){const s=ST[2];
 const legend=`<div class="craft" style="margin-bottom:14px">${CR.map(c=>`<div class="cf"><span class="L">${c.k}</span><div><div class="nm">${L(c.n)}</div><small class="sub">${L(c.d)}</small></div></div>`).join("")}</div>`;
 return stHead(s)+`<section class="card"><h3 style="margin-bottom:12px">C.R.A.F.T.</h3>${legend}</section>`+card(1,"mt",matchBlock("mt",MT))+card(2,"lb",matchBlock("lb",LB))+card(3,"ws",choiceBlock("ws",WS,null,true))+stFoot(s)}

function builderPrompt(){const b=S.b;return ["R","C","A","F","T"].map(k=>(b[k]||"").trim()).filter(Boolean).join(" ")}
function vS4(){const s=ST[3];const role=S.profile.role;
 const fields=CR.map(c=>{const sug=(c.k==="F"||c.k==="T")?SUG[c.k]:SUG[role][c.k];
  return `<div class="cf"><span class="L">${c.k}</span><div><label class="nm" for="b${c.k}">${L(c.n)} <small class="sub">· ${L(c.d)}</small></label>
  <textarea id="b${c.k}" data-do="bin" data-k="${c.k}" rows="2">${esc(S.b[c.k]||"")}</textarea>
  <div class="chips">${sug.map((x,j)=>`<button class="chip" data-do="bsug" data-k="${c.k}" data-j="${j}">+ ${L(x)}</button>`).join("")}</div></div></div>`}).join("");
 const p=builderPrompt(),f=craftCheck(p),sc=f.filter(Boolean).length;
 const bd=`<div class="craft">${fields}</div><div class="pv" id="pvbox">${pvInner(p,f,sc)}</div>`;
 const mk=MK.map((m,i)=>{const st=S.mk[i]||{};return `<div class="mk"><div class="weak"><s>${L(m.w)}</s></div>
  <textarea id="mk${i}" placeholder="${esc(t("mkPh"))}" ${st.f?"readonly":""}>${esc(st.txt||"")}</textarea>
  ${st.f?"":`<div class="row"><span class="tally grow">${t("mkTip")}</span><button class="btn sm" data-do="mkchk" data-i="${i}">${t("check")}</button></div>`}
  ${st.f?`<div class="flags">${CR.map((c,j)=>`<span class="flag ${st.f[j]?"ok":""}">${st.f[j]?"✓":"✗"} ${L(c.n)}</span>`).join("")}</div><div class="meter"><i style="width:${st.sc*20}%"></i></div><p class="tally">${t("score")}: ${num(st.sc)}/5</p>`:""}
  <details ${st.f?"open":""}><summary>${t("model")}</summary><div class="model">${L(m.m)}</div></details></div>`}).join("");
 return stHead(s)+card(1,"bd",bd)+card(2,"mk",mk)+stFoot(s)}
function pvInner(p,f,sc){return `<div class="lab">${t("preview")}</div><p id="pvt">${p?esc(p):`<span class="sub">${t("previewEmpty")}</span>`}</p>
 <div class="flags">${CR.map((c,j)=>`<span class="flag ${f[j]?"ok":""}">${f[j]?"✓":"·"} ${c.k}</span>`).join("")}</div>
 <div class="meter" aria-label="${esc(t("strength"))}"><i style="width:${sc*20}%"></i></div>
 <div class="row"><button class="btn sm" data-do="bcopy" ${p?"":"disabled"}>${ic("copy")} ${t("copy")}</button><button class="btn gold sm" data-do="bsave" ${p?"":"disabled"}>${t("save")}</button><button class="btn ghost sm" data-do="bclear" ${p?"":"disabled"}>${t("del")}</button></div>`}

function vS5(){const s=ST[4];const rf=S.lf||S.profile.role;
 return stHead(s)+`<section class="card ${ACTDONE.lib()?"done":""}"><div class="hd"><span class="num">${ACTDONE.lib()?ic("check"):num(1)}</span><h3>${L(ACT.lib)}</h3></div>
 <div class="filters" style="margin:10px 0">${[{k:"all",n:T.all}].concat(ROLES).map(r=>`<button class="chip ${rf===r.k?"on":""}" data-do="lf" data-v="${r.k}">${L(r.n)}</button>`).join("")}</div>
 <input type="text" id="lq" data-do="lq" placeholder="${esc(t("search"))}" value="${esc(libQ)}" aria-label="${esc(t("search"))}">
 <div class="lib" id="lib">${libList()}</div></section>`+stFoot(s)}
function libList(){const rf=S.lf||S.profile.role;const q=libQ.trim().toLowerCase();
 const items=LIB.map((x,i)=>({x,i})).filter(({x})=>(rf==="all"||x.r===rf||x.r==="all")&&(!q||(L(x.p)+" "+L(TASK[x.k])).toLowerCase().includes(q)));
 if(!items.length)return `<p class="sub">${t("noRes")}</p>`;
 return items.map(({x,i})=>{const fav=S.fav.includes(i);return `<div class="pc"><div class="tk"><span>${L(TASK[x.k])} · ${x.r==="all"?t("all"):roleName(x.r)}</span><button class="star ${fav?"on":""}" data-do="fav" data-i="${i}" aria-pressed="${fav}" aria-label="★">★</button></div>
 ${libEdit===i?`<textarea id="le${i}" rows="7">${esc(L(x.p))}</textarea><div class="row"><button class="btn gold sm" data-do="lsave" data-i="${i}">${t("save")}</button><button class="btn ghost sm" data-do="ledit" data-i="-1">${t("cancel")}</button></div>`
 :`<p>${esc(L(x.p))}</p><div class="row" style="margin-top:0"><button class="btn sm" data-do="lcopy" data-i="${i}">${ic("copy")} ${t("copy")}</button><button class="btn ghost sm" data-do="ledit" data-i="${i}">${t("makeMine")}</button></div>`}</div>`}).join("")}

function testQs(){return QZ.map((q,i)=>({q,i})).filter(({q})=>q.r==="all"||q.r===S.profile.role).map(x=>x.i)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function vS6(){const s=ST[5];const R=S.run;
 let body;
 const done=S.test&&(!R||R.i>=R.qs.length);
 if(!R&&!S.test){body=`<div class="res"><div class="kick">${t("testIntro")}</div><p class="sub" style="margin-top:8px">${t("oneTry")}</p><div style="margin-top:18px"><button class="btn gold" data-do="tstart">${t("testStart")}</button></div></div>`}
 else if(done){const sc=S.test.best,pass=S.test.pass;
  body=`<div class="res"><div class="big">${num(sc)}/${num(13)}</div><h2 style="margin-top:10px">${pass?t("passT"):t("failT")}</h2><p class="sub" style="margin-top:6px">${pass?t("passS"):t("failS")}</p>
  <div class="row" style="justify-content:center">${pass?`<a class="btn gold" href="#s7">${t("goCert")}</a>`:`<a class="btn gold" href="#s7">${t("toS7")}</a>`}</div></div>`}
 else{const q=QZ[R.qs[R.i]],ord=R.ord[R.i],p=R.cur;
  body=`<div class="qbox"><div class="qhead"><span>${t("q")} ${num(R.i+1)}/${num(R.qs.length)}</span><span>${num(R.picks.filter(x=>x===0).length)} ✓</span></div>
  <div class="meter"><i style="width:${(R.i/R.qs.length)*100}%"></i></div>
  <p class="qtext">${L(q.q)}</p><div class="opts col">${ord.map(j=>`<button class="opt ${p!=null&&j===0?"right":""} ${p!=null&&p===j&&j!==0?"wrong":""}" data-do="tpick" data-o="${j}" ${p!=null?"disabled":""}>${L(q.o[j])}</button>`).join("")}</div>
  ${p!=null?`<div class="fb ${p===0?"ok":"no"}"><b>${p===0?t("correct"):t("notQuite")}</b> ${L(q.w)}</div><div class="row" style="justify-content:flex-end"><button class="btn" data-do="tnext">${R.i+1<R.qs.length?t("nextQ"):t("finish")} ${ic(S.lang==="ar"?"back":"fwd")}</button></div>`:""}</div>`}
 return stHead(s)+`<section class="card">${body}</section>`+stFoot(s)}

function vS7(){const s=ST[6];const P=S.profile;const allP=PLEDGE.every((_,i)=>S.pledge[i]);
 const pl=PLEDGE.map((x,i)=>`<label class="pl ${S.pledge[i]?"on":""}"><input type="checkbox" data-do="pl" data-i="${i}" ${S.pledge[i]?"checked":""}><span>${L(x)}</span></label>`).join("");
 const stars=r=>`<div class="stars" role="group" aria-label="${esc(t("rateT"))}">${[1,2,3,4,5].map(n=>`<button class="star ${r>=n?"on":""}" data-do="rate" data-v="${n}" aria-label="${n}">★</button>`).join("")}</div>`;
 const passed=!!(S.test&&S.test.pass),fin=!!(S.certAt||S.subAt);
 let cert;
 if(!S.test)cert=`<div class="lock">${ic("lock")}<span>${t("lockTest")} <a href="#s6">${L(ST[5].t)}</a></span></div>`;
 else if(!allP)cert=`<div class="lock">${ic("lock")}<span>${t("lockPledge")}</span></div>`;
 else if(!S.rate)cert=`<div class="lock">${ic("lock")}<span>${t("lockRate")}</span></div>`;
 else if(!emailOk(P.email))cert=`<div class="lock">${ic("lock")}<span>${t("lockEmail")}</span></div><div class="row"><input type="text" id="em7" inputmode="email" dir="ltr" placeholder="${esc(t("emailPh"))}" value="${esc(P.email||"")}" style="flex:1"><button class="btn sm" data-do="em7">${t("saveEmail")}</button></div><div id="em7err"></div>`;
 else if(passed)cert=`${S.certAt?"":`<button class="btn gold" data-do="cmake">${t("certMake")}</button>`}<div id="certout"></div><div id="sendst">${sendStatus()}</div>`;
 else cert=`<p class="hint">${t("notPassedMsg")}</p>${S.subAt?"":`<button class="btn gold" data-do="submitres">${t("submitRes")}</button>`}<div id="sendst">${sendStatus()}</div>`;
 return stHead(s)+
 `<section class="card ${allP?"done":""}"><div class="hd"><span class="num">${allP?ic("check"):num(1)}</span><h3>${t("pledgeT")}</h3></div><p class="hint">${t("pledgeH")}</p>${pl}</section>`+
 `<section class="card"><div class="hd"><span class="num">${num(2)}</span><h3>${t("reflT")}</h3></div>
 <label class="f" for="refl">${t("reflQ")}</label><textarea id="refl" data-do="txt" data-k="refl">${esc(S.refl||"")}</textarea>
 <label class="f" for="ca">${t("confAfter")} <span class="bigv" id="cav">${num(S.confA||P.conf)}</span>/5 <small class="sub">(${t("before")}: ${num(P.conf)})</small></label>
 <input type="range" id="ca" data-do="ca" min="1" max="5" value="${S.confA||P.conf}"><div class="rlbl"><span>${t("low")}</span><span>${t("high")}</span></div>
 <label class="f">${t("rateT")}</label>${stars(S.rate||0)}
 <textarea id="sugg" data-do="txt" data-k="sugg" placeholder="${esc(t("suggPh"))}" style="margin-top:10px">${esc(S.sugg||"")}</textarea></section>`+
 `<section class="card ${fin?"done":""}"><div class="hd"><span class="num">${fin?ic("check"):num(3)}</span><h3>${S.test&&!passed?t("resT"):t("certT")}</h3></div>${cert}</section>`+
 stFoot(s)}

function vMe(){const P=S.profile;
 return `<a class="back" href="#home">${ic(S.lang==="ar"?"fwd":"back")} ${t("home")}</a><h1 style="margin-bottom:16px">${t("mySpace")}</h1>
 <section class="card"><h3>${t("profile")}</h3><dl class="sum" style="margin-top:10px"><dt>${t("lName")}</dt><dd>${esc(P.name)}</dd><dt>${t("email")}</dt><dd>${esc(P.email||"—")}</dd><dt>${t("lRole")}</dt><dd>${esc(roleName(P.role))}</dd><dt>${t("lDiv")}</dt><dd>${esc(L(DIVS[P.div]))}</dd></dl></section>
 <section class="card"><h3 style="margin-bottom:12px">${t("myBadges")}</h3><div class="badges">${ST.map(s=>`<div class="bdg ${S.badges[s.k]?"on":""}"><div class="ic">${ic(s.ic)}</div>${L(s.b)}</div>`).join("")}</div></section>
 <section class="card"><h3 style="margin-bottom:12px">${t("myPrompts")}</h3>${S.saved.length?S.saved.map((x,i)=>`<div class="sv"><p>${esc(x.txt)}</p><div class="row"><button class="btn sm" data-do="svcopy" data-i="${i}">${ic("copy")} ${t("copy")}</button><button class="btn ghost sm" data-do="svdel" data-i="${i}">${t("del")}</button></div></div>`).join(""):`<p class="sub">${t("noPrompts")}</p>`}</section>
 <section class="card"><h3 style="margin-bottom:12px">${t("favs")}</h3>${S.fav.length?S.fav.map(i=>`<div class="sv"><p>${esc(L(LIB[i].p))}</p><div class="row"><button class="btn sm" data-do="lcopy" data-i="${i}">${ic("copy")} ${t("copy")}</button></div></div>`).join(""):`<p class="sub">${t("noFavs")}</p>`}</section>
 <section class="card"><h3>${t("glossary")}</h3><dl class="gl">${GLOSS.map(([a,b])=>`<dt>${L(a)}</dt><dd>${L(b)}</dd>`).join("")}</dl></section>
 <section class="card"><p class="hint">${t("local")}</p>${resetAsk?`<div class="row"><button class="btn sm" style="background:var(--bad)" data-do="resetyes">${t("resetSure")}</button><button class="btn ghost sm" data-do="resetno">${t("cancel")}</button></div>`:`<button class="btn ghost sm" data-do="resetask">${t("reset")}</button>`}</section>`}

function vPreview(){
 return `<a class="back" href="#home">${ic(S.lang==="ar"?"fwd":"back")} ${t("home")}</a><h1 style="margin-bottom:6px">${t("previewMode")}</h1>
 <section class="card"><div id="certout"></div></section>`}

/* ---------- certificate (canvas) ---------- */
let logoImg=null;
let signImg=null;
function getSign(){return new Promise(res=>{if(signImg)return res(signImg);const im=new Image();im.onload=()=>{signImg=im;res(im)};im.onerror=()=>res(null);im.src=SIGN_IMG})}
function getLogo(){return new Promise(res=>{if(logoImg)return res(logoImg);const im=new Image();im.onload=()=>{logoImg=im;res(im)};im.onerror=()=>res(null);im.src=LOGO})}
async function drawCert(d){
 const W=2000,H=1414,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 try{await Promise.all(["800 40px Inter","700 40px Tajawal","400 40px Inter","500 40px Tajawal"].map(f=>document.fonts.load(f,"Aa ابت")))}catch(e){}
 const lg=await getLogo(),sg=await getSign();const ar=S.lang==="ar";const F=(w,s)=>`${w} ${s}px ${ar?"Tajawal, Inter":"Inter, Tajawal"}, sans-serif`;
 x.fillStyle="#fbf8f1";x.fillRect(0,0,W,H);
 x.fillStyle="#2c522b";x.fillRect(0,0,W,30);x.fillRect(0,H-30,W,30);x.fillRect(0,0,30,H);x.fillRect(W-30,0,30,H);
 x.strokeStyle="#c9a557";x.lineWidth=4;x.strokeRect(62,62,W-124,H-124);x.lineWidth=1.5;x.strokeRect(78,78,W-156,H-156);
 x.fillStyle="#c9a557";[[62,62],[W-62,62],[62,H-62],[W-62,H-62]].forEach(([a,b])=>{x.save();x.translate(a,b);x.rotate(Math.PI/4);x.fillRect(-14,-14,28,28);x.restore()});
 x.direction=ar?"rtl":"ltr";x.textAlign="center";x.textBaseline="alphabetic";
 if(lg){const lw=300,lh=lw*lg.height/lg.width;x.drawImage(lg,W/2-lw/2,120,lw,lh)}
 x.fillStyle="#8a6d2b";x.font=F(800,76);x.fillText(t("certTitle"),W/2,430);
 x.fillStyle="#5b675b";x.font=F(400,36);x.fillText(t("certThis"),W/2,510);
 x.fillStyle="#2c522b";let ns=104;x.font=F(800,ns);while(x.measureText(d.name).width>W-400&&ns>50){ns-=4;x.font=F(800,ns)}x.fillText(d.name,W/2,640);
 x.strokeStyle="#c9a557";x.lineWidth=3;x.beginPath();x.moveTo(W/2-420,675);x.lineTo(W/2+420,675);x.stroke();
 x.fillStyle="#5b675b";x.font=F(400,36);x.fillText(t("certDid"),W/2,750);
 x.fillStyle="#18241a";x.font=F(800,56);x.fillText("RHHS AI Smart Staff – Level 1",W/2,830);
 x.fillStyle="#5b675b";x.font=F(400,32);x.fillText(t("certSub"),W/2,890);
 x.fillStyle="#2c522b";x.font=F(700,32);x.fillText(`${d.role} · ${d.div}   |   ${d.date}`,W/2,960);
 const sig=(cx,n1,n2)=>{x.strokeStyle="#8a6d2b";x.lineWidth=2;x.beginPath();x.moveTo(cx-230,1160);x.lineTo(cx+230,1160);x.stroke();x.fillStyle="#18241a";x.font=F(700,32);x.fillText(n1,cx,1210);x.fillStyle="#5b675b";x.font=F(400,28);x.fillText(n2,cx,1252)};
 const P=[L(T.pName),L(T.pTitle)],I=[L(T.sigI),L(T.school)];
 if(d.sign==="principal"){if(sg){const sw=400,sh=sw*sg.height/sg.width;x.drawImage(sg,W/2-sw/2,1172-sh,sw,sh)}sig(W/2,...P)}else if(d.sign==="it")sig(W/2,...I);else{sig(ar?W-560:560,...P);sig(ar?560:W-560,...I)}
 const sx=d.sign==="both"?W/2:(ar?380:W-380),sy=1150;
 x.fillStyle="#c9a557";x.beginPath();for(let k=0;k<32;k++){const a=k*Math.PI/16,r=k%2?92:104;x.lineTo(sx+r*Math.cos(a),sy+r*Math.sin(a))}x.closePath();x.fill();
 x.fillStyle="#2c522b";x.beginPath();x.arc(sx,sy,78,0,Math.PI*2);x.fill();
 x.fillStyle="#c9a557";x.direction="ltr";x.font="800 30px Inter, sans-serif";x.fillText("RHHS",sx,sy-6);x.font="700 17px Inter, sans-serif";x.fillText("AI SMART STAFF",sx,sy+24);
 return c}
function certData(sample){const P=S.profile||{};return sample?{name:t("sample"),role:roleName("teacher"),div:L(DIVS[4]),score:"12/13",date:fmtDate(Date.now()),sign:prevSign}
 :{name:P.name,role:roleName(P.role),div:L(DIVS[P.div]),score:`${S.test.best}/13`,date:fmtDate(S.certAt||Date.now()),sign:CERT_SIGN}}
function fmtDate(ms){try{return new Date(ms).toLocaleDateString(S.lang==="ar"?"ar-LB":S.lang==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return new Date(ms).toDateString()}}
let dlP=null;function dl(){if(!dlP){dlP=(window.claude&&window.claude.use)?window.claude.use("downloads").catch(()=>null):Promise.resolve(null)}return dlP}
async function showCert(sample){const out=document.getElementById("certout");if(!out)return;
 const c=await drawCert(certData(sample));certURL=c.toDataURL("image/png");
 out.innerHTML=`<img class="certimg" alt="${esc(t("certTitle"))}" src="${certURL}">${sample?"":`<div class="row"><button class="btn sm" data-do="csave">${t("certSave")}</button></div><p class="hint" style="margin-top:8px">${t("certHint")}</p>`}`;
 out._canvas=c}
async function saveCert(){const out=document.getElementById("certout");const c=out&&out._canvas;if(!c)return;const d=await dl();
 if(!d){try{const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="RHHS-AI-Smart-Staff-Certificate.png";document.body.appendChild(a);a.click();a.remove()}catch(e){toast(t("certHint"))}return}
 c.toBlob(async b=>{try{await d.save({filename:"RHHS-AI-Smart-Staff-Certificate.png",data:b})}catch(e){toast(t("certHint"))}},"image/png")}

/* ---------- render ---------- */
const VIEWS={home:vHome,s1:vS1,s2:vS2,s3:vS3,s4:vS4,s5:vS5,s6:vS6,s7:vS7,me:vMe,"cert-preview":vPreview};
function route(){return (location.hash||"#home").slice(1)}
function render(){
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";
 renderTop();const r=route();
 if(r==="cert-preview"){app.innerHTML=vPreview()+foot();showCert(true);return}
 if(!S.profile){app.innerHTML=vOnboard()+foot();typeTitle();return}
 app.innerHTML=(VIEWS[r]||vHome)()+foot();
 if(r==="s7"&&S.certAt&&document.getElementById("certout"))showCert(false);
 if(r==="s7"&&(S.certAt||S.subAt)&&!S.sentAt&&!S.sendSt)sendResults();
}
const foot=()=>`<p class="foot"><span class="hand">${t("footHand")}</span>${t("footer")}<br>${t("tag")}</p>`;
function rerender(){const y=scrollY;render();scrollTo(0,y)}
addEventListener("hashchange",()=>{libEdit=-1;resetAsk=false;render();scrollTo(0,0)});

/* ---------- events ---------- */
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-do]");if(!b)return;const d=b.dataset,id=d.id,i=+d.i;
 switch(d.do){
 case "lang":S.lang=d.v;save();rerender();break;
 case "prole":S.draft=S.draft||{};S.draft.role=d.v;keepDraft();rerender();break;
 case "pconf":S.draft=S.draft||{};S.draft.conf=+d.v;keepDraft2();rerender();break;
 case "gostart":{const el=document.getElementById("sec1");if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});setTimeout(()=>{const n=document.getElementById("nm");n&&n.focus({preventScroll:true})},400);break}
 case "puse":S.draft=S.draft||{};S.draft.use=+d.v;keepDraft();rerender();break;
 case "ch":S.ans[id]=S.ans[id]||{};if(S.ans[id][i]!=null)break;S.ans[id][i]=+d.o;save();checkBadges();rerender();break;
  case "tok":{if(S.ans[id]&&S.ans[id].chk)break;const st=S.ans[id]=S.ans[id]||{sel:[],chk:0};const k=st.sel.indexOf(i);k>=0?st.sel.splice(k,1):st.sel.push(i);st.chk=0;save();rerender();break}
 case "tokchk":if(!S.ans[id]||!S.ans[id].sel.length)break;S.ans[id].chk=1;save();checkBadges();rerender();break;
 case "mchk":S.ans[id]=S.ans[id]||{v:{},chk:0};if(S.ans[id].chk)break;S.ans[id].chk=1;save();checkBadges();rerender();break;
 case "bsug":{const sug=(d.k==="F"||d.k==="T")?SUG[d.k]:SUG[S.profile.role][d.k];S.b[d.k]=L(sug[+d.j]);save();rerender();break}
 case "bcopy":copyText(builderPrompt());break;
 case "bsave":{const p=builderPrompt();if(p){if(S.bdScore==null)S.bdScore=craftCheck(p).filter(Boolean).length;S.saved.unshift({txt:p,at:Date.now()});save();toast(t("savedT"));checkBadges();rerender()}break}
 case "bclear":S.b={};save();rerender();break;
 case "mkchk":{if(S.mk[i])break;const txt=document.getElementById("mk"+i).value;if(txt.trim().length<5){toast(t("mkEmpty"));break}const f=craftCheck(txt);S.mk[i]={txt,f,sc:f.filter(Boolean).length};save();checkBadges();rerender();break}
 case "lf":S.lf=d.v;save();rerender();break;
 case "fav":{const k=S.fav.indexOf(i);k>=0?S.fav.splice(k,1):(S.fav.push(i),S.libN=(S.libN||0)+1);S.libUsed=1;save();checkBadges();rerender();break}
 case "lcopy":copyText(L(LIB[i].p));S.libUsed=1;S.libN=(S.libN||0)+1;save();checkBadges();if(route()==="s5")rerender();break;
 case "ledit":libEdit=i;rerender();break;
 case "lsave":{const v=document.getElementById("le"+i).value.trim();if(v){S.saved.unshift({txt:v,at:Date.now()});S.libUsed=1;S.libN=(S.libN||0)+1;save();toast(t("savedT"))}libEdit=-1;checkBadges();rerender();break}
 case "tstart":{if(S.test)break;const qs=testQs();S.run={qs,i:0,picks:[],cur:null,ord:qs.map(q=>shuffle(QZ[q].o.map((_,j)=>j)))};save();rerender();break}
 case "tpick":S.run.cur=+d.o;S.run.picks[S.run.i]=+d.o;save();rerender();break;
 case "tnext":{const R=S.run;R.i++;R.cur=null;if(R.i>=R.qs.length){const sc=R.picks.filter(p=>p===0).length,pass=sc/R.qs.length>=.8;S.test={best:sc,pass,last:sc,at:Date.now()};save();if(pass)confetti();checkBadges()}save();rerender();break}
 case "rate":S.rate=+d.v;save();rerender();break;
 case "cmake":S.certAt=S.certAt||Date.now();save();checkBadges();rerender();confetti();break;
 case "csave":saveCert();break;
 case "sumcopy":copyText([...document.querySelectorAll("#sum dt")].map(dt=>dt.textContent+": "+dt.nextElementSibling.textContent).join("\n"));break;
 case "svcopy":copyText(S.saved[i].txt);break;
 case "svdel":S.saved.splice(i,1);save();rerender();break;
 case "resetask":resetAsk=true;rerender();break;
 case "resetno":resetAsk=false;rerender();break;
 case "resetyes":{const lang=S.lang;S={lang,ans:{},saved:[],fav:[],badges:{},b:{},mk:{},pledge:[]};resetAsk=false;save();location.hash="home";render();break}
 case "psig":prevSign=d.v;rerender();break;
 case "sendagain":S.sendSt=null;save();sendResults();break;
 case "submitres":S.subAt=S.subAt||Date.now();save();checkBadges();rerender();break;
 case "em7":{const v=(document.getElementById("em7").value||"").trim();if(emailOk(v)){S.profile.email=v.toLowerCase();save();rerender()}else document.getElementById("em7err").innerHTML=`<p class="err">${t("emailErr")}</p>`;break}
 }
});
function keepDraft2(){const nm=document.getElementById("nm"),dv=document.getElementById("dv"),em=document.getElementById("em");S.draft=S.draft||{};if(nm)S.draft.name=nm.value;if(em)S.draft.email=em.value;if(dv)S.draft.div=dv.value;save()}
function keepDraft(){const nm=document.getElementById("nm"),dv=document.getElementById("dv"),cf=document.getElementById("cf"),em=document.getElementById("em");S.draft=S.draft||{};if(nm)S.draft.name=nm.value;if(em)S.draft.email=em.value;if(dv)S.draft.div=dv.value;if(cf)S.draft.conf=+cf.value;save()}
document.addEventListener("input",e=>{const el=e.target;
 if(el.id==="cf"){document.getElementById("cfv").textContent=num(el.value);keepDraft();return}
 if(el.id==="nm"||el.id==="em"){keepDraft();return}
 const d=el.dataset||{};
 if(d.do==="bin"){S.b[d.k]=el.value;save();const p=builderPrompt(),f=craftCheck(p);document.getElementById("pvbox").innerHTML=pvInner(p,f,f.filter(Boolean).length);return}
 if(d.do==="lq"){libQ=el.value;document.getElementById("lib").innerHTML=libList();return}
 if(d.do==="txt"){S[d.k]=el.value;save();updSum();return}
 if(d.do==="ca"){S.confA=+el.value;document.getElementById("cav").textContent=num(el.value);save();updSum();return}
});
function formLink(){if(!FORM_URL||!S.profile)return FORM_URL;const P=S.profile,F=FORM_FIELDS,q=new URLSearchParams();q.set("usp","pp_url");
 q.set(F.name,P.name);q.set(F.role,FORM_ROLE[P.role]||"");q.set(F.division,(DIVS[P.div]||{}).en||"");
 if(S.test)q.set(F.score,String(S.test.best));q.set(F.confBefore,String(P.conf));q.set(F.confAfter,String(S.confA||P.conf));
 if(S.rate)q.set(F.rating,String(S.rate));const rs=[S.refl,S.sugg].map(x=>(x||"").trim()).filter(Boolean).join(" | ");if(rs)q.set(F.reflection,rs);
 return FORM_URL+"?"+q.toString()}
/* ---------- automatic sending to the Google Form (hidden) ---------- */
function formParams(){const P=S.profile,F=FORM_FIELDS,q=new URLSearchParams();
 q.set(F.name,P.name);q.set(F.role,FORM_ROLE[P.role]||"");q.set(F.division,(DIVS[P.div]||{}).en||"");
 if(S.test)q.set(F.score,String(S.test.best));q.set(F.confBefore,String(P.conf));q.set(F.confAfter,String(S.confA||P.conf));
 if(S.rate)q.set(F.rating,String(S.rate));const rs=[S.refl,S.sugg].map(x=>(x||"").trim()).filter(Boolean).join(" | ");if(rs)q.set(F.reflection,rs);
 const sc=stationScores(),add=(k,v)=>{if(F[k])q.set(F[k],String(v))};
 add("email",P.email||"");add("s1",sc.s1);add("s2",sc.s2);add("s3",sc.s3);add("s4",sc.s4);add("s5",sc.s5);
 return q}
async function sendResults(){if(!FORM_URL||!S.profile||S.sentAt)return;S.sendSt="sending";save();
 try{await fetch(FORM_URL.replace(/\/viewform.*$/,"/formResponse"),{method:"POST",mode:"no-cors",body:formParams()});S.sentAt=Date.now();S.sendSt="ok"}
 catch(e){S.sendSt="fail"}
 save();const el=document.getElementById("sendst");if(el)el.innerHTML=sendStatus()}
function sendStatus(){if(S.sentAt)return `<p class="fb ok">✓ ${t("sentOk")}</p>`;
 if(S.sendSt==="fail")return `<div class="fb no">${t("sentFail")} <button class="btn ghost sm" data-do="sendagain">${t("sendAgain")}</button></div>`;
 return ""}
function rsText(){return [S.refl,S.sugg].map(x=>(x||"").trim()).filter(Boolean).join(" | ")||"—"}
function updSum(){const dl=document.getElementById("sum");if(!dl)return;const dd=dl.querySelectorAll("dd");if(dd.length<8)return;dd[5].textContent=S.confA?String(S.confA):"—";dd[7].textContent=rsText();const fl=document.getElementById("formlink");if(fl)fl.href=formLink()}
document.addEventListener("change",e=>{const el=e.target,d=el.dataset||{};
 if(el.id==="dv"){keepDraft();return}
 if(d.do==="msel"){const st=S.ans[d.id]=S.ans[d.id]||{v:{},chk:0};if(st.chk)return;st.v[+d.i]=el.value;st.chk=0;save();rerender();return}
 if(d.do==="pl"){S.pledge[+d.i]=el.checked;save();rerender();return}
});
document.addEventListener("submit",e=>{if(e.target.id!=="onb")return;e.preventDefault();keepDraft();const p=S.draft||{};
 if(!(p.name||"").trim()||!(p.email||"").trim()||!p.role||p.div===""||p.div==null){document.getElementById("onberr").innerHTML=`<p class="err">${t("fill")}</p>`;return}
 if(!emailOk(p.email)){document.getElementById("onberr").innerHTML=`<p class="err">${t("emailErr")}</p>`;return}
 S.profile={name:p.name.trim(),email:p.email.trim().toLowerCase(),role:p.role,div:+p.div,use:p.use??null,conf:p.conf||3,at:Date.now()};delete S.draft;save();location.hash="home";render();scrollTo(0,0)});

render();dl();
}
