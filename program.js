async function __qbjs_run() {
/* global constants: */ const CSV_FILE  =   "spanish_dict.csv"; const STATS_FILE  =   "study_stats.csv"; const MAX_ENTRIES  =    50000; const MAX_SEARCH_RESULTS  =    200; const MAX_BTNS  =    95; const LIST_ROWS  =    2; 
/* shared variables: */ var dict = QB.initArray([0], {spanish:'',english:'',weight:0,missed:0}); var dictCount = 0; var filteredIdx = QB.initArray([0], 0); var filteredCount = 0; var totalMatches = 0; var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var appMode = 0; var searchQuery = ''; var scrollOffset = 0; var selectedEntry = 0; var statusMsg = ''; var statusIsError = 0; var autoSpeakOn = 0; var quizDirection = 0; var missedOnlyMode = 0; var quizQuestionIdx = 0; var lastQuestionIdx = 0; var quizChoices = QB.initArray([0], 0); var quizCorrectSlot = 0; var quizPickedSlot = 0; var quizScore = 0; var quizTotal = 0; var spellInput = ''; var spellShiftOn = 0; var spellChecked = 0; var spellWasCorrect = 0; var spellHintsUsed = 0; var addSpanish = ''; var addEnglish = ''; var addActiveField = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], DICTENTRY:[{ name: 'spanish', type: 'STRING' }, { name: 'english', type: 'STRING' }, { name: 'weight', type: 'INTEGER' }, { name: 'missed', type: 'INTEGER' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

QB.setData(["Muchas gracias" , "Thank you very much","Por favor" , "Please","La biblioteca" , "The library","END_DATA" , "END_DATA"]);
QB.setDataLabel('STARTERDICTDATA',  0);
/* implicit variables: */ 
   // Declare Function ToCp437$ (s As String)
   // Declare Function Cp437ToUtf8$ (s As String)
   QB.resizeArray(dict, [{l: 1,u: MAX_ENTRIES}], {spanish:'',english:'',weight:0,missed:0}, false);  /* DICTENTRY */ 
   dictCount = 0;  /* LONG */ 
   QB.resizeArray(filteredIdx, [{l: 1,u: MAX_SEARCH_RESULTS}], 0, false);  /* LONG */ 
   filteredCount = 0;  /* INTEGER */ 
   totalMatches = 0;  /* LONG */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   searchQuery = '';  /* STRING */ 
   scrollOffset = 0;  /* INTEGER */ 
   selectedEntry = 0;  /* LONG */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   autoSpeakOn = 0;  /* INTEGER */ 
   quizDirection = 0;  /* INTEGER */ 
   missedOnlyMode = 0;  /* INTEGER */ 
   quizQuestionIdx = 0;  /* LONG */ 
   lastQuestionIdx = 0;  /* LONG */ 
   QB.resizeArray(quizChoices, [{l: 1,u: 4}], 0, false);  /* LONG */ 
   quizCorrectSlot = 0;  /* INTEGER */ 
   quizPickedSlot = 0;  /* INTEGER */ 
   quizScore = 0;  /* LONG */ 
   quizTotal = 0;  /* LONG */ 
   spellInput = '';  /* STRING */ 
   spellShiftOn = 0;  /* INTEGER */ 
   spellChecked = 0;  /* INTEGER */ 
   spellWasCorrect = 0;  /* INTEGER */ 
   spellHintsUsed = 0;  /* INTEGER */ 
   addSpanish = '';  /* STRING */ 
   addEnglish = '';  /* STRING */ 
   addActiveField = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  960,    740,    32)));
   QB.sub__Title( "Spanish Dictionary & Trainer");
   appMode = Math.round(  1 );
   searchQuery = "";
   scrollOffset = Math.round(  0 );
   selectedEntry = Math.round(  0 );
   quizDirection = Math.round(  1 );
   autoSpeakOn = Math.round(  1 );
   missedOnlyMode = Math.round(  0 );
   quizQuestionIdx = Math.round(  0 );
   lastQuestionIdx = Math.round(  0 );
   quizScore = Math.round(  0 );
   quizTotal = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   //-------- BEGIN JS native code block --------
    if (window.GitHubSync) { await window.GitHubSync.SyncOnStartup(); }
