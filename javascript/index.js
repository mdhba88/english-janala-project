const synonymsButtonElement = (arr) => {
  const elementIs = arr.map(
    (el) => `<span class="btn border-none">${el}</span>`
  );
  return elementIs.join(" ");
};

const manageLoading = (status) => {
  if (status == true) {
    document.getElementById("loadingId").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("loadingId").classList.add("hidden");
  }
};

const loadLesson = () => {
  // response
  fetch("https://openapi.programming-hero.com/api/levels/all")
    // promise for given json data
    .then((res) => res.json())
    .then((json) => showingLessonData(json.data));
};

const removeActive = () => {
  const lessonBtnActiveOut = document.querySelectorAll(".lessonBtn");
  lessonBtnActiveOut.forEach((btn) => btn.classList.remove("active"));
};

// lesson click and load word data
const loadLessonWord = (id) => {
  manageLoading(true);
  const wordByLevels = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(wordByLevels)
    .then((res) => res.json())
    .then((jsonData) => {
      removeActive(); //remove all active class
      const lessonBtnActive = document.getElementById(`lessonBtnActive${id}`);
      lessonBtnActive.classList.add("active");
      displayLevelWord(jsonData.data);
    });
};

const loadWordDetail = async (id) => {
  const wordDetailUrl = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(wordDetailUrl);
  const detail = await res.json();
  displayWordDetail(detail.data);
};

// {
//   "status": true,
//   "message": "successfully fetched a word details",
//   "data": {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//       "enthusiastic",
//       "excited",
//       "keen"
//     ],
//     "id": 5
//   }
// }

const displayWordDetail = (wordDetailData) => {
  const wordDetailsContainerGet = document.getElementById(
    "wordDetailsContainer"
  );
  wordDetailsContainerGet.innerHTML = `
    <div>
      <div class="border-2 border-[#1A91FF10] flex flex-col gap-4 p-4 rounded-lg  mb-4">
        <div>
          <h1 class="text-2xl font-bold poppins">${
            wordDetailData.word
          }(<i class="fa-solid fa-microphone-lines"></i>:<span class="bangla-font">${
    wordDetailData.pronunciation
  }</span>)
          </h1>
        </div>
        <div>
          <h2 class="text-lg font-semibold poppins">Meaning</h2>
          <span class="bangla-font text-base opacity-80">${
            wordDetailData.meaning
          }</span>
        </div>
        <div>
          <h2 class="text-lg font-semibold poppins">Example</h2>
          <p class="text-base opacity-80">${wordDetailData.sentence}</p>
        </div>
        <div>
          <h2 class="text-base font-semibold bangla-font mb-1">সমার্থক শব্দ গুলো</h2>
          <div>${synonymsButtonElement(wordDetailData.synonyms)}</div>
        </div>
      </div>
      <div>
        <button class="btn border-none hover:bg-[#1A91FF10] bg-[#3447E0] hover:text-black text-white">Complete learning</button>
      </div>
    </div>
  `;
  document.getElementById("wordModal").showModal();
};

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
      <div
        class="bg-[#F8F8F8] flex flex-col items-center p-10 rounded-xl gap-4 col-span-full"
      >
        <img src="/assets/alert-error.png" alt="">
        <h5 class="text-xs bangla-font text-[#79716B]">
          এই <span class="poppins">Lesson</span> এ এখনো কোন <span class="poppins">Vocabulary</span> যুক্ত করা হয়নি।
        </h5>
        <h2 class="text-3xl bangla-font">
          নেক্সট <span class="poppins">Lesson</span> এ যান।
        </h2>
      </div>
    `;
    manageLoading(false);
    return;
  }

  words.forEach((word) => {
    const wordCard = document.createElement("div");
    wordCard.innerHTML = `
      <div class="bg-white px-10 py-15 rounded-lg shadow-sm h-full flex flex-col gap-4">
        <div class="flex flex-col gap-4 items-center">
          <h2 class="poppins font-bold text-2xl text-center">
          ${word.word ? word.word : "শব্দ পাওয়া যায়নি"}
          </h2>
          <span class="poppins">Meaning /Pronounciation</span>
          <h3 class="bangla-font text-[#18181bb6] text-2xl font-semibold text-center">
            "${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${
      word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায়নি"
    }"
          </h3>
        </div>
        <div class="flex items-center justify-between">
          <button onclick="loadWordDetail(${word.id})"
            class="btn btn-square bg-[#1A91FF10] rounded-lg border-none hover:bg-[#1A91FF80]"
          >
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button
            class="btn btn-square bg-[#1A91FF10] rounded-lg border-none hover:bg-[#1A91FF80]"
          >
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;
    wordContainer.append(wordCard);
  });
  manageLoading(false);
};

const showingLessonData = (lessons) => {
  // 1st step: get the container
  const lessonBtnContainer = document.getElementById("lessonBtnContainer");
  lessonBtnContainer.innerHTML = "";

  // 2nd step: get into every lesson data
  for (let lesson of lessons) {
    // 3rd step: create element
    const createDiv = document.createElement("div");
    createDiv.innerHTML = `
        <button id="lessonBtnActive${lesson.level_no}" onclick="loadLessonWord(${lesson.level_no})" class="btn btn-outline btn-primary lessonBtn">
            <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
        </button>
    `;

    // 4th step: append into container element
    lessonBtnContainer.append(createDiv);
  }
};
loadLesson();
