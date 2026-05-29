    function parseAttendeesText(text) {
      if (!text) return [];
      return text.split(',').map(name => {
        const cleanName = name.trim();
        if (!cleanName) return null;
        
        let displayName = cleanName;
        let animalSelector = cleanName;
        
        // Match Name(Animal) or Name:Animal
        const parenMatch = cleanName.match(/^([^()]+)\(([^()]+)\)$/);
        const colonMatch = cleanName.match(/^([^:]+):([^:]+)$/);
        
        if (parenMatch) {
          displayName = parenMatch[1].trim();
          animalSelector = parenMatch[2].trim();
        } else if (colonMatch) {
          displayName = colonMatch[1].trim();
          animalSelector = colonMatch[2].trim();
        }
        
        const avatar = getAnimalAvatar(animalSelector, displayName);
        return { name: displayName, avatar: avatar, raw: cleanName };
      }).filter(Boolean);
    }

    function updateScheduleImgPreview(url) {
      const imgPreview = document.getElementById('edit-schedule-img-preview');
      const placeholder = document.getElementById('edit-schedule-img-placeholder');
      if (!imgPreview || !placeholder) return;
      if (url) {
        imgPreview.src = url;
        imgPreview.classList.remove('hidden');
        placeholder.classList.add('hidden');
      } else {
        imgPreview.src = '';
        imgPreview.classList.add('hidden');
        placeholder.classList.remove('hidden');
      }
    }

    function renderActiveMeetupCard() {
      const container = document.getElementById('live-schedule-render');
      if (!container) return;

      const meetup = meetups[activeMeetupIndex];
      if (!meetup) return;

      const ddayClass = meetup.dday.includes('-3') ? 'bg-[#ef4444] text-white' : 'bg-[var(--app-input-bg)] text-[var(--app-text-sub)] border border-[var(--app-input-border)]';
      const formattedDesc = (meetup.desc || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
      const formattedPastReview = (meetup.pastReview || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');

      container.innerHTML = `
        <div class="flex flex-col h-full gap-4 text-left justify-between">
          <div>
            <div class="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)] mb-3">
              <img src="${meetup.vibePhoto || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800'}" class="w-full h-full object-cover" crossorigin="anonymous">
            </div>

            <div class="flex items-center gap-2 mb-2 flex-wrap">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ddayClass}">${meetup.dday || 'D-Day'}</span>
              <span class="text-[11px] text-[var(--app-text-muted)] font-medium flex items-center gap-1 font-sans-kr">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                <span>${meetup.date || '일정 미정'}</span>
              </span>
            </div>

            <h3 class="text-base font-bold font-serif-kr text-[var(--app-text-main)] mb-1">${meetup.title || '한일 교류회'}</h3>
            <p class="text-xs text-[var(--app-text-sub)] font-light leading-relaxed font-sans-kr mb-3">${formattedDesc || '함께 어울려 보아요.'}</p>

            <div class="bg-[var(--app-input-bg)] border border-[var(--app-input-border)] rounded-xl p-3 flex flex-col gap-2 text-xs text-[var(--app-text-sub)] mb-3 font-sans-kr">
              <div class="flex items-center justify-between font-semibold">
                <span class="flex items-center gap-1 text-[var(--app-text-main)]">
                  <i data-lucide="users" class="w-3.5 h-3.5 text-[#ef4444]"></i>
                  <span>신청 인원 현황</span>
                </span>
                <span class="text-[#ef4444]">${meetup.signups || '신청 대기'}</span>
              </div>
              <div class="w-full bg-[var(--app-scrollbar-thumb)] h-1.5 rounded-full overflow-hidden">
                <div class="bg-gradient-to-r from-[#ef4444] to-[#3b82f6] h-full" style="width: ${meetup.dday.includes('-3') ? '100%' : '80%'}"></div>
              </div>
              <div class="flex justify-between items-center text-[10px] text-[var(--app-text-muted)]">
                <span>${meetup.ratio || '비율 조율 중'}</span>
                <span>정원: ${meetup.capacity || '정원 미정'}</span>
              </div>
            </div>

            <div class="flex items-center gap-2 flex-wrap mb-2">
              <span class="text-[10px] text-[var(--app-text-muted)] font-medium font-sans-kr">참가 멤버:</span>
              <div class="flex -space-x-1.5">
                ${(meetup.attendees || []).map(member => `
                  <div class="w-6.5 h-6.5 rounded-full border border-[var(--app-card-bg)] overflow-hidden shadow-sm relative group cursor-pointer" title="${member.name}">
                    <img src="${member.avatar}" class="w-full h-full object-cover" crossorigin="anonymous">
                  </div>
                `).join('')}
                ${(meetup.attendees || []).length === 0 ? `<span class="text-[9px] text-[var(--app-text-muted)]">참석 대기중</span>` : ''}
              </div>
            </div>
          </div>

          <div class="text-[11px] font-serif-kr text-[var(--app-text-muted)] italic border-t border-[var(--app-card-border)] pt-2.5 leading-relaxed">
            "${formattedPastReview || '지난 모임 소감이 없습니다.'}"
          </div>
        </div>
      `;
      lucide.createIcons();
    }

    function setScheduleView(view) {
      activeScheduleView = view;
      const writeView = document.getElementById('schedule-write-view');
      const listView = document.getElementById('schedule-list-view');
      const btnEdit = document.getElementById('btn-schedule-view-edit');
      const btnList = document.getElementById('btn-schedule-view-list');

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
        renderScheduleArchiveList();
      }
      lucide.createIcons();
    }

    function loadActiveMeetupIntoEditor() {
      const meetup = meetups[activeMeetupIndex];
      if (!meetup) return;
      document.getElementById('edit-schedule-title').value = meetup.title || '';
      document.getElementById('edit-schedule-date').value = meetup.date || '';
      document.getElementById('edit-schedule-dday').value = meetup.dday || '';
      document.getElementById('edit-schedule-capacity').value = meetup.capacity || '';
      document.getElementById('edit-schedule-signups').value = meetup.signups || '';
      document.getElementById('edit-schedule-ratio').value = meetup.ratio || '';
      document.getElementById('edit-schedule-desc').value = meetup.desc || '';
      document.getElementById('edit-schedule-img-url').value = meetup.vibePhoto || '';
      document.getElementById('edit-schedule-pastReview').value = meetup.pastReview || '';
      
      updateScheduleImgPreview(meetup.vibePhoto || '');
 
      const names = (meetup.attendees || []).map(a => a.raw || a.name).join(', ');
      document.getElementById('edit-schedule-attendees').value = names;
      renderAvatarPicker();
    }

    function updateActiveScheduleData() {
      const meetup = meetups[activeMeetupIndex];
      if (!meetup) return;
      meetup.title = document.getElementById('edit-schedule-title').value;
      meetup.date = document.getElementById('edit-schedule-date').value;
      meetup.dday = document.getElementById('edit-schedule-dday').value;
      meetup.capacity = document.getElementById('edit-schedule-capacity').value;
      meetup.signups = document.getElementById('edit-schedule-signups').value;
      meetup.ratio = document.getElementById('edit-schedule-ratio').value;
      meetup.desc = document.getElementById('edit-schedule-desc').value;
      meetup.pastReview = document.getElementById('edit-schedule-pastReview').value;

      renderActiveMeetupCard();
      renderMeetups();
    }

    function updateActiveScheduleImgUrl(url) {
      const meetup = meetups[activeMeetupIndex];
      if (!meetup) return;
      meetup.vibePhoto = url;
      updateScheduleImgPreview(url);
      renderActiveMeetupCard();
      renderMeetups();
    }

    function handleScheduleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const base64Url = e.target.result;
        updateActiveScheduleImgUrl(base64Url);
        document.getElementById('edit-schedule-img-url').value = base64Url;
      };
      reader.readAsDataURL(file);
    }

    function updateActiveScheduleAttendees(value) {
      const meetup = meetups[activeMeetupIndex];
      if (!meetup) return;
      meetup.attendees = parseAttendeesText(value);
      renderActiveMeetupCard();
      renderMeetups();
    }

    function saveScheduleBackup() {
      scheduleBackupState = JSON.parse(JSON.stringify(meetups));
      const btnUndo = document.getElementById('btn-schedule-undo');
      if (btnUndo) btnUndo.classList.remove('hidden');
    }

    function undoScheduleLastAction() {
      if (!scheduleBackupState) return;
      const current = JSON.parse(JSON.stringify(meetups));
      meetups = scheduleBackupState;
      scheduleBackupState = current;
      loadActiveMeetupIntoEditor();
      renderActiveMeetupCard();
      renderMeetups();
      showToast("일정 편집 내용이 되돌려졌습니다.");
    }

    function resetScheduleEditor() {
      saveScheduleBackup();
      const meetup = meetups[activeMeetupIndex];
      if (meetup) {
        meetup.title = "";
        meetup.date = "";
        meetup.dday = "";
        meetup.capacity = "";
        meetup.signups = "";
        meetup.ratio = "";
        meetup.desc = "";
        meetup.vibePhoto = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop";
        meetup.pastReview = "";
        meetup.attendees = [];
      }
      loadActiveMeetupIntoEditor();
      renderActiveMeetupCard();
      renderMeetups();
      showToast("리셋되었습니다. (되돌리기 가능)");
    }

    function saveScheduleToArchive() {
      const meetup = meetups[activeMeetupIndex];
      if (!meetup.title) {
        alert("보관할 교류회 일정의 제목을 입력해 주세요!");
        return;
      }
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_meetups_archive')) || [];
      } catch (e) {
        archive = [];
      }
      // Check if entry with same meetup title already exists
      const existingIndex = archive.findIndex(item => item.meetup && item.meetup.title === meetup.title);

      const item = {
        title: `${meetup.title} (${meetup.dday || 'D-Day'})`,
        updatedAt: new Date().toISOString(),
        meetup: JSON.parse(JSON.stringify(meetup))
      };

      if (existingIndex !== -1) {
        // Keep the same id, update meetup and move to top
        item.id = archive[existingIndex].id;
        archive.splice(existingIndex, 1);
        archive.unshift(item);
      } else {
        item.id = 'meetup_' + Date.now();
        archive.unshift(item);
      }

      localStorage.setItem('kj_meetups_archive', JSON.stringify(archive));
      renderScheduleArchiveList(); // Refresh list immediately!
      showToast("일정 정보가 보관함에 저장되었습니다.");
    }

    function renderScheduleArchiveList() {
      const container = document.getElementById('schedule-archive-list');
      if (!container) return;
      container.innerHTML = '';
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_meetups_archive')) || [];
      } catch (e) {
        archive = [];
      }
      if (archive.length === 0) {
        container.innerHTML = `
          <div class="flex flex-col items-center justify-center py-16 text-center text-[var(--app-text-muted)] border border-dashed border-[var(--app-panel-border)] rounded-xl bg-[var(--app-panel-bg)]/30 p-8 w-full">
            <i data-lucide="folder-open" class="w-12 h-12 mb-3 text-[var(--app-text-muted)]/50"></i>
            <p class="text-sm font-semibold">보관함에 저장된 일정이 없습니다.</p>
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
              <img src="${item.meetup.vibePhoto || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800'}" class="w-full h-full object-cover" crossorigin="anonymous">
            </div>
            <div class="flex flex-col text-left min-w-0">
              <h4 class="text-sm font-bold text-[var(--app-text-main)] truncate">${item.title}</h4>
              <span class="text-[10px] text-[var(--app-text-muted)]">${savedDate}</span>
            </div>
          </div>
          <div class="flex gap-1.5 flex-shrink-0">
            <button onclick="loadScheduleFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-[#ef4444]/10 hover:bg-[#ef4444] text-[#ef4444] hover:text-white rounded-lg text-xs font-semibold border border-[#ef4444]/20 transition-all active:scale-95">보기</button>
            <button onclick="deleteScheduleFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-red-50/50 hover:bg-red-500 text-red-500 hover:text-white rounded-lg text-xs font-semibold border border-red-200/50 transition-all active:scale-95">삭제</button>
          </div>
        `;
        container.appendChild(card);
      });
      lucide.createIcons();
    }

    function loadScheduleFromArchive(id) {
      saveScheduleBackup();
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_meetups_archive')) || [];
      } catch (e) {
        archive = [];
      }
      const item = archive.find(i => i.id === id);
      if (!item) return;

      meetups[activeMeetupIndex] = JSON.parse(JSON.stringify(item.meetup));
      loadActiveMeetupIntoEditor();
      renderActiveMeetupCard();
      renderMeetups();
      setScheduleView('edit');
      showToast("보관함에서 일정 데이터를 불러왔습니다.");
    }

    function deleteScheduleFromArchive(id) {
      if (!confirm("정말 이 일정을 삭제하시겠습니까?")) return;
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_meetups_archive')) || [];
      } catch (e) {
        archive = [];
      }
      archive = archive.filter(i => i.id !== id);
      localStorage.setItem('kj_meetups_archive', JSON.stringify(archive));
      renderScheduleArchiveList();
      showToast("삭제되었습니다.");
    }

    // ==========================================
    // PORTAL TABS & MOCK DATA & INTERACTIVE LOGIC (Bottom feed rendering & tab setups)
    // ==========================================

    function renderShopFeed() {
      const container = document.getElementById('shop-feed-grid');
      if (!container) return;

      container.innerHTML = '';
      shopReviews.forEach((shop, index) => {
        const card = document.createElement('div');
        card.className = "bg-[var(--app-card-bg)] border border-[var(--app-card-border)] rounded-2xl p-6 shadow-lg flex flex-col gap-4 text-left cursor-pointer hover:border-[#ef4444]/40 transition-all";
        card.onclick = () => {
          activeShopIndex = index;
          loadActiveShopIntoEditor();
          renderActiveShopCard();
          showToast(`'${shop.name}'가 편집 대상으로 설정되었습니다.`);
        };

        const ratingNum = parseFloat(shop.rating || 5.0);
        let stars = "";
        for (let i = 1; i <= 5; i++) {
          if (ratingNum >= i) stars += "★";
          else stars += "☆";
        }

        card.innerHTML = `
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-[#ef4444] border border-red-500/20 inline-block mb-1.5 font-sans-kr">
                ${shop.requester}의 요청
              </span>
              <h3 class="text-base font-bold font-serif-kr text-[var(--app-text-main)]">${shop.name}</h3>
            </div>
            <div class="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-500/5 px-2 py-1 rounded-lg border border-amber-500/20">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-500"></i>
              <span>${shop.rating}</span>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <div class="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)]">
              <img id="shop-${index}-main-img" src="${shop.images[0] || 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800'}" class="w-full h-full object-cover" crossorigin="anonymous">
            </div>
            <div class="grid grid-cols-5 gap-2">
              ${shop.images.map((img, i) => img ? `
                <div onclick="event.stopPropagation(); swapShopImage(${index}, '${img}')" class="aspect-square rounded-lg overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)] hover:border-[#ef4444] transition-all">
                  <img src="${img}" class="w-full h-full object-cover" crossorigin="anonymous">
                </div>
              ` : '').join('')}
            </div>
          </div>

          <div class="flex flex-col gap-3 text-xs text-[var(--app-text-sub)] border-t border-[var(--app-card-border)] pt-4 leading-relaxed font-sans-kr">
            <div>
              <strong class="text-[var(--app-text-main)] font-semibold block mb-1">💡 분위기</strong>
              <span>${shop.vibe}</span>
            </div>
            <div>
              <strong class="text-[var(--app-text-main)] font-semibold block mb-1">🍴 추천 음식</strong>
              <span>${shop.food}</span>
            </div>
            <div class="bg-[var(--app-panel-bg)] border border-[var(--app-panel-border)] p-4 rounded-xl relative overflow-hidden mt-1">
              <div class="absolute right-0 bottom-0 w-16 h-16 bg-[#ef4444]/5 blur-lg rounded-full"></div>
              <strong class="text-[var(--app-text-main)] font-semibold block mb-1 flex items-center gap-1">
                <i data-lucide="message-square" class="w-3.5 h-3.5 text-[#ef4444]"></i>
                <span>친구가 들려주는 솔직 후기</span>
              </strong>
              <p class="text-[var(--app-text-sub)] font-light leading-relaxed font-serif-kr italic">"${shop.review}"</p>
            </div>
          </div>
        `;
        container.appendChild(card);
      });
      lucide.createIcons();
    }

    function swapShopImage(shopIndex, imgUrl) {
      const mainImg = document.getElementById(`shop-${shopIndex}-main-img`);
      if (mainImg) {
        mainImg.src = imgUrl;
      }
    }

    function renderMeetups() {
      const container = document.getElementById('meetup-schedule-timeline');
      if (!container) return;

      container.innerHTML = '';
      meetups.forEach((meetup, index) => {
        const formattedDesc = (meetup.desc || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
        const formattedPastReview = (meetup.pastReview || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
        const item = document.createElement('div');
        item.className = "bg-[var(--app-card-bg)] border border-[var(--app-card-border)] rounded-2xl p-6 shadow-lg flex flex-col md:flex-row gap-6 relative overflow-hidden text-left cursor-pointer hover:border-[#ef4444]/40 transition-all";
        item.onclick = () => {
          activeMeetupIndex = index;
          loadActiveMeetupIntoEditor();
          renderActiveMeetupCard();
          showToast(`'${meetup.title}'가 편집 대상으로 설정되었습니다.`);
        };

        const ddayClass = meetup.dday.includes('-3') ? 'bg-[#ef4444] text-white' : 'bg-[var(--app-input-bg)] text-[var(--app-text-sub)] border border-[var(--app-input-border)]';

        item.innerHTML = `
          <div class="w-full md:w-[32%] aspect-[16/10] md:aspect-square rounded-xl overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)] flex-shrink-0">
            <img src="${meetup.vibePhoto || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800'}" class="w-full h-full object-cover" crossorigin="anonymous">
          </div>

          <div class="flex-grow flex flex-col justify-between gap-3 text-left">
            <div>
              <div class="flex items-center gap-2 mb-2 flex-wrap">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ddayClass}">${meetup.dday}</span>
                <span class="text-[11px] text-[var(--app-text-muted)] font-medium flex items-center gap-1 font-sans-kr">
                  <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                  <span>${meetup.date}</span>
                </span>
              </div>

              <h3 class="text-base font-bold font-serif-kr text-[var(--app-text-main)] mb-1.5">${meetup.title}</h3>
              <p class="text-xs text-[var(--app-text-sub)] font-light leading-relaxed font-sans-kr mb-3">${formattedDesc}</p>

              <div class="bg-[var(--app-input-bg)] border border-[var(--app-input-border)] rounded-xl p-3 flex flex-col gap-2 text-xs text-[var(--app-text-sub)] mb-3 font-sans-kr">
                <div class="flex items-center justify-between font-semibold">
                  <span class="flex items-center gap-1 text-[var(--app-text-main)]">
                    <i data-lucide="users" class="w-3.5 h-3.5 text-[#ef4444]"></i>
                    <span>신청 인원 현황</span>
                  </span>
                  <span class="text-[#ef4444]">${meetup.signups}</span>
                </div>
                <div class="w-full bg-[var(--app-scrollbar-thumb)] h-1.5 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-[#ef4444] to-[#3b82f6] h-full" style="width: ${meetup.dday.includes('-3') ? '100%' : '83%'}"></div>
                </div>
                <div class="flex justify-between items-center text-[10px] text-[var(--app-text-muted)]">
                  <span>${meetup.ratio}</span>
                  <span>정원: ${meetup.capacity}</span>
                </div>
              </div>

              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[10px] text-[var(--app-text-muted)] font-medium font-sans-kr">참가 멤버 일부 공개:</span>
                <div class="flex -space-x-1.5">
                  ${(meetup.attendees || []).map(member => `
                    <div class="w-6.5 h-6.5 rounded-full border border-[var(--app-card-bg)] overflow-hidden shadow-sm relative group cursor-pointer" title="${member.name}">
                      <img src="${member.avatar}" class="w-full h-full object-cover" crossorigin="anonymous">
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="text-[11px] font-serif-kr text-[var(--app-text-muted)] italic border-t border-[var(--app-card-border)] pt-2.5 leading-relaxed">
              "${formattedPastReview}"
            </div>
          </div>
        `;
        container.appendChild(item);
      });
      lucide.createIcons();
    }

    async function downloadActiveMeetup() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "일정 카드 저장 중...";
        document.getElementById('loader-subtitle').innerText = "교류회 일정 카드를 이미지 파일로 렌더링하고 있습니다.";
        loader.classList.remove('hidden');
      }
      try {
        const render = document.getElementById('schedule-viewport-wrapper');
        const dataUrl = await htmlToImage.toPng(render, {
          pixelRatio: 3,
          cacheBust: true,
          skipFonts: true
        });
        const link = document.createElement('a');
        const meetup = meetups[activeMeetupIndex];
        link.download = `KJ_Meetup_${(meetup.title || 'schedule').replace(/\s+/g, '_')}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error(err);
        alert("이미지 저장 실패: " + err.message);
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    async function downloadScheduleZip() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "ZIP 패키지 생성 중...";
        document.getElementById('loader-subtitle').innerText = "모든 교류회 일정 카드를 이미지로 변환하고 있습니다.";
        loader.classList.remove('hidden');
      }
      const originalIndex = activeMeetupIndex;
      try {
        const zip = new JSZip();
        const render = document.getElementById('schedule-viewport-wrapper');

        for (let i = 0; i < meetups.length; i++) {
          if (loader) {
            document.getElementById('loader-subtitle').innerText = `${i + 1} / ${meetups.length} 번 일정 카드 변환 중...`;
          }

          activeMeetupIndex = i;
          renderActiveMeetupCard();

          await new Promise(resolve => setTimeout(resolve, 350));

          const dataUrl = await htmlToImage.toPng(render, {
            pixelRatio: 3,
            cacheBust: true,
            skipFonts: true
          });

          const base64Data = dataUrl.replace(/^data:image\/(png|jpg|webp);base64,/, "");
          const meetup = meetups[i];
          zip.file(`meetup_schedule_${(i + 1).toString().padStart(2, '0')}_${(meetup.title || 'meetup').replace(/\s+/g, '_')}.png`, base64Data, { base64: true });
        }

        activeMeetupIndex = originalIndex;
        renderActiveMeetupCard();
        loadActiveMeetupIntoEditor();

        const blob = await zip.generateAsync({ type: "blob" });
        const link = document.createElement('a');
        link.download = `KJ_Meetup_Schedules_All.zip`;
        link.href = URL.createObjectURL(blob);
        link.click();
      } catch (err) {
        console.error(err);
        alert("ZIP 압축 변환 중 오류가 발생했습니다: " + err.message);
        activeMeetupIndex = originalIndex;
        renderActiveMeetupCard();
        loadActiveMeetupIntoEditor();
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    // Dynamic Avatar Picker Renderer
    function renderAvatarPicker() {
      const container = document.getElementById('avatar-picker-container');
      if (!container) return;
      
      const animals = [
        { name: "판다", iconSelector: "판다" },
        { name: "여우", iconSelector: "여우" },
        { name: "토끼", iconSelector: "토끼" },
        { name: "곰", iconSelector: "곰" },
        { name: "고양이", iconSelector: "고양이" },
        { name: "개구리", iconSelector: "개구리" },
        { name: "강아지", iconSelector: "강아지" },
        { name: "돼지", iconSelector: "돼지" },
        { name: "코알라", iconSelector: "코알라" },
        { name: "병아리", iconSelector: "병아리" },
        { name: "원숭이", iconSelector: "원숭이" },
        { name: "햄스터", iconSelector: "햄스터" }
      ];
      
      container.innerHTML = '';
      animals.forEach(animal => {
        const btn = document.createElement('button');
        btn.className = "flex items-center gap-1.5 px-2.5 py-1 bg-[var(--app-card-bg)] hover:bg-[#ef4444]/10 border border-[var(--app-input-border)] hover:border-[#ef4444]/30 rounded-lg text-[10px] text-[var(--app-text-sub)] hover:text-[#ef4444] transition-all font-semibold active:scale-95";
        btn.type = "button";
        
        const imgUrl = getAnimalAvatar(animal.iconSelector);
        btn.innerHTML = `
          <img src="${imgUrl}" class="w-3.5 h-3.5 rounded-full object-cover">
          <span>${animal.name}</span>
        `;
        
        btn.onclick = () => {
          const attendeeName = prompt(`'${animal.name}' 캐릭터를 추가할 참가 멤버의 이름을 입력해주세요:`);
          if (attendeeName === null) return;
          
          const cleanName = attendeeName.trim();
          const nameToAppend = cleanName ? `${cleanName}(${animal.name})` : animal.name;
          
          const input = document.getElementById('edit-schedule-attendees');
          if (input) {
            let currentValue = input.value.trim();
            if (currentValue) {
              input.value = currentValue + `, ${nameToAppend}`;
            } else {
              input.value = nameToAppend;
            }
            updateActiveScheduleAttendees(input.value);
            saveScheduleBackup();
          }
        };
        
        container.appendChild(btn);
      });
    }

    // Expose functions globally
    window.downloadScheduleZip = downloadScheduleZip;