//-------- END JS native code block --------
   await sub_InitOrLoadDictionary();
   await sub_LoadStudyStats(  STATS_FILE);
   await sub_ApplySearchFilter();
   if ( dictCount >=  4) {
      await sub_SetupNewQuizQuestion();
   }
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var ___v5612713 = 0; ___l3889734: do { if (QB.halted()) { return; }___v5612713++;   if (___v5612713 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v9464381 = 0; ___l2616017: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v9464381++;   if (___v9464381 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            if ( appMode ==   1 &  mx >=  20 &  mx <=  725 &  my >=  65 &  my <=  135) {
               var clickedRow = 0;  /* INTEGER */ 
               clickedRow = Math.round(  QB.func_Fix(QB.func_Cint(( my -  65)  ) / QB.func_Cint(   35)) +  1 +  scrollOffset );
               if ( clickedRow >=  1 &  clickedRow <=  filteredCount) {
                  selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ clickedRow]).value );
               }
            } else if ( appMode ==   4) {
               if ( mx >=  20 &  mx <=  920 &  my >=  40 &  my <=  65) {
                  addActiveField = Math.round(  1 );
               } else if ( mx >=  20 &  mx <=  920 &  my >=  70 &  my <=  95) {
                  addActiveField = Math.round(  2 );
               }
            }
            var ___v3428706 = 0; ___l2219462: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v3428706++;   if (___v3428706 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     await sub_HandleButtonClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                     break ___l2219462;
                  }
               }
            } 
         }
         prevMb = Math.round(  mb );
      }
      await sub_DrawScreen();
      QB.sub__Display();
   } while ((1));
}
async function sub_HandleButtonClick(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var ch = '';  /* STRING */ 
   var i = 0;  /* LONG */ 
   ___v7801480: { var ___v3252512 =  act; 
      if (___v3252512 == "TOGGLE_AUTOSPEAK") {___v8968417: { 
      autoSpeakOn = Math.round(  1 -  autoSpeakOn );
      statusIsError = Math.round(  0 );
      if ( autoSpeakOn ==   1) {
         statusMsg = "Auto-pronunciation ON.";
      } else {
         statusMsg = "Auto-pronunciation muted.";
      }
      } } else if (___v3252512 == "MODE_DICT") {___v401078: { 
      appMode = Math.round(  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Type to filter entries.";
      } } else if (___v3252512 == "MODE_QUIZ") {___v3177679: { 
      if ( dictCount < 4) {
         statusIsError = Math.round(  1 );
         statusMsg = "Need 4+ entries for Multiple-Choice Quiz.";
      } else {
         appMode = Math.round(  2 );
         statusIsError = Math.round(  0 );
         if ( quizQuestionIdx ==   0) {
            await sub_SetupNewQuizQuestion();
         }
         statusMsg = "Tap the matching translation.";
      }
      } } else if (___v3252512 == "MODE_SPELL") {___v7999122: { 
      appMode = Math.round(  3 );
      statusIsError = Math.round(  0 );
      if ( quizQuestionIdx ==   0) {
         await sub_SetupNewQuizQuestion();
      }
      statusMsg = "Type translation or tap HINT.";
      } } else if (___v3252512 == "MODE_ADD") {___v956058: { 
      appMode = Math.round(  4 );
      statusIsError = Math.round(  0 );
      statusMsg = "Add SPAN top, ENG term below. SYNC entry.";
      } } else if (___v3252512 == "GH_CONFIG") {___v9196457: { 
      var isWeb = 0;  /* INTEGER */ 
      isWeb = Math.round(  0 );
      //-------- BEGIN JS native code block --------
        isWeb = 1;
        if (window.GitHubSync) { window.GitHubSync.Configure(); }
        else { alert("github_sync.js is not loaded!"); }
//-------- END JS native code block --------
      if ( isWeb ==   0) {
         statusIsError = Math.round(  0 );
         statusMsg = "GitHub Sync active when in QBJS Web mode.";
      }
      } } else if (___v3252512 == "ADD_CHAR") {___v5016642: { 
      searchQuery =  searchQuery +  param;
      await sub_ApplySearchFilter();
      } } else if (___v3252512 == "BKSP_SEARCH") {___v306940: { 
      if ((QB.func_Len(  searchQuery))  > 0) {
         searchQuery = (QB.func_Left(  searchQuery,   (QB.func_Len(  searchQuery))  -  1));
         await sub_ApplySearchFilter();
      }
      } } else if (___v3252512 == "CLEAR_SEARCH") {___v3058483: { 
      searchQuery = "";
      await sub_ApplySearchFilter();
      } } else if (___v3252512 == "SCROLL_UP") {___v8311545: { 
      if ( scrollOffset > 0) {
         scrollOffset = Math.round(  scrollOffset -  1 );
      }
      } } else if (___v3252512 == "SCROLL_DOWN") {___v3904288: { 
      if ( scrollOffset +  LIST_ROWS < filteredCount) {
         scrollOffset = Math.round(  scrollOffset +  1 );
      }
      } } else if (___v3252512 == "TOGGLE_DIR") {___v7445271: { 
      quizDirection = Math.round(  3 -  quizDirection );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      } } else if (___v3252512 == "TOGGLE_POOL") {___v2739682: { 
      if ( missedOnlyMode ==   0) {
         mCount = Math.round( await func_CountMissedWords() );
         if ( mCount ==   0) {
            statusIsError = Math.round(  1 );
            statusMsg = "No missed words right now!";
         } else {
            missedOnlyMode = Math.round(  1 );
            lastQuestionIdx = Math.round(  0 );
            await sub_SetupNewQuizQuestion();
         }
      } else {
         missedOnlyMode = Math.round(  0 );
         await sub_SetupNewQuizQuestion();
      }
      } } else if (___v3252512 == "RESET_STATS") {___v8479375: { 
      var ___v2261405 = 0; ___l8266521: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2261405++;   if (___v2261405 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(dict, [ i]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ i]).value .missed = Math.round(  0 );
      } 
      missedOnlyMode = Math.round(  0 );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SaveStudyStats(  STATS_FILE);
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Spaced-repetition stats reset.";
      } } else if (___v3252512 == "QUIZ_CHOICE") {___v7082784: { 
      if ( quizPickedSlot ==   0) {
         slot = Math.round( (QB.func_Val(  param)) );
         quizPickedSlot = Math.round(  slot );
         quizTotal = Math.round(  quizTotal +  1 );
         if ( slot ==   quizCorrectSlot) {
            quizScore = Math.round(  quizScore +  1 );
            await sub_RecordMasteryResult(  quizQuestionIdx,    1);
            statusIsError = Math.round(  0 );
            statusMsg = "CORRECT! Tap NEXT.";
            if ( autoSpeakOn ==   1) {
               await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
            }
         } else {
            await sub_RecordMasteryResult(  quizQuestionIdx,    0);
            statusIsError = Math.round(  1 );
            statusMsg = "INCORRECT. See Missed Queue.";
            if ( autoSpeakOn ==   1 &  quizDirection ==   2) {
               await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
            }
         }
      }
      } } else if (___v3252512 == "NEXT_Q") {___v1575557: { 
      await sub_AdvanceAfterQuestion();
      } } else if (___v3252512 == "VK_CHAR") {___v3101509: { 
      ch =  param;
      if ( spellShiftOn ==   1) {
         ch = (await func_ToSpanishUpper(  ch));
      }
      if ( appMode ==   1) {
         searchQuery =  searchQuery +  ch;
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput +  ch;
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish +  ch;
         } else {
            addEnglish =  addEnglish +  ch;
         }
      }
      if ( spellShiftOn ==   1) {
         spellShiftOn = Math.round(  0 );
      }
      } } else if (___v3252512 == "VK_BKSP") {___v7885835: { 
      if ( appMode ==   1 & (QB.func_Len(  searchQuery))  > 0) {
         searchQuery = (QB.func_Left(  searchQuery,   (QB.func_Len(  searchQuery))  -  1));
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0 & (QB.func_Len(  spellInput))  > 0) {
         spellInput = (QB.func_Left(  spellInput,   (QB.func_Len(  spellInput))  -  1));
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1 & (QB.func_Len(  addSpanish))  > 0) {
            addSpanish = (QB.func_Left(  addSpanish,   (QB.func_Len(  addSpanish))  -  1));
         } else if ( addActiveField ==   2 & (QB.func_Len(  addEnglish))  > 0) {
            addEnglish = (QB.func_Left(  addEnglish,   (QB.func_Len(  addEnglish))  -  1));
         }
      }
      } } else if (___v3252512 == "VK_CLEAR") {___v2321309: { 
      if ( appMode ==   1) {
         searchQuery = "";
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput = "";
      } else if ( appMode ==   4) {
         addSpanish = "";
         addEnglish = "";
         addActiveField = Math.round(  1 );
      }
      } } else if (___v3252512 == "VK_SHIFT") {___v2024530: { 
      spellShiftOn = Math.round(  1 -  spellShiftOn );
      } } else if (___v3252512 == "VK_SPACE") {___v5760937: { 
      if ( appMode ==   1) {
         searchQuery =  searchQuery + " ";
         await sub_ApplySearchFilter();
      } else if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput + " ";
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish + " ";
         } else {
            addEnglish =  addEnglish + " ";
         }
      }
      } } else if (___v3252512 == "VK_SWITCH") {___v388508: { 
      addActiveField = Math.round(  3 -  addActiveField );
      } } else if (___v3252512 == "VK_HINT") {___v5870420: { 
      if ( spellChecked ==   0) {
         await sub_ShowSpellingHint();
      }
      } } else if (___v3252512 == "VK_SUBMIT") {___v705811: { 
      if ( spellChecked ==   0) {
         await sub_GradeSpellingAnswer();
      } else {
         await sub_AdvanceAfterQuestion();
      }
      } } else if (___v3252512 == "SAVE_NEW_WORD") {___v4231256: { 
      await sub_SaveNewDictionaryEntry();
      } } else if (___v3252512 == "SPEAK_WORD") {___v3935072: { 
      if ( appMode ==   1 &  selectedEntry > 0) {
         await sub_SpeakSpanish( QB.arrayValue(dict, [ selectedEntry]).value .spanish);
      } else if (( appMode ==   2 |  appMode ==   3)  &  quizQuestionIdx > 0) {
         await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
      }
    }  } } 
}
async function sub_SaveNewDictionaryEntry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var sClean = '';  /* STRING */ var eClean = '';  /* STRING */ 
   var sUtf8 = '';  /* STRING */ var eUtf8 = '';  /* STRING */ 
   sClean = (await func_ToCp437( (QB.func__Trim(  addSpanish))));
   eClean = (await func_ToCp437( (QB.func__Trim(  addEnglish))));
   if ((QB.func_Len(  sClean))  ==   0 | (QB.func_Len(  eClean))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter Spanish and English terms.";
      return;
   }
   if ( dictCount >=  MAX_ENTRIES) {
      statusIsError = Math.round(  1 );
      statusMsg = "Dictionary limit ("  + (QB.func__Trim( (QB.func_Str(  MAX_ENTRIES))))  + ") reached.";
      return;
   }
   dictCount = Math.round(  dictCount +  1 );
   QB.arrayValue(dict, [ dictCount]).value .spanish =  sClean;
   QB.arrayValue(dict, [ dictCount]).value .english =  eClean;
   QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
   QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
   await sub_SaveFullDictionaryCSV();
   sUtf8 = (await func_Cp437ToUtf8(  sClean));
   eUtf8 = (await func_Cp437ToUtf8(  eClean));
   //-------- BEGIN JS native code block --------
        if (window.GitHubSync) { await window.GitHubSync.PushCSV(sUtf8, eUtf8); }
        else { alert("github_sync.js is not loaded!"); }
