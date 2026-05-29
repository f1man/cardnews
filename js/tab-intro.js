    function renderIntroSlide() {
      const container = document.getElementById('live-intro-render');
      if (!container) return;

      const slide = introSlides[activeIntroIndex];
      const formattedText = (slide.text || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
      const formattedSub = (slide.sub || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');

      let titleColorClass = "text-white";
      let subColorClass = "text-[#cbb5a1]";
      let metaColorClass = "text-[#8e7a68]";
      let accentBorderClass = "border-[#cbb5a1]/25";

      if (activeTheme === 'cream') {
        titleColorClass = "text-[#2e2520]";
        subColorClass = "text-[#6b5e56]";
        metaColorClass = "text-[#a0938b]";
        accentBorderClass = "border-[#bfa38f]/30";
      } else if (activeTheme === 'modern') {
        titleColorClass = "text-white";
        subColorClass = "text-gray-400";
        metaColorClass = "text-gray-500";
        accentBorderClass = "border-gray-800";
      }

      container.innerHTML = `
        <div class="slide-render-container theme-${activeTheme} w-full h-full relative overflow-hidden" style="width: 1080px; height: 1080px; background-color: ${activeTheme === 'cream' ? '#f6f4f0' : (activeTheme === 'modern' ? '#0d0e10' : '#1c1815')};">
          <img class="slide-bg-magazine" src="${slide.image}" crossorigin="anonymous">
          <div class="slide-grain-overlay"></div>
          
          <!-- Inner Editorial Border Frame -->
          <div class="absolute inset-8 border pointer-events-none z-10 ${
            activeTheme === 'cream' 
              ? 'border-[#8e7a68]/20' 
              : (activeTheme === 'modern' ? 'border-gray-800/40' : 'border-[#cbb5a1]/15')
          }"></div>
          
          <div class="slide-content-layer flex flex-col justify-between p-16 h-full text-center relative z-20">
            <div class="flex justify-between items-center text-[16px] font-sans-kr ${metaColorClass} border-b ${accentBorderClass} pb-4">
              <span class="tracking-[0.2em] font-bold">KJ KAKEHASHI</span>
              <span class="font-light">BRAND SLIDE</span>
            </div>
            <div class="my-auto flex flex-col items-center gap-6">
              <h2 class="text-[52px] font-bold font-serif-kr tracking-tight leading-[1.3] text-glow ${titleColorClass}">
                ${formattedText || '한일교류 아카이브'}
              </h2>
              <div class="w-16 h-[2px] bg-[#ef4444]/60 my-2"></div>
              <p class="text-[22px] font-sans-jp font-light tracking-widest leading-relaxed ${subColorClass}">
                ${formattedSub || '架け橋'}
              </p>
              ${activeIntroIndex === 2 ? `
                <!-- Contact Details Block -->
                <div class="mt-8 bg-[#231d1a]/40 border ${accentBorderClass} px-8 py-3.5 rounded-xl flex items-center gap-3.5 text-[16px] font-bold text-[#ef4444] justify-center shadow-lg">
                  <i data-lucide="instagram" class="w-5 h-5"></i>
                  <span>@kj.kakehasi</span>
                  <span class="text-white/20">|</span>
                  <span class="text-white/70 font-sans-kr font-medium">한일교류 아카이브</span>
                </div>

                <!-- Hashtags Block -->
                <div class="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-xl text-[14px] font-sans font-light tracking-wide ${metaColorClass} opacity-85 justify-center">
                  <span>#一人旅</span>
                  <span>#旅の出会い</span>
                  <span>#旅行の思い出</span>
                  <span>#韓国で友達作り</span>
                  <span>#韓国留学</span>
                  <span>#韓国旅行中</span>
                  <span>#韓国好き女子</span>
                  <span>#日韓カップル</span>
                  <span>#日韓交流</span>
                  <span>#KJカケハシ</span>
                  <span>#KJ카케하시</span>
                </div>
              ` : ''}
            </div>
            <div class="flex justify-between items-center border-t ${accentBorderClass} pt-4 text-[15px] font-sans-kr ${metaColorClass}">
              <span>혼자가 아니었던 하루</span>
              <span>${(activeIntroIndex + 1).toString().padStart(2, '0')} / ${introSlides.length.toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      `;

      adjustIntroPreviewScale();
      lucide.createIcons();

      const indicator = document.getElementById('intro-slide-indicator');
      if (indicator) {
        indicator.innerText = `${(activeIntroIndex + 1).toString().padStart(2, '0')} / ${introSlides.length.toString().padStart(2, '0')}`;
      }
    }

        function setIntroView(view) {
      activeIntroView = view;
      const writeView = document.getElementById('intro-write-view');
      const listView = document.getElementById('intro-list-view');
      const btnEdit = document.getElementById('btn-intro-view-edit');
      const btnList = document.getElementById('btn-intro-view-list');

      if (view === 'edit') {
        writeView.classList.remove('hidden');
        listView.classList.add('hidden');
        btnEdit.className = "px-4 py-1.5 rounded-md font-medium bg-[#ef4444] text-white transition-all";
        btnList.className = "px-4 py-1.5 rounded-md font-medium text-[var(--app-text-sub)] hover:text-[var(--app-text-main)] transition-all";
      } else {
        writeView.classList.add('hidden');
        listView.classList.remove('hidden');
        btnEdit.className = "px-4 py-1.5 rounded-md font-medium text-[var(--app-text-sub)] hover:text-[var(--app-text-main)] transition-all";
        btnList.className = "px-4 py-1.5 rounded-md font-medium bg-[#ef4444] text-white transition-all";
        renderIntroArchiveList();
      }
      lucide.createIcons();
    }

    function loadActiveIntroIntoEditor() {
      const slide = introSlides[activeIntroIndex];
      document.getElementById('edit-intro-main').value = slide.text || '';
      document.getElementById('edit-intro-sub').value = slide.sub || '';
      document.getElementById('edit-intro-img-url').value = slide.image || '';
    }

    function handleIntroFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const base64Url = e.target.result;
        updateActiveIntroImage(base64Url);
        document.getElementById('edit-intro-img-url').value = base64Url;
      };
      reader.readAsDataURL(file);
    }

    function loadRandomIntroImage() {
      const images = AESTHETIC_PRESETS;
      const rand = images[Math.floor(Math.random() * images.length)];
      document.getElementById('edit-intro-img-url').value = rand;
      updateActiveIntroImage(rand);
    }

    function prevIntroSlide() {
      activeIntroIndex = (activeIntroIndex - 1 + introSlides.length) % introSlides.length;
      loadActiveIntroIntoEditor();
      renderIntroSlide();
    }

    function nextIntroSlide() {
      activeIntroIndex = (activeIntroIndex + 1) % introSlides.length;
      loadActiveIntroIntoEditor();
      renderIntroSlide();
    }

    function saveIntroBackup() {
      introBackupState = JSON.parse(JSON.stringify(introSlides));
      const btnUndo = document.getElementById('btn-intro-undo');
      if (btnUndo) btnUndo.classList.remove('hidden');
    }

    function undoIntroLastAction() {
      if (!introBackupState) return;
      const current = JSON.parse(JSON.stringify(introSlides));
      introSlides = introBackupState;
      introBackupState = current;
      loadActiveIntroIntoEditor();
      renderIntroSlide();
      showToast("소개 편집 내용이 되돌려졌습니다.");
    }

    function loadIntroPreset() {
      saveIntroBackup();
      introSlides = [
        {
          text: "혼자 여행 왔지만\n혼자가 아니었던 하루.",
          sub: "一人旅だったけれど、一人ではなかった一日。",
          image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200&auto=format&fit=crop"
        },
        {
          text: "한국 여행이 끝나도\n우리의 인연은 끝나지 않는다.",
          sub: "韓国旅行が終わっても、私たちの絆は終わらない。",
          image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=1200&auto=format&fit=crop"
        },
        {
          text: "사람과 사람을 잇는\n작은 다리, KJ카케하시.",
          sub: "人と人を繋ぐ小さな架け橋、KJカケハシ。",
          image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop"
        }
      ];
      activeIntroIndex = 0;
      loadActiveIntroIntoEditor();
      renderIntroSlide();
      showToast("소개 샘플 슬라이드를 불러왔습니다.");
    }

    function saveIntroToArchive() {
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_intro_archive')) || [];
      } catch (e) {
        archive = [];
      }
      const title = `소개 카드뉴스 세트 (${new Date().toLocaleDateString()})`;
      const item = {
        id: 'intro_' + Date.now(),
        title: title,
        updatedAt: new Date().toISOString(),
        slides: JSON.parse(JSON.stringify(introSlides))
      };
      archive.unshift(item);
      localStorage.setItem('kj_intro_archive', JSON.stringify(archive));
      renderIntroArchiveList(); // Refresh list immediately!
      showToast("브랜드 소개 카드뉴스가 보관함에 저장되었습니다.");
    }

    function renderIntroArchiveList() {
      const container = document.getElementById('intro-archive-list');
      if (!container) return;
      container.innerHTML = '';
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_intro_archive')) || [];
      } catch (e) {
        archive = [];
      }
      if (archive.length === 0) {
        container.innerHTML = `
          <div class="flex flex-col items-center justify-center py-16 text-center text-[var(--app-text-muted)] border border-dashed border-[var(--app-panel-border)] rounded-xl bg-[var(--app-panel-bg)]/30 p-8 w-full">
            <i data-lucide="folder-open" class="w-12 h-12 mb-3 text-[var(--app-text-muted)]/50"></i>
            <p class="text-sm font-semibold">보관함에 저장된 세트가 없습니다.</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }
      archive.forEach(item => {
        const card = document.createElement('div');
        card.className = "bg-[var(--app-panel-bg)] border border-[var(--app-panel-border)] rounded-xl p-4 flex gap-4 items-center justify-between w-full transition-all hover:border-[#ef4444]/40";
        const savedDate = new Date(item.updatedAt).toLocaleString('ko-KR');
        card.innerHTML = `
          <div class="flex items-center gap-4 flex-grow min-w-0">
            <div class="w-16 h-16 rounded-lg overflow-hidden border border-[var(--app-input-border)] flex-shrink-0">
              <img src="${item.slides[0].image}" class="w-full h-full object-cover" crossorigin="anonymous">
            </div>
            <div class="flex flex-col text-left min-w-0">
              <h4 class="text-sm font-bold text-[var(--app-text-main)] truncate">${item.title}</h4>
              <span class="text-[10px] text-[var(--app-text-muted)]">${savedDate}</span>
            </div>
          </div>
          <div class="flex gap-1.5 flex-shrink-0">
            <button onclick="loadIntroFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-[#ef4444]/10 hover:bg-[#ef4444] text-[#ef4444] hover:text-white rounded-lg text-xs font-semibold border border-[#ef4444]/20 transition-all active:scale-95">보기</button>
            <button onclick="deleteIntroFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-red-50/50 hover:bg-red-500 text-red-500 hover:text-white rounded-lg text-xs font-semibold border border-red-200/50 transition-all active:scale-95">삭제</button>
          </div>
        `;
        container.appendChild(card);
      });
      lucide.createIcons();
    }

    function loadIntroFromArchive(id) {
      saveIntroBackup();
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_intro_archive')) || [];
      } catch (e) {
        archive = [];
      }
      const item = archive.find(i => i.id === id);
      if (!item) return;
      introSlides = JSON.parse(JSON.stringify(item.slides));
      activeIntroIndex = 0;
      loadActiveIntroIntoEditor();
      renderIntroSlide();
      setIntroView('edit');
      showToast("보관함에서 소개 데이터를 불러왔습니다.");
    }

    function deleteIntroFromArchive(id) {
      if (!confirm("정말 이 소개 카드뉴스 세트를 삭제하시겠습니까?")) return;
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_intro_archive')) || [];
      } catch (e) {
        archive = [];
      }
      archive = archive.filter(i => i.id !== id);
      localStorage.setItem('kj_intro_archive', JSON.stringify(archive));
      renderIntroArchiveList();
      showToast("삭제되었습니다.");
    }

    async function downloadActiveIntro() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "카드 렌더링 중...";
        document.getElementById('loader-subtitle').innerText = "현재 소개 슬라이드를 이미지로 변환 중입니다.";
        loader.classList.remove('hidden');
      }
      const render = document.getElementById('live-intro-render');
      const originalTransform = render.style.transform;
      try {
        render.style.transform = 'none';
        await new Promise(resolve => setTimeout(resolve, 50));

        const dataUrl = await htmlToImage.toPng(render, {
          width: 1080,
          height: 1080,
          pixelRatio: 1.5,
          cacheBust: true,
          skipFonts: true
        });
        const link = document.createElement('a');
        link.download = `KJ_Intro_Slide_${activeIntroIndex + 1}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error(err);
        alert("이미지 저장 실패: " + err.message);
      } finally {
        render.style.transform = originalTransform;
        if (loader) loader.classList.add('hidden');
      }
    }

    async function downloadIntroZip() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "ZIP 패키지 생성 중...";
        document.getElementById('loader-subtitle').innerText = "모든 소개 카드를 이미지로 변환하고 있습니다.";
        loader.classList.remove('hidden');
      }
      try {
        const zip = new JSZip();
        const exportContainer = document.createElement('div');
        exportContainer.style.position = 'absolute';
        exportContainer.style.left = '-9999px';
        exportContainer.style.top = '-9999px';
        exportContainer.style.width = '1080px';
        exportContainer.style.height = '1080px';
        document.body.appendChild(exportContainer);

        for (let i = 0; i < introSlides.length; i++) {
          if (loader) {
            document.getElementById('loader-subtitle').innerText = `${i + 1} / ${introSlides.length} 번 슬라이드 변환 중...`;
          }

          const slide = introSlides[i];
          const formattedText = (slide.text || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
          const formattedSub = (slide.sub || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');

          let titleColorClass = "text-white";
          let subColorClass = "text-[#cbb5a1]";
          let metaColorClass = "text-[#8e7a68]";
          let accentBorderClass = "border-[#cbb5a1]/25";

          if (activeTheme === 'cream') {
            titleColorClass = "text-[#2e2520]";
            subColorClass = "text-[#6b5e56]";
            metaColorClass = "text-[#a0938b]";
            accentBorderClass = "border-[#bfa38f]/30";
          } else if (activeTheme === 'modern') {
            titleColorClass = "text-white";
            subColorClass = "text-gray-400";
            metaColorClass = "text-gray-500";
            accentBorderClass = "border-gray-800";
          }

          exportContainer.innerHTML = `
            <div class="slide-render-container theme-${activeTheme} w-full h-full relative overflow-hidden" style="width: 1080px; height: 1080px; background-color: ${activeTheme === 'cream' ? '#f6f4f0' : (activeTheme === 'modern' ? '#0d0e10' : '#1c1815')};">
              <img class="slide-bg-magazine" src="${slide.image}" crossorigin="anonymous">
              <div class="slide-grain-overlay"></div>
              
              <!-- Inner Editorial Border Frame -->
              <div class="absolute inset-8 border pointer-events-none z-10 ${
                activeTheme === 'cream' 
                  ? 'border-[#8e7a68]/20' 
                  : (activeTheme === 'modern' ? 'border-gray-800/40' : 'border-[#cbb5a1]/15')
              }"></div>
              
              <div class="slide-content-layer flex flex-col justify-between p-16 h-full text-center">
                <div class="flex justify-between items-center text-[16px] font-sans-kr ${metaColorClass} border-b ${accentBorderClass} pb-4">
                  <span class="tracking-[0.2em] font-bold">KJ KAKEHASHI</span>
                  <span class="font-light">BRAND SLIDE</span>
                </div>
                <div class="my-auto flex flex-col items-center gap-6">
                  <h2 class="text-[52px] font-bold font-serif-kr tracking-tight leading-[1.3] text-glow ${titleColorClass}">
                    ${formattedText || '한일교류 아카이브'}
                  </h2>
                  <div class="w-16 h-[2px] bg-[#ef4444]/60 my-2"></div>
                  <p class="text-[22px] font-sans-jp font-light tracking-widest leading-relaxed ${subColorClass}">
                    ${formattedSub || '架け橋'}
                  </p>
                  ${i === 2 ? `
                    <!-- Contact Details Block -->
                    <div class="mt-8 bg-[#231d1a]/40 border ${accentBorderClass} px-8 py-3.5 rounded-xl flex items-center gap-3.5 text-[16px] font-bold text-[#ef4444] justify-center shadow-lg">
                      <i data-lucide="instagram" class="w-5 h-5"></i>
                      <span>@kj.kakehasi</span>
                      <span class="text-white/20">|</span>
                      <span class="text-white/70 font-sans-kr font-medium">한일교류 아카이브</span>
                    </div>

                    <!-- Hashtags Block -->
                    <div class="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-xl text-[14px] font-sans font-light tracking-wide \${metaColorClass} opacity-85 justify-center">
                      <span>#一人旅</span>
                      <span>#旅の出会い</span>
                      <span>#旅行の思い出</span>
                      <span>#韓国で友達作り</span>
                      <span>#韓国留学</span>
                      <span>#韓国旅行中</span>
                      <span>#韓国好き女子</span>
                      <span>#日韓カップル</span>
                      <span>#日韓交流</span>
                      <span>#KJカケハシ</span>
                      <span>#KJ카케하시</span>
                    </div>
                  ` : ''}
                </div>
                <div class="flex justify-between items-center border-t ${accentBorderClass} pt-4 text-[15px] font-sans-kr ${metaColorClass}">
                  <span>혼자가 아니었던 하루</span>
                  <span>${(i + 1).toString().padStart(2, '0')} / ${introSlides.length.toString().padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          `;

          await new Promise(resolve => setTimeout(resolve, 300));

          const dataUrl = await htmlToImage.toPng(exportContainer.firstElementChild, {
            width: 1080,
            height: 1080,
            pixelRatio: 1.5,
            cacheBust: true,
            skipFonts: true
          });

          const base64Data = dataUrl.replace(/^data:image\/(png|jpg|webp);base64,/, "");
          zip.file(`brand_slide_${(i + 1).toString().padStart(2, '0')}.png`, base64Data, { base64: true });
        }

        document.body.removeChild(exportContainer);
        const blob = await zip.generateAsync({ type: "blob" });
        const link = document.createElement('a');
        link.download = `KJ_Intro_Slides_All.zip`;
        link.href = URL.createObjectURL(blob);
        link.click();
      } catch (err) {
        console.error(err);
        alert("ZIP 압축 변환 중 오류가 발생했습니다: " + err.message);
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    async function generateBrandAI() {
      const apiKey = document.getElementById('gemini-api-key').value.trim();
      const keyword = document.getElementById('intro-ai-keyword').value.trim();

      if (!apiKey) {
        alert("Gemini API Key를 상단 설정에서 먼저 입력해주세요!");
        return;
      }
      if (!keyword) {
        alert("AI 브랜드 카피의 영감이 될 간단한 키워드를 입력해주세요!");
        return;
      }

      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "AI 카피 작성 중...";
        document.getElementById('loader-subtitle').innerText = `키워드 '${keyword}' 바탕으로 감성 문구를 짓고 있습니다.`;
        loader.classList.remove('hidden');
      }

      try {
        const modelName = document.getElementById('gemini-model').value || 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        const responseSchema = {
          type: "OBJECT",
          properties: {
            text: { type: "STRING", description: "Emotional Korean copy. 2 lines max, use \\n for line break." },
            sub: { type: "STRING", description: "Beautiful natural Japanese translation of the Korean copy." },
            category: { type: "STRING", description: "One of: travel, cafe, friendship, sunset, night" }
          },
          required: ["text", "sub", "category"]
        };

        const prompt = `
          키워드 '${keyword}'에 대한 감성적인 한일 교류 브랜딩 카피를 작성해주세요.
          - text는 2줄 이하의 한국어이며, 줄바꿈은 \\n으로 표기합니다.
          - sub는 그에 어울리는 감성적인 일본어 번역문입니다.
          - category는 카피에 어울리는 분위기 카테고리(travel, cafe, friendship, sunset, night) 중 하나를 정확히 골라주세요.
        `;

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: responseSchema,
              temperature: 0.7
            }
          })
        });

        if (!response.ok) {
          throw new Error("API 요청 실패");
        }

        const resData = await response.json();
        const aiResult = JSON.parse(resData.candidates[0].content.parts[0].text);

        saveIntroBackup();

        const slide = introSlides[activeIntroIndex];
        slide.text = aiResult.text;
        slide.sub = aiResult.sub;

        const category = aiResult.category || 'travel';
        const imageList = INTRO_AESTHETIC_CATEGORIES[category] || AESTHETIC_PRESETS;
        slide.image = imageList[Math.floor(Math.random() * imageList.length)];

        loadActiveIntroIntoEditor();
        renderIntroSlide();
        showToast("🎉 AI 브랜드 카피가 정상 생성되었습니다!");
      } catch (err) {
        console.error(err);
        alert("AI 카피 생성 실패: " + err.message);
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    // Expose functions globally
    window.downloadIntroZip = downloadIntroZip;

    // ==========================================
    // TAB 3: 대신가본가게 (Shop Reviews)
    // ==========================================