//-------- END JS native code block --------
   await sub_ApplySearchFilter();
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   statusIsError = Math.round(  0 );
   statusMsg = "SAVED & SYNCING (#"  + (QB.func__Trim( (QB.func_Str(  dictCount))))  + "): "  +  sClean + " -> "  +  eClean;
}
async function sub_ShowSpellingHint() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var targetAns = '';  /* STRING */ var masked = '';  /* STRING */ var c = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ var targetLen = 0;  /* INTEGER */ 
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   targetLen = Math.round( (QB.func_Len(  targetAns)) );
   if ( targetLen ==   0) {
      return;
   }
   if ( spellHintsUsed < targetLen) {
      spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      var ___v1360244 = 0; ___l858168: while ( spellHintsUsed < targetLen & (QB.func_Mid(  targetAns,    spellHintsUsed,    1))  ==  " ") { if (QB.halted()) { return; }___v1360244++;   if (___v1360244 % 100 == 0) { await QB.autoLimit(); }
         spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      }
   }
   if ((QB.func_Len(  spellInput))  ==   0 &  spellHintsUsed >=  1) {
      spellInput = (QB.func_Left(  targetAns,    1));
   }
   masked = "";
   var ___v8443131 = 0; ___l7914930: for ( i=  1; (1 > 0) ? ( i <=  targetLen) : ( i >=  targetLen);  i+=1) { if (QB.halted()) { return; } ___v8443131++;   if (___v8443131 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  targetAns,    i,    1));
      if ( i <=  spellHintsUsed |  c ==  " " ) {
         masked =  masked +  c;
      } else {
         masked =  masked + "_";
      }
   } 
   statusIsError = Math.round(  0 );
   statusMsg = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + "/"  + (QB.func__Trim( (QB.func_Str(  targetLen))))  + "): "  +  masked;
}
async function sub_AdvanceAfterQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( missedOnlyMode ==   1 & await func_CountMissedWords() ==   0) {
      missedOnlyMode = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Missed words cleared! Now All-Words mode.";
   } else {
      await sub_SetupNewQuizQuestion();
   }
}
async function sub_RecordMasteryResult(idx/*LONG*/,isCorrect/*INTEGER*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); isCorrect = Math.round(isCorrect); 
/* implicit variables: */ 
   if ( isCorrect ==   1) {
      if (QB.arrayValue(dict, [ idx]).value .weight > 1) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight -  1 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  0 );
   } else {
      QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight +  4 );
      if (QB.arrayValue(dict, [ idx]).value .weight > 20) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round(  20 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  1 );
   }
   await sub_SaveStudyStats(  STATS_FILE);
}
async function sub_GradeSpellingAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userAns = '';  /* STRING */ var targetAns = '';  /* STRING */ 
   var userLower = '';  /* STRING */ var targetLower = '';  /* STRING */ 
   userAns = (QB.func__Trim(  spellInput));
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   if ((QB.func_Len(  userAns))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Type (or tap HINT) first.";
      return;
   }
   spellChecked = Math.round(  1 );
   quizTotal = Math.round(  quizTotal +  1 );
   if ( autoSpeakOn ==   1) {
      await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
   }
   userLower = (await func_ToSpanishLower(  userAns));
   targetLower = (await func_ToSpanishLower(  targetAns));
   if ( userLower ==   targetLower) {
      spellWasCorrect = Math.round(  1 );
      quizScore = Math.round(  quizScore +  1 );
      await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
      await sub_RecordMasteryResult(  quizQuestionIdx,    1);
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT MATCH! Tap NEXT.";
   } else {
      spellWasCorrect = Math.round(  0 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    0);
      statusIsError = Math.round(  1 );
      if ((await func_StripAccentsLower(  userLower))  ==  (await func_StripAccentsLower(  targetLower)) ) {
         statusMsg =  targetAns + " <-ACCENTS";
      } else {
         statusMsg =  targetAns;
      }
   }
}
async function sub_InitOrLoadDictionary() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var lineNum = 0;  /* LONG */ 
   var rawLine = '';  /* STRING */ var sVal = '';  /* STRING */ var eVal = '';  /* STRING */ 
   var p = 0;  /* INTEGER */ var inQuotes = 0;  /* INTEGER */ var splitPos = 0;  /* INTEGER */ 
   var ch = '';  /* STRING */ 
   //-------- BEGIN JS native code block --------
        console.log("Checkpoint 1: Starting InitOrLoadDictionary");
//-------- END JS native code block --------
   dictCount = Math.round(  0 );
   if ((await QB.func__FileExists(  CSV_FILE)) ) {
      ff = Math.round( QB.func_FreeFile() );
      await QB.sub_Open(CSV_FILE, QB.INPUT, ff);
      lineNum = Math.round(  0 );
      var ___v9496251 = 0; ___l3156745: while (~(QB.func_EOF(  ff))  &  dictCount < MAX_ENTRIES) { if (QB.halted()) { return; }___v9496251++;   if (___v9496251 % 100 == 0) { await QB.autoLimit(); }
         var ___v911692 = new Array(1); await QB.sub_LineInputFromFile(ff, ___v911692);  rawLine = ___v911692[0]; 
         lineNum = Math.round(  lineNum +  1 );
         rawLine = (QB.func__Trim(  rawLine));
         if ((QB.func_Right(  rawLine,    1))  ==  (QB.func_Chr(  13)) ) {
            rawLine = (QB.func_Left(  rawLine,   (QB.func_Len(  rawLine))  -  1));
         }
         if ((QB.func_Len(  rawLine))  > 0) {
            inQuotes = Math.round(  0 );
            splitPos = Math.round(  0 );
            var ___v913734 = 0; ___l9738491: for ( p=  1; (1 > 0) ? ( p <= (QB.func_Len(  rawLine))) : ( p >= (QB.func_Len(  rawLine)));  p+=1) { if (QB.halted()) { return; } ___v913734++;   if (___v913734 % 100 == 0) { await QB.autoLimit(); }
               ch = (QB.func_Mid(  rawLine,    p,    1));
               if ( ch ==  (QB.func_Chr(  34)) ) {
                  inQuotes = Math.round(  1 -  inQuotes );
               } else if ( ch ==  ","  &  inQuotes ==   0) {
                  splitPos = Math.round(  p );
                  break ___l9738491;
               }
            } 
            if ( splitPos > 0) {
               sVal = (QB.func__Trim( (QB.func_Left(  rawLine,    splitPos -  1))));
               eVal = (QB.func__Trim( (QB.func_Mid(  rawLine,    splitPos +  1))));
               if ((QB.func_Left(  sVal,    1))  ==  (QB.func_Chr(  34))  & (QB.func_Right(  sVal,    1))  ==  (QB.func_Chr(  34))  & (QB.func_Len(  sVal))  >=  2) {
                  sVal = (QB.func_Mid(  sVal,    2,   (QB.func_Len(  sVal))  -  2));
               }
               if ((QB.func_Left(  eVal,    1))  ==  (QB.func_Chr(  34))  & (QB.func_Right(  eVal,    1))  ==  (QB.func_Chr(  34))  & (QB.func_Len(  eVal))  >=  2) {
                  eVal = (QB.func_Mid(  eVal,    2,   (QB.func_Len(  eVal))  -  2));
               }
               if ( lineNum ==   1 & (QB.func_UCase(  sVal))  ==  "SPANISH"  & (QB.func_UCase(  eVal))  ==  "ENGLISH" ) {
               } else if ((QB.func_Len(  sVal))  > 0 & (QB.func_Len(  eVal))  > 0) {
                  dictCount = Math.round(  dictCount +  1 );
                  QB.arrayValue(dict, [ dictCount]).value .spanish = (await func_ToCp437(  sVal));
                  QB.arrayValue(dict, [ dictCount]).value .english = (await func_ToCp437(  eVal));
                  QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
                  QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
               }
            }
         }
      }
      QB.sub_Close(ff);
   }
   if ( dictCount ==   0) {
      QB.sub_Restore('STARTERDICTDATA');
      var ___v7799788 = 0; ___l3796085: do { if (QB.halted()) { return; }___v7799788++;   if (___v7799788 % 100 == 0) { await QB.autoLimit(); }
         var ___v2211409 = new Array( 2); QB.sub_Read(___v2211409);  sVal = ___v2211409[ 0];  eVal = ___v2211409[ 1]; 
         if ( sVal ==  "END_DATA" ) {
            break ___l3796085;
         }
         if ( dictCount < MAX_ENTRIES) {
            dictCount = Math.round(  dictCount +  1 );
            QB.arrayValue(dict, [ dictCount]).value .spanish = (await func_ToCp437(  sVal));
            QB.arrayValue(dict, [ dictCount]).value .english = (await func_ToCp437(  eVal));
            QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
            QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
         }
      } while ((1));
      await sub_SaveFullDictionaryCSV();
      statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " starter entries into offline storage.";
   } else {
      statusMsg = "Loaded"  + (QB.func_Str(  dictCount))  + " entries from offline/synced storage.";
   }
   //-------- BEGIN JS native code block --------
        console.log("Checkpoint 2: Loaded entries =", dictCount);
//-------- END JS native code block --------
}
async function sub_SaveFullDictionaryCSV() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.OUTPUT, ff);
   await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + "Spanish"  + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + "English"  + (QB.func_Chr(  34))]);
   var ___v22074 = 0; ___l6583359: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v22074++;   if (___v22074 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .english + (QB.func_Chr(  34))]);
   } 
   QB.sub_Close(ff);
}
async function sub_LoadStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var wVal = 0;  /* INTEGER */ var mVal = 0;  /* INTEGER */ 
   if (~(await QB.func__FileExists(  filename))  |  dictCount ==   0) {
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.INPUT, ff);
   var ___v3972847 = 0; ___l1917232: while (~(QB.func_EOF(  ff))) { if (QB.halted()) { return; }___v3972847++;   if (___v3972847 % 100 == 0) { await QB.autoLimit(); }
      var ___v1457734 = new Array( 3); await QB.sub_InputFromFile(ff, ___v1457734);    sVal = ___v1457734[ 0];    wVal = QB.toInteger(___v1457734[ 1]);    mVal = QB.toInteger(___v1457734[ 2]); 
      var ___v6143051 = 0; ___l7422875: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6143051++;   if (___v6143051 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(dict, [ i]).value .spanish ==   sVal) {
            if ( wVal >=  1 &  wVal <=  20) {
               QB.arrayValue(dict, [ i]).value .weight = Math.round(  wVal );
            }
            if ( mVal ==   0 |  mVal ==   1) {
               QB.arrayValue(dict, [ i]).value .missed = Math.round(  mVal );
            }
            break ___l7422875;
         }
      } 
   }
   QB.sub_Close(ff);
}
async function sub_SaveStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.OUTPUT, ff);
   var ___v2698113 = 0; ___l4510722: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2698113++;   if (___v2698113 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .weight !=   3 | QB.arrayValue(dict, [ i]).value .missed !=   0) {
         await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .weight))))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .missed))))]);
      }
   } 
   QB.sub_Close(ff);
}
async function func_CountMissedWords() {
if (QB.halted()) { return; }; 
var CountMissedWords = null;
/* implicit variables: */ 
   var i = 0;  /* LONG */ var c = 0;  /* LONG */ 
   c = Math.round(  0 );
   var ___v6178539 = 0; ___l7639724: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6178539++;   if (___v6178539 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .missed ==   1) {
         c = Math.round(  c +  1 );
      }
   } 
   CountMissedWords = Math.round(  c );
return CountMissedWords;
}
async function sub_ApplySearchFilter() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ 
   var qLower = '';  /* STRING */ var sLower = '';  /* STRING */ var eLower = '';  /* STRING */ 
   filteredCount = Math.round(  0 );
   totalMatches = Math.round(  0 );
   scrollOffset = Math.round(  0 );
   qLower = (await func_ToSpanishLower( (QB.func__Trim(  searchQuery))));
   var ___v2866144 = 0; ___l4846151: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2866144++;   if (___v2866144 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Len(  qLower))  ==   0) {
         totalMatches = Math.round(  totalMatches +  1 );
         if ( filteredCount < MAX_SEARCH_RESULTS) {
            filteredCount = Math.round(  filteredCount +  1 );
            QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
         }
      } else {
         sLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .spanish));
         eLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .english));
         if ((QB.func_InStr(  sLower,    qLower))  > 0 | (QB.func_InStr(  eLower,    qLower))  > 0) {
            totalMatches = Math.round(  totalMatches +  1 );
            if ( filteredCount < MAX_SEARCH_RESULTS) {
               filteredCount = Math.round(  filteredCount +  1 );
               QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
            }
         }
      }
   } 
   if ( filteredCount > 0) {
      selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ 1]).value );
   } else {
      selectedEntry = Math.round(  0 );
   }
}
async function sub_SetupNewQuizQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ var j = 0;  /* INTEGER */ var candidate = 0;  /* LONG */ var duplicate = 0;  /* INTEGER */ 
   var totalWeight = 0;  /* LONG */ var roll = 0;  /* LONG */ var running = 0;  /* LONG */ var mCount = 0;  /* LONG */ 
   statusMsg = "                                        ";
   QB.sub__PrintString( 32 ,   70,   (QB.func_Left(  statusMsg,    84)));
   if ( dictCount < 1) {
      return;
   }
   quizPickedSlot = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   statusIsError = Math.round(  0 );
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1 &  mCount ==   0) {
      missedOnlyMode = Math.round(  0 );
   }
   totalWeight = Math.round(  0 );
   var ___v6328507 = 0; ___l6112684: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v6328507++;   if (___v6328507 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            totalWeight = Math.round(  totalWeight + QB.arrayValue(dict, [ i]).value .weight );
         }
      }
   } 
   roll = Math.round( (QB.func_Int( QB.func_Rnd() *  totalWeight))  +  1 );
   running = Math.round(  0 );
   quizQuestionIdx = Math.round(  1 );
   var ___v1955110 = 0; ___l189705: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v1955110++;   if (___v1955110 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            running = Math.round(  running + QB.arrayValue(dict, [ i]).value .weight );
            if ( roll <=  running) {
               quizQuestionIdx = Math.round(  i );
               break ___l189705;
            }
         }
      }
   } 
   lastQuestionIdx = Math.round(  quizQuestionIdx );
   if ( dictCount >=  4) {
      quizCorrectSlot = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      QB.arrayValue(quizChoices, [ quizCorrectSlot]).value = Math.round(  quizQuestionIdx );
      var ___v7782529 = 0; ___l5986897: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v7782529++;   if (___v7782529 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   quizCorrectSlot) {
            var ___v1921191 = 0; ___l5097659: do { if (QB.halted()) { return; }___v1921191++;   if (___v1921191 % 100 == 0) { await QB.autoLimit(); }
               candidate = Math.round( (QB.func_Int( QB.func_Rnd() *  dictCount))  +  1 );
               duplicate = Math.round(  0 );
               if ( candidate ==   quizQuestionIdx) {
                  duplicate = Math.round(  1 );
               }
               var ___v9396196 = 0; ___l4518832: for ( j=  1; (1 > 0) ? ( j <=  i -  1) : ( j >=  i -  1);  j+=1) { if (QB.halted()) { return; } ___v9396196++;   if (___v9396196 % 100 == 0) { await QB.autoLimit(); }
                  if (QB.arrayValue(quizChoices, [ j]).value  ==   candidate) {
                     duplicate = Math.round(  1 );
                  }
               } 
            } while (( duplicate ==   1))
            QB.arrayValue(quizChoices, [ i]).value = Math.round(  candidate );
         }
      } 
   }
   if ( autoSpeakOn ==   1 &  appMode ==   2 &  quizDirection ==   1 &  quizQuestionIdx > 0) {
      await sub_SpeakSpanish( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish);
   }
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var x = 0;  /* INTEGER */ 
   var y = 0;  /* INTEGER */ 
   var btnBg = 0;  /* _UNSIGNED LONG */ var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  0 ,   0, false,  735 ,   40,   (QB.func__RGB32(  15,    56,    129)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  15,    76,    129)));
   QB.sub__PrintString( 12 ,   8,   "TERMS:"  + (QB.func__Trim( (QB.func_Str(  dictCount)))));
   await sub_RegisterBtn(  405,    10,    65,    28,   "DICT" ,   "MODE_DICT" ,   "");
   await sub_RegisterBtn(  470,    10,    65,    28,   "QUIZ" ,   "MODE_QUIZ" ,   "");
   await sub_RegisterBtn(  535,    10,    65,    28,   "SPELL" ,   "MODE_SPELL" ,   "");
   await sub_RegisterBtn(  600,    10,    65,    28,   "+ADD" ,   "MODE_ADD" ,   "");
   await sub_RegisterBtn(  665,    10,    75,    28,   "GITHUB" ,   "GH_CONFIG" ,   "");
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  145,    35,    35)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  32,    38,    50)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    215,    100)) );
   }
   QB.sub_Line(false,  20 ,   42, false,  920 ,   65,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   42, false,  920 ,   65,   (QB.func__RGB32(  80,    84,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   x = Math.round(  22 );
   y = Math.round(  50 );
   if ( appMode > 1) {
      x = Math.round(  12 );
   }
   if ( appMode > 1) {
      y = Math.round(  22 );
   }
   if ( appMode ==   3) {
      y = Math.round(  350 );
   }
   QB.sub__PrintString( x ,   y,   (QB.func_Left(  statusMsg,    100)));
   ___v3714702: { var ___v1128240 =  appMode; 
      if (___v1128240 ==  1) {___v1982538: { 
      await sub_DrawDictionaryMode();
      } } else if (___v1128240 ==  2) {___v972365: { 
      await sub_DrawQuizMode();
      } } else if (___v1128240 ==  3) {___v6997879: { 
      await sub_DrawSpellingMode();
      } } else if (___v1128240 ==  4) {___v6811351: { 
      await sub_DrawAddWordMode();
    }  } } 
   var textX = 0;  /* INTEGER */ 
   var ___v9042407 = 0; ___l3075889: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v9042407++;   if (___v9042407 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetButtonColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    145,    165)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      if (QB.arrayValue(btns, [ i]).value .action ==  "QUIZ_CHOICE" ) {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  10 );
      } else {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  8 - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      }
      QB.sub__PrintString( textX ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   (QB.func_Left( QB.arrayValue(btns, [ i]).value .label,    QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  12)  ) / QB.func_Cint(   8)))));
   } 
}
async function sub_DrawDictionaryMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var r = 0;  /* INTEGER */ var idx = 0;  /* LONG */ var rowY = 0;  /* INTEGER */ 
   var rowBg = 0;  /* _UNSIGNED LONG */ 
   await sub_DrawVirtualKeyboard(  0);
   QB.sub_Color( (QB.func__RGB32(  190,    215,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  450 ,   42, false,  735 ,   63,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  450 ,   42, false,  735 ,   63,   (QB.func__RGB32(  80,    200,    120)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ((QB.func_Len(  searchQuery))  ==   0) {
      QB.sub__PrintString( 465 ,   45,   "[Type]");
   } else {
      QB.sub__PrintString( 459 ,   45,    searchQuery + "_");
   }
   QB.sub_Color( (QB.func__RGB32(  160,    180,    205)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 12 ,   25,   "Hits"  + (QB.func_Str(  totalMatches))  + "/"  + (QB.func_Str(  dictCount)));
   await sub_RegisterBtn(  210,    10,    55,    28,   "BKSP" ,   "BKSP_SEARCH" ,   "");
   await sub_RegisterBtn(  260,    10,    55,    28,   "CLEAR" ,   "CLEAR_SEARCH" ,   "");
   await sub_RegisterBtn(  315,    10,    40,    28,   "UP" ,   "SCROLL_UP" ,   "");
   await sub_RegisterBtn(  350,    10,    55,    28,   "DOWN" ,   "SCROLL_DOWN" ,   "");
   if ( selectedEntry > 0) {
      await sub_RegisterBtn(  160,    10,    55,    28,   "SPEAK" ,   "SPEAK_WORD" ,   "");
   }
   QB.sub_Line(false,  20 ,   65, false,  920 ,   135,   (QB.func__RGB32(  30,    35,    45)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   65, false,  920 ,   135,   (QB.func__RGB32(  80,    95,    115)) , 'B', undefined);
   var ___v1243488 = 0; ___l1237459: for ( r=  1; (1 > 0) ? ( r <=  LIST_ROWS) : ( r >=  LIST_ROWS);  r+=1) { if (QB.halted()) { return; } ___v1243488++;   if (___v1243488 % 100 == 0) { await QB.autoLimit(); }
      if ( scrollOffset +  r <=  filteredCount) {
         idx = Math.round( QB.arrayValue(filteredIdx, [ scrollOffset +  r]).value );
         rowY = Math.round(  66 + ( r -  1)  *  35 );
         if ( idx ==   selectedEntry) {
            rowBg = Math.round( (QB.func__RGB32(  45,    95,    150)) );
         } else if ( r %  2 ==   0) {
            rowBg = Math.round( (QB.func__RGB32(  35,    41,    53)) );
         } else {
            rowBg = Math.round( (QB.func__RGB32(  30,    35,    45)) );
         }
         QB.sub_Line(false,  21 ,   rowY, false,  919 ,   rowY +  34,    rowBg, 'BF', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    230,    140)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  4,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .spanish,    100)));
         QB.sub_Color( (QB.func__RGB32(  235,    240,    248)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  19,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .english,    100)));
         if (QB.arrayValue(dict, [ idx]).value .missed ==   1) {
            QB.sub_Color( (QB.func__RGB32(  255,    120,    120)) ,    rowBg);
            QB.sub__PrintString( 845 ,   rowY +  4,   "[MISSED]");
         } else if (QB.arrayValue(dict, [ idx]).value .weight ==   1) {
            QB.sub_Color( (QB.func__RGB32(  120,    230,    150)) ,    rowBg);
            QB.sub__PrintString( 835 ,   rowY +  4,   "[MASTERED]");
         }
      }
   } 
}
async function sub_DrawQuizMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var slotY = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var choiceIdx = 0;  /* LONG */ 
   var promptWord = '';  /* STRING */ var choiceText = '';  /* STRING */ var poolLabel = '';  /* STRING */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   90, false,  920 ,   117,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   90, false,  920 ,   117,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   52,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  290,    44,    175,    20,    poolLabel,   "TOGGLE_POOL" ,   "");
   if ( quizDirection ==   1) {
      await sub_RegisterBtn(  465,    44,    175,    20,   "DIR: SPAN -> ENG" ,   "TOGGLE_DIR" ,   "");
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish;
   } else {
      await sub_RegisterBtn(  465,    44,    175,    20,   "DIR: ENG -> SPAN" ,   "TOGGLE_DIR" ,   "");
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
   }
   await sub_RegisterBtn(  640,    44,    100,    20,   "RESET STATS" ,   "RESET_STATS" ,   "");
   await sub_RegisterBtn(  240,    44,    55,    20,   "SPEAK" ,   "SPEAK_WORD" ,   "");
   var autoLbl = '';  /* STRING */ 
   if ( autoSpeakOn ==   1) {
      autoLbl = "AUTO: ON";
   } else {
      autoLbl = "AUTO: OFF";
   }
   await sub_RegisterBtn(  150,    44,    88,    20,    autoLbl,   "TOGGLE_AUTOSPEAK" ,   "");
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   92,   (QB.func_Left(  promptWord,    100)));
   var ___v5147460 = 0; ___l826842: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v5147460++;   if (___v5147460 % 100 == 0) { await QB.autoLimit(); }
      slotY = Math.round(  130 + ( i -  1)  *  35 );
      choiceIdx = Math.round( QB.arrayValue(quizChoices, [ i]).value );
      if ( quizDirection ==   1) {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .english;
      } else {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .spanish;
      }
      await sub_RegisterBtn(  20,    slotY,    920,    22,    choiceText,   "QUIZ_CHOICE" ,   (QB.func__Trim( (QB.func_Str(  i)))));
   } 
   if ( quizPickedSlot > 0) {
      await sub_RegisterBtn(  310,    10,    90,    28,   "NEXT Q" ,   "NEXT_Q" ,   "");
   }
}
async function sub_DrawSpellingMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mCount = 0;  /* LONG */ 
   var poolLabel = '';  /* STRING */ var submitLabel = '';  /* STRING */ var hintLabel = '';  /* STRING */ 
   var boxBorder = 0;  /* _UNSIGNED LONG */ var boxBg = 0;  /* _UNSIGNED LONG */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   90, false,  920 ,   122,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   90, false,  920 ,   122,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   48,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  290,    44,    175,    20,    poolLabel,   "TOGGLE_POOL" ,   "");
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 465 ,   50,   "ENGLISH -> SPANISH");
   await sub_RegisterBtn(  640,    44,    100,    20,   "RESET STATS" ,   "RESET_STATS" ,   "");
   await sub_RegisterBtn(  240,    44,    55,    20,   "SPEAK" ,   "SPEAK_WORD" ,   "");
   var autoLbl = '';  /* STRING */ 
   if ( autoSpeakOn ==   1) {
      autoLbl = "AUTO: ON";
   } else {
      autoLbl = "AUTO: OFF";
   }
   await sub_RegisterBtn(  150,    44,    88,    20,    autoLbl,   "TOGGLE_AUTOSPEAK" ,   "");
   QB.sub_Line(false,  20 ,   75, false,  920 ,   100,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   75, false,  920 ,   100,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   80,   (QB.func_Left( QB.arrayValue(dict, [ quizQuestionIdx]).value .english,    100)));
   if ( spellChecked ==   0) {
      boxBg = Math.round( (QB.func__RGB32(  38,    44,    56)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else if ( spellWasCorrect ==   1) {
      boxBg = Math.round( (QB.func__RGB32(  26,    78,    48)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    220,    120)) );
   } else {
      boxBg = Math.round( (QB.func__RGB32(  92,    34,    34)) );
      boxBorder = Math.round( (QB.func__RGB32(  235,    95,    95)) );
   }
   QB.sub_Line(false,  20 ,   105, false,  920 ,   130,    boxBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   105, false,  920 ,   130,    boxBorder, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    boxBg);
   if ( spellChecked ==   0) {
      QB.sub__PrintString( 28 ,   110,    spellInput + "_");
   } else {
      QB.sub__PrintString( 28 ,   110,    spellInput);
      if ( spellWasCorrect ==   0) {
         QB.sub_Color( (QB.func__RGB32(  140,    255,    160)) ,    boxBg);
         QB.sub__PrintString( 14 ,   22,   "WRONG");
      }
   }
   await sub_DrawVirtualKeyboard(  1);
   if ( spellHintsUsed > 0) {
      hintLabel = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + ")";
   } else {
      hintLabel = "HINT";
   }
   await sub_RegisterBtn(  295,    10,    55,    28,    hintLabel,   "VK_HINT" ,   "");
   if ( spellChecked ==   0) {
      submitLabel = "CHECK";
   } else {
      submitLabel = "NEXT WORD ->";
   }
   await sub_RegisterBtn(  350,    10,    55,    28,    submitLabel,   "VK_SUBMIT" ,   "");
}
async function sub_DrawAddWordMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var b1 = 0;  /* _UNSIGNED LONG */ var b2 = 0;  /* _UNSIGNED LONG */ 
   if ( addActiveField ==   1) {
      b1 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b1 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   if ( addActiveField ==   2) {
      b2 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b2 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   QB.sub_Line(false,  20 ,   40, false,  920 ,   65,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   40, false,  920 ,   65,    b1, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   1) {
      QB.sub__PrintString( 32 ,   45,    addSpanish + "_");
   } else {
      QB.sub__PrintString( 32 ,   45,    addSpanish);
   }
   QB.sub_Line(false,  20 ,   70, false,  920 ,   95,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   70, false,  920 ,   95,    b2, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   2) {
      QB.sub__PrintString( 32 ,   75,    addEnglish + "_");
   } else {
      QB.sub__PrintString( 32 ,   75,    addEnglish);
   }
   await sub_DrawVirtualKeyboard(  1);
   await sub_RegisterBtn(  355,    10,    52,    28,   "SYNC" ,   "SAVE_NEW_WORD" ,   "");
}
async function sub_DrawVirtualKeyboard(includeSwitch/*INTEGER*/) {
if (QB.halted()) { return; }; includeSwitch = Math.round(includeSwitch); 
/* implicit variables: */ 
   var col = 0;  /* INTEGER */ var keyLbl = '';  /* STRING */ 
   var r1 = QB.initArray([{l: 1,u: 11}], '');  /* STRING */ var r2 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r3 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r4 = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   QB.arrayValue(r1, [ 1]).value = (QB.func_Chr(  160));
   QB.arrayValue(r1, [ 2]).value = (QB.func_Chr(  130));
   QB.arrayValue(r1, [ 3]).value = (QB.func_Chr(  161));
   QB.arrayValue(r1, [ 4]).value = (QB.func_Chr(  162));
   QB.arrayValue(r1, [ 5]).value = (QB.func_Chr(  163));
   QB.arrayValue(r1, [ 6]).value = (QB.func_Chr(  129));
   QB.arrayValue(r1, [ 7]).value = (QB.func_Chr(  164));
   QB.arrayValue(r1, [ 8]).value = (QB.func_Chr(  168));
   QB.arrayValue(r1, [ 9]).value = (QB.func_Chr(  173));
   QB.arrayValue(r1, [ 10]).value = "-";
   QB.arrayValue(r1, [ 11]).value = "'";
   var ___v2131352 = 0; ___l7348568: for ( col=  1; (1 > 0) ? ( col <=  11) : ( col >=  11);  col+=1) { if (QB.halted()) { return; } ___v2131352++;   if (___v2131352 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r1, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    135,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r1, [ col]).value);
   } 
   QB.arrayValue(r2, [ 1]).value = "q";
   QB.arrayValue(r2, [ 2]).value = "w";
   QB.arrayValue(r2, [ 3]).value = "e";
   QB.arrayValue(r2, [ 4]).value = "r";
   QB.arrayValue(r2, [ 5]).value = "t";
   QB.arrayValue(r2, [ 6]).value = "y";
   QB.arrayValue(r2, [ 7]).value = "u";
   QB.arrayValue(r2, [ 8]).value = "i";
   QB.arrayValue(r2, [ 9]).value = "o";
   QB.arrayValue(r2, [ 10]).value = "p";
   var ___v6619678 = 0; ___l2999676: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v6619678++;   if (___v6619678 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r2, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    193,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r2, [ col]).value);
   } 
   QB.arrayValue(r3, [ 1]).value = "a";
   QB.arrayValue(r3, [ 2]).value = "s";
   QB.arrayValue(r3, [ 3]).value = "d";
   QB.arrayValue(r3, [ 4]).value = "f";
   QB.arrayValue(r3, [ 5]).value = "g";
   QB.arrayValue(r3, [ 6]).value = "h";
   QB.arrayValue(r3, [ 7]).value = "j";
   QB.arrayValue(r3, [ 8]).value = "k";
   QB.arrayValue(r3, [ 9]).value = "l";
   QB.arrayValue(r3, [ 10]).value = (QB.func_Chr(  164));
   var ___v6714322 = 0; ___l1459746: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v6714322++;   if (___v6714322 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r3, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  60,    251,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r3, [ col]).value);
   } 
   QB.arrayValue(r4, [ 1]).value = "z";
   QB.arrayValue(r4, [ 2]).value = "x";
   QB.arrayValue(r4, [ 3]).value = "c";
   QB.arrayValue(r4, [ 4]).value = "v";
   QB.arrayValue(r4, [ 5]).value = "b";
   QB.arrayValue(r4, [ 6]).value = "n";
   QB.arrayValue(r4, [ 7]).value = "m";
   QB.arrayValue(r4, [ 8]).value = ",";
   QB.arrayValue(r4, [ 9]).value = ".";
   var ___v9863480 = 0; ___l1001254: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v9863480++;   if (___v9863480 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r4, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  80 + ( col -  1)  *  60,    309,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r4, [ col]).value);
   } 
   await sub_RegisterBtn(  680,    135,    65,    40,   "BKSP" ,   "VK_BKSP" ,   "");
   await sub_RegisterBtn(  680,    193,    65,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   if ( includeSwitch ==   1) {
      await sub_RegisterBtn(  680,    251,    65,    40,   "NEXT" ,   "VK_SWITCH" ,   "");
   } else {
      await sub_RegisterBtn(  680,    251,    65,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   }
   await sub_RegisterBtn(  680,    309,    65,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   await sub_RegisterBtn(  20,    309,    60,    40,   "SHIFT" ,   "VK_SHIFT" ,   "");
   await sub_RegisterBtn(  621,    193,    50,    40,   "(" ,   "VK_CHAR" ,   "(");
   await sub_RegisterBtn(  621,    251,    50,    40,   ")" ,   "VK_CHAR" ,   ")");
   await sub_RegisterBtn(  621,    309,    50,    40,   "/" ,   "VK_CHAR" ,   "/");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetButtonColor(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
var GetButtonColor = null;
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ 
   ___v3882169: { var ___v2482736 =  act; 
      if (___v2482736 == "TOGGLE_AUTOSPEAK") {___v1287264: { 
      if ( autoSpeakOn ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  60,    70,    88)) );
      }
      } } else if (___v2482736 == "MODE_DICT") {___v6136799: { 
      if ( appMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v2482736 == "MODE_QUIZ") {___v4768734: { 
      if ( appMode ==   2) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v2482736 == "MODE_SPELL") {___v6206304: { 
      if ( appMode ==   3) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v2482736 == "MODE_ADD") {___v9268471: { 
      if ( appMode ==   4) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v2482736 == "GH_CONFIG") {___v9832337: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  95,    65,    155)) );
      } } else if (___v2482736 == "TOGGLE_POOL") {___v3264639: { 
      if ( missedOnlyMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  195,    105,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      }
      } } else if (___v2482736 == "TOGGLE_DIR"  || ___v2482736 ==   "VK_SWITCH") {___v4471030: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } } else if (___v2482736 == "BKSP_SEARCH"  || ___v2482736 ==   "CLEAR_SEARCH"  || ___v2482736 ==   "RESET_STATS"  || ___v2482736 ==   "VK_BKSP"  || ___v2482736 ==   "VK_CLEAR") {___v5716971: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } } else if (___v2482736 == "VK_HINT") {___v9258810: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  175,    115,    25)) );
      } } else if (___v2482736 == "VK_SHIFT") {___v1169305: { 
      if ( spellShiftOn ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  215,    140,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  60,    70,    88)) );
      }
      } } else if (___v2482736 == "VK_SUBMIT"  || ___v2482736 ==   "NEXT_Q"  || ___v2482736 ==   "SAVE_NEW_WORD") {___v4704787: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } } else if (___v2482736 == "QUIZ_CHOICE") {___v5672437: { 
      slot = Math.round( (QB.func_Val(  param)) );
      if ( quizPickedSlot ==   0) {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    60,    74)) );
      } else if ( slot ==   quizCorrectSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    145,    74)) );
      } else if ( slot ==   quizPickedSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  165,    48,    48)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  42,    48,    60)) );
      }
      } } else { ___v9922197: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  55,    65,    82)) );
    }  } } 
return GetButtonColor;
}
async function func_ToSpanishUpper(ch/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishUpper = null;
/* implicit variables: */ 
   ___v7711410: { var ___v89786 =  ch; 
      if (___v89786 == "á"  || ___v89786 ==   (QB.func_Chr(  160))) {___v9848369: { 
      ToSpanishUpper = (QB.func_Chr(  181));
      } } else if (___v89786 == "é"  || ___v89786 ==   (QB.func_Chr(  130))) {___v306998: { 
      ToSpanishUpper = (QB.func_Chr(  144));
      } } else if (___v89786 == "í"  || ___v89786 ==   (QB.func_Chr(  161))) {___v2697592: { 
      ToSpanishUpper = (QB.func_Chr(  214));
      } } else if (___v89786 == "ó"  || ___v89786 ==   (QB.func_Chr(  162))) {___v1101372: { 
      ToSpanishUpper = (QB.func_Chr(  224));
      } } else if (___v89786 == "ú"  || ___v89786 ==   (QB.func_Chr(  163))) {___v8538347: { 
      ToSpanishUpper = (QB.func_Chr(  233));
      } } else if (___v89786 == "ü"  || ___v89786 ==   (QB.func_Chr(  129))) {___v157474: { 
      ToSpanishUpper = (QB.func_Chr(  154));
      } } else if (___v89786 == "ñ"  || ___v89786 ==   (QB.func_Chr(  164))) {___v7884934: { 
      ToSpanishUpper = (QB.func_Chr(  165));
      } } else { ___v3823037: { 
      ToSpanishUpper = (QB.func_UCase(  ch));
    }  } } 
return ToSpanishUpper;
}
async function func_ToSpanishLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v1258903 = 0; ___l8022279: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v1258903++;   if (___v1258903 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v3193910: { var ___v8420978 =  c; 
         if (___v8420978 == "Á"  || ___v8420978 ==   (QB.func_Chr(  181))) {___v9472648: { 
         outStr =  outStr + (QB.func_Chr(  160));
         } } else if (___v8420978 == "É"  || ___v8420978 ==   (QB.func_Chr(  144))) {___v718830: { 
         outStr =  outStr + (QB.func_Chr(  130));
         } } else if (___v8420978 == "Í"  || ___v8420978 ==   (QB.func_Chr(  214))) {___v1108091: { 
         outStr =  outStr + (QB.func_Chr(  161));
         } } else if (___v8420978 == "Ó"  || ___v8420978 ==   (QB.func_Chr(  224))) {___v4431886: { 
         outStr =  outStr + (QB.func_Chr(  162));
         } } else if (___v8420978 == "Ú"  || ___v8420978 ==   (QB.func_Chr(  233))) {___v360769: { 
         outStr =  outStr + (QB.func_Chr(  163));
         } } else if (___v8420978 == "Ü"  || ___v8420978 ==   (QB.func_Chr(  154))) {___v6748314: { 
         outStr =  outStr + (QB.func_Chr(  129));
         } } else if (___v8420978 == "Ñ"  || ___v8420978 ==   (QB.func_Chr(  165))) {___v9438095: { 
         outStr =  outStr + (QB.func_Chr(  164));
         } } else { ___v2686502: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   ToSpanishLower =  outStr;
return ToSpanishLower;
}
async function func_StripAccentsLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var StripAccentsLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v6943181 = 0; ___l8363034: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v6943181++;   if (___v6943181 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v7570185: { var ___v8748515 =  c; 
         if (___v8748515 == "á"  || ___v8748515 ==   "Á"  || ___v8748515 ==   (QB.func_Chr(  160))  || ___v8748515 ==   (QB.func_Chr(  181))) {___v7767161: { 
         outStr =  outStr + "a";
         } } else if (___v8748515 == "é"  || ___v8748515 ==   "É"  || ___v8748515 ==   (QB.func_Chr(  130))  || ___v8748515 ==   (QB.func_Chr(  144))) {___v9065271: { 
         outStr =  outStr + "e";
         } } else if (___v8748515 == "í"  || ___v8748515 ==   "Í"  || ___v8748515 ==   (QB.func_Chr(  161))  || ___v8748515 ==   (QB.func_Chr(  214))) {___v3878827: { 
         outStr =  outStr + "i";
         } } else if (___v8748515 == "ó"  || ___v8748515 ==   "Ó"  || ___v8748515 ==   (QB.func_Chr(  162))  || ___v8748515 ==   (QB.func_Chr(  224))) {___v189502: { 
         outStr =  outStr + "o";
         } } else if (___v8748515 == "ú"  || ___v8748515 ==   "Ú"  || ___v8748515 ==   "ü"  || ___v8748515 ==   "Ü"  || ___v8748515 ==   (QB.func_Chr(  163))  || ___v8748515 ==   (QB.func_Chr(  233))  || ___v8748515 ==   (QB.func_Chr(  129))  || ___v8748515 ==   (QB.func_Chr(  154))) {___v8378450: { 
         outStr =  outStr + "u";
         } } else if (___v8748515 == "ñ"  || ___v8748515 ==   "Ñ"  || ___v8748515 ==   (QB.func_Chr(  164))  || ___v8748515 ==   (QB.func_Chr(  165))) {___v4323691: { 
         outStr =  outStr + "n";
         } } else if (___v8748515 == "¿"  || ___v8748515 ==   "¡"  || ___v8748515 ==   "?"  || ___v8748515 ==   "!"  || ___v8748515 ==   (QB.func_Chr(  168))  || ___v8748515 ==   (QB.func_Chr(  173))) {___v9326713: { 
         } } else { ___v2676410: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   StripAccentsLower =  outStr;
return StripAccentsLower;
}
async function sub_SpeakSpanish(rawText/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var cleanText = '';  /* STRING */ 
   cleanText = (await func_Cp437ToUtf8( (QB.func__Trim(  rawText))));
   if ((QB.func_Len(  cleanText))  ==   0) {
      return;
   }
   //-------- BEGIN JS native code block --------
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(cleanText);
            utter.lang = "es-ES";
            utter.rate = 0.9;
            const voices = window.speechSynthesis.getVoices();
            const esVoice = voices.find(v => v.lang.startsWith("es"));
            if (esVoice) utter.voice = esVoice;
            window.speechSynthesis.speak(utter);
        }
//-------- END JS native code block --------
}
async function func_ToCp437(s/*STRING*/) {
if (QB.halted()) { return; }; 
var ToCp437 = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        return s;
//-------- END JS native code block --------
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var b1 = 0;  /* INTEGER */ var b2 = 0;  /* INTEGER */ 
   outStr = "";
   i = Math.round(  1 );
   var ___v3156062 = 0; ___l6926025: while ( i <= (QB.func_Len(  s))) { if (QB.halted()) { return; }___v3156062++;   if (___v3156062 % 100 == 0) { await QB.autoLimit(); }
      b1 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      if ( b1 ==   195 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v219509: { var ___v1904306 =  b2; 
            if (___v1904306 ==  161) {___v969092: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v1904306 ==  169) {___v3509772: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v1904306 ==  173) {___v5894444: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v1904306 ==  179) {___v5595288: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v1904306 ==  186) {___v5303181: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v1904306 ==  188) {___v1623226: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v1904306 ==  177) {___v706916: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v1904306 ==  129) {___v6199376: { 
            outStr =  outStr + "A";
            } } else if (___v1904306 ==  137) {___v866405: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v1904306 ==  141) {___v5307091: { 
            outStr =  outStr + "I";
            } } else if (___v1904306 ==  147) {___v1034715: { 
            outStr =  outStr + "O";
            } } else if (___v1904306 ==  154) {___v3577794: { 
            outStr =  outStr + "U";
            } } else if (___v1904306 ==  156) {___v6145700: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v1904306 ==  145) {___v9725552: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else { ___v9510288: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else if ( b1 ==   194 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v1083084: { var ___v5458204 =  b2; 
            if (___v5458204 ==  191) {___v5677560: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v5458204 ==  161) {___v1861784: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v281157: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else {
         ___v378080: { var ___v3481902 =  b1; 
            if (___v3481902 ==  225) {___v4569306: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v3481902 ==  233) {___v4231345: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v3481902 ==  237) {___v7913076: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v3481902 ==  243) {___v739344: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v3481902 ==  250) {___v5021160: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v3481902 ==  252) {___v768852: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v3481902 ==  241) {___v7121357: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v3481902 ==  193) {___v9152098: { 
            outStr =  outStr + "A";
            } } else if (___v3481902 ==  201) {___v4170103: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v3481902 ==  205) {___v2660400: { 
            outStr =  outStr + "I";
            } } else if (___v3481902 ==  211) {___v5931574: { 
            outStr =  outStr + "O";
            } } else if (___v3481902 ==  218) {___v1766856: { 
            outStr =  outStr + "U";
            } } else if (___v3481902 ==  220) {___v1689599: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v3481902 ==  209) {___v6510605: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else if (___v3481902 ==  191) {___v7654885: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v3481902 ==  161) {___v9275146: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v3630061: { 
            outStr =  outStr + (QB.func_Chr(  b1));
          }  } } 
         i = Math.round(  i +  1 );
      }
   }
   ToCp437 =  outStr;
return ToCp437;
}
async function func_Cp437ToUtf8(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Cp437ToUtf8 = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        return s;
//-------- END JS native code block --------
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var c = 0;  /* INTEGER */ 
   outStr = "";
   var ___v2995025 = 0; ___l9793221: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  s))) : ( i >= (QB.func_Len(  s)));  i+=1) { if (QB.halted()) { return; } ___v2995025++;   if (___v2995025 % 100 == 0) { await QB.autoLimit(); }
      c = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      ___v2575109: { var ___v190762 =  c; 
         if (___v190762 ==  160) {___v382394: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  161));
         } } else if (___v190762 ==  130) {___v1454557: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  169));
         } } else if (___v190762 ==  161) {___v6631013: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  173));
         } } else if (___v190762 ==  162) {___v297813: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  179));
         } } else if (___v190762 ==  163) {___v8583910: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  186));
         } } else if (___v190762 ==  129) {___v5241123: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  188));
         } } else if (___v190762 ==  164) {___v2597974: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  177));
         } } else if (___v190762 ==  144) {___v2916949: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  137));
         } } else if (___v190762 ==  154) {___v1666445: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  156));
         } } else if (___v190762 ==  165) {___v5673693: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  145));
         } } else if (___v190762 ==  168) {___v4759737: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  191));
         } } else if (___v190762 ==  173) {___v8553243: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  161));
         } } else { ___v892817: { 
         outStr =  outStr + (QB.func_Chr(  c));
       }  } } 
   } 
   Cp437ToUtf8 =  outStr;
return Cp437ToUtf8;
}

}