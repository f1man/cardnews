    function adjustShopPreviewScale() {
      const wrapper = document.getElementById('shop-viewport-wrapper');
      const render = document.getElementById('live-shop-render');
      if (!wrapper || !render) return;
      const wrapperWidth = wrapper.clientWidth;
      const scale = wrapperWidth / 1080;
      render.style.transform = `scale(${scale})`;
    }

    function adjustIntroPreviewScale() {
      const wrapper = document.getElementById('intro-viewport-wrapper');
      const render = document.getElementById('live-intro-render');
      if (!wrapper || !render) return;
      const wrapperWidth = wrapper.clientWidth;
      const scale = wrapperWidth / 1080;
      render.style.transform = `scale(${scale})`;
    }

    function renderActiveShopCard() {
      const container = document.getElementById('live-shop-render');
      if (!container) return;

      const shop = shopReviews[activeShopIndex];
      if (!shop) return;

      const mainImage = shop.images[0] || 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800';
      const formattedReview = (shop.review || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');

      let titleColorClass = "text-white";
      let subColorClass = "text-[#cbb5a1]";
      let metaColorClass = "text-[#8e7a68]";
      let accentBorderClass = "border-[#cbb5a1]/25";
      let contentBg = "bg-[#2e2520]/80";

      if (activeTheme === 'cream') {
        titleColorClass = "text-[#2e2520]";
        subColorClass = "text-[#6b5e56]";
        metaColorClass = "text-[#a0938b]";
        accentBorderClass = "border-[#bfa38f]/30";
        contentBg = "bg-[#f5ebd9]/90";
      } else if (activeTheme === 'modern') {
        titleColorClass = "text-white";
        subColorClass = "text-gray-400";
        metaColorClass = "text-gray-500";
        accentBorderClass = "border-gray-800";
        contentBg = "bg-black/85";
      }

      const ratingNum = parseFloat(shop.rating || 5.0);
      let stars = "";
      for (let i = 1; i <= 5; i++) {
        if (ratingNum >= i) stars += "★";
        else stars += "☆";
      }

      container.innerHTML = `
        <div class="slide-render-container theme-${activeTheme} w-full h-full relative" style="width: 1080px; height: 1080px;">
          <img class="slide-bg-blur" src="${mainImage}" crossorigin="anonymous">
          <div class="slide-bg-gradient"></div>
          <div class="slide-grain-overlay"></div>
          <div class="slide-content-layer flex flex-col justify-between p-16 h-full">
            <div class="flex justify-between items-center text-[16px] font-sans-kr ${metaColorClass} border-b ${accentBorderClass} pb-4">
              <span class="tracking-[0.2em] font-bold text-[#ef4444]">대신가본가게</span>
              <span class="font-light">${shop.requester || '친구'}의 추천 맛집</span>
            </div>
            <div class="my-auto grid grid-cols-12 gap-8 items-center">
              <div class="col-span-6 flex flex-col items-center">
                <div class="w-full aspect-[4/5] photo-frame transform -rotate-1 shadow-2xl relative">
                  <img src="${mainImage}" class="photo-inner-img" crossorigin="anonymous">
                  <div class="absolute bottom-4 right-4 bg-black/60 text-white font-sans text-xs px-2.5 py-1 rounded">
                    ${stars} ${shop.rating || '5.0'}
                  </div>
                </div>
                <div class="grid grid-cols-5 gap-2 mt-4 w-full">
                  ${shop.images.map(img => img ? `
                    <div class="aspect-square rounded-lg overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)]">
                      <img src="${img}" class="w-full h-full object-cover" crossorigin="anonymous">
                    </div>
                  ` : '').join('')}
                </div>
              </div>
              <div class="col-span-6 flex flex-col gap-6 p-6 rounded-2xl ${contentBg} border ${accentBorderClass} backdrop-blur-md shadow-xl text-left">
                <div>
                  <span class="text-[12px] font-bold text-[#ef4444] uppercase tracking-wider block mb-1">RECOMMENDED SHOP</span>
                  <h2 class="text-[32px] font-bold font-serif-kr tracking-tight leading-tight ${titleColorClass}">${shop.name}</h2>
                </div>
                <div class="flex flex-col gap-4 text-[15px] font-sans-kr ${subColorClass} leading-relaxed">
                  <div>
                    <strong class="text-[16px] font-semibold ${titleColorClass} block mb-1">💡 분위기</strong>
                    <span>${shop.vibe || '로컬 감성의 매력적인 공간'}</span>
                  </div>
                  <div>
                    <strong class="text-[16px] font-semibold ${titleColorClass} block mb-1">🍴 추천 음식</strong>
                    <span class="text-[#ef4444] font-semibold">${shop.food || '대표 메뉴'}</span>
                  </div>
                  <div class="border-t ${accentBorderClass} pt-4 mt-2">
                    <strong class="text-[16px] font-semibold ${titleColorClass} block mb-2 flex items-center gap-1.5">
                      <i data-lucide="quote" class="w-4 h-4 text-[#ef4444]"></i>
                      <span>솔직 후기</span>
                    </strong>
                    <p class="font-serif-kr italic leading-relaxed text-[16px]">"${formattedReview || '정말 맛있게 먹었습니다.'}"</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex justify-between items-center border-t ${accentBorderClass} pt-4 text-[15px] font-sans-kr ${metaColorClass}">
              <span>KJ KAKEHASHI 아카이브</span>
              <span>FRIEND'S TASTE</span>
            </div>
          </div>
        </div>
      `;

      adjustShopPreviewScale();
      lucide.createIcons();
    }

    function setShopView(view) {
      activeShopView = view;
      const writeView = document.getElementById('shop-write-view');
      const listView = document.getElementById('shop-list-view');
      const btnEdit = document.getElementById('btn-shop-view-edit');
      const btnList = document.getElementById('btn-shop-view-list');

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
        renderShopArchiveList();
      }
      lucide.createIcons();
    }

    function renderShopPhotoSlots() {
      const container = document.getElementById('shop-photo-editors-container');
      if (!container) return;
      container.innerHTML = '';
      const shop = shopReviews[activeShopIndex];
      for (let i = 0; i < 5; i++) {
        const imgUrl = shop.images[i] || '';
        const slot = document.createElement('div');
        slot.className = "flex flex-col gap-1 items-center";
        slot.innerHTML = `
          <div onclick="document.getElementById('shop-file-${i}').click()" class="w-full aspect-square rounded-lg border-2 border-dashed border-[var(--app-input-border)] hover:border-[#ef4444] cursor-pointer bg-[var(--app-input-bg)] overflow-hidden flex items-center justify-center relative group">
            ${imgUrl ? `<img src="${imgUrl}" class="w-full h-full object-cover">` : `<i data-lucide="plus" class="w-4 h-4 text-[var(--app-text-muted)] group-hover:text-[var(--app-text-main)]"></i>`}
            <input type="file" id="shop-file-${i}" accept="image/*" onchange="handleShopPhotoUpload(event, ${i})" class="hidden">
          </div>
          <input type="text" value="${imgUrl}" oninput="updateShopPhotoUrl(${i}, this.value)" placeholder="URL" class="w-full bg-[var(--app-input-bg)] border border-[var(--app-input-border)] rounded-md px-1.5 py-0.5 text-[9px] text-[var(--app-text-main)] focus:outline-none focus:border-[#ef4444]">
        `;
        container.appendChild(slot);
      }
      lucide.createIcons();
    }

    function loadActiveShopIntoEditor() {
      const shop = shopReviews[activeShopIndex];
      if (!shop) return;
      document.getElementById('edit-shop-name').value = shop.name || '';
      document.getElementById('edit-shop-rating').value = shop.rating || '5.0';
      document.getElementById('edit-shop-requester').value = shop.requester || '';
      document.getElementById('edit-shop-food').value = shop.food || '';
      document.getElementById('edit-shop-vibe').value = shop.vibe || '';
      document.getElementById('edit-shop-review').value = shop.review || '';

      renderShopPhotoSlots();
    }

    function updateActiveShopData() {
      const shop = shopReviews[activeShopIndex];
      if (!shop) return;
      shop.name = document.getElementById('edit-shop-name').value;
      shop.rating = document.getElementById('edit-shop-rating').value;
      shop.requester = document.getElementById('edit-shop-requester').value;
      shop.food = document.getElementById('edit-shop-food').value;
      shop.vibe = document.getElementById('edit-shop-vibe').value;
      shop.review = document.getElementById('edit-shop-review').value;

      renderActiveShopCard();
      renderShopFeed();
    }

    function updateShopPhotoUrl(index, url) {
      const shop = shopReviews[activeShopIndex];
      if (!shop) return;
      if (!shop.images) shop.images = [];
      shop.images[index] = url;
      renderActiveShopCard();
      renderShopPhotoSlots();
    }

    function handleShopPhotoUpload(event, index) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const base64Url = e.target.result;
        const shop = shopReviews[activeShopIndex];
        if (!shop.images) shop.images = [];
        shop.images[index] = base64Url;
        renderActiveShopCard();
        renderShopPhotoSlots();
      };
      reader.readAsDataURL(file);
    }

    function saveShopBackup() {
      shopBackupState = JSON.parse(JSON.stringify(shopReviews));
      const btnUndo = document.getElementById('btn-shop-undo');
      if (btnUndo) btnUndo.classList.remove('hidden');
    }

    function undoShopLastAction() {
      if (!shopBackupState) return;
      const current = JSON.parse(JSON.stringify(shopReviews));
      shopReviews = shopBackupState;
      shopBackupState = current;
      loadActiveShopIntoEditor();
      renderActiveShopCard();
      renderShopFeed();
      showToast("맛집 리뷰 편집 내용이 되돌려졌습니다.");
    }

    function resetShopEditor() {
      saveShopBackup();
      const shop = shopReviews[activeShopIndex];
      if (shop) {
        shop.name = "";
        shop.rating = "5.0";
        shop.requester = "";
        shop.food = "";
        shop.vibe = "";
        shop.review = "";
        shop.images = ["", "", "", "", ""];
      }
      loadActiveShopIntoEditor();
      renderActiveShopCard();
      showToast("리셋되었습니다. (되돌리기 가능)");
    }

    function saveShopToArchive() {
      const shop = shopReviews[activeShopIndex];
      if (!shop.name) {
        alert("보관할 가게의 이름을 작성해 주세요!");
        return;
      }
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_shop_reviews_archive')) || [];
      } catch (e) {
        archive = [];
      }
      const title = `${shop.name} (${shop.requester || '회원'} 추천)`;
      
      // Check if entry with same shop name already exists
      const existingIndex = archive.findIndex(item => item.shop && item.shop.name === shop.name);
      
      const item = {
        title: title,
        updatedAt: new Date().toISOString(),
        shop: JSON.parse(JSON.stringify(shop))
      };

      if (existingIndex !== -1) {
        // Keep the same id, update shop and move to top
        item.id = archive[existingIndex].id;
        archive.splice(existingIndex, 1);
        archive.unshift(item);
      } else {
        item.id = 'shop_' + Date.now();
        archive.unshift(item);
      }

      localStorage.setItem('kj_shop_reviews_archive', JSON.stringify(archive));
      renderShopArchiveList(); // Refresh list immediately!
      showToast("맛집 리뷰 카드가 보관함에 저장되었습니다.");
    }

    function renderShopArchiveList() {
      const container = document.getElementById('shop-archive-list');
      if (!container) return;
      container.innerHTML = '';
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_shop_reviews_archive')) || [];
      } catch (e) {
        archive = [];
      }
      if (archive.length === 0) {
        container.innerHTML = `
          <div class="flex flex-col items-center justify-center py-16 text-center text-[var(--app-text-muted)] border border-dashed border-[var(--app-panel-border)] rounded-xl bg-[var(--app-panel-bg)]/30 p-8 w-full">
            <i data-lucide="folder-open" class="w-12 h-12 mb-3 text-[var(--app-text-muted)]/50"></i>
            <p class="text-sm font-semibold">보관함에 저장된 맛집 리뷰가 없습니다.</p>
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
              <img src="${item.shop.images[0] || 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800'}" class="w-full h-full object-cover" crossorigin="anonymous">
            </div>
            <div class="flex flex-col text-left min-w-0">
              <h4 class="text-sm font-bold text-[var(--app-text-main)] truncate">${item.title}</h4>
              <span class="text-[10px] text-[var(--app-text-muted)]">${savedDate}</span>
            </div>
          </div>
          <div class="flex gap-1.5 flex-shrink-0">
            <button onclick="loadShopFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-[#ef4444]/10 hover:bg-[#ef4444] text-[#ef4444] hover:text-white rounded-lg text-xs font-semibold border border-[#ef4444]/20 transition-all active:scale-95">보기</button>
            <button onclick="deleteShopFromArchive('${item.id}')" class="px-2.5 py-1.5 bg-red-50/50 hover:bg-red-500 text-red-500 hover:text-white rounded-lg text-xs font-semibold border border-red-200/50 transition-all active:scale-95">삭제</button>
          </div>
        `;
        container.appendChild(card);
      });
      lucide.createIcons();
    }

    function loadShopFromArchive(id) {
      saveShopBackup();
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_shop_reviews_archive')) || [];
      } catch (e) {
        archive = [];
      }
      const item = archive.find(i => i.id === id);
      if (!item) return;

      shopReviews[activeShopIndex] = JSON.parse(JSON.stringify(item.shop));
      loadActiveShopIntoEditor();
      renderActiveShopCard();
      renderShopFeed();
      setShopView('edit');
      showToast("보관함에서 맛집 리뷰 데이터를 불러왔습니다.");
    }

    function deleteShopFromArchive(id) {
      if (!confirm("정말 이 맛집 리뷰를 삭제하시겠습니까?")) return;
      let archive = [];
      try {
        archive = JSON.parse(localStorage.getItem('kj_shop_reviews_archive')) || [];
      } catch (e) {
        archive = [];
      }
      archive = archive.filter(i => i.id !== id);
      localStorage.setItem('kj_shop_reviews_archive', JSON.stringify(archive));
      renderShopArchiveList();
      showToast("삭제되었습니다.");
    }

    async function downloadActiveShop() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "리뷰 카드 저장 중...";
        document.getElementById('loader-subtitle').innerText = "맛집 리뷰 카드를 이미지 파일로 렌더링하고 있습니다.";
        loader.classList.remove('hidden');
      }
      const render = document.getElementById('live-shop-render');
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
        const shop = shopReviews[activeShopIndex];
        link.download = `KJ_ShopReview_${(shop.name || 'review').replace(/\s+/g, '_')}.png`;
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

    async function downloadShopZip() {
      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "ZIP 패키지 생성 중...";
        document.getElementById('loader-subtitle').innerText = "모든 맛집 리뷰 카드를 이미지로 변환하고 있습니다.";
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

        for (let i = 0; i < shopReviews.length; i++) {
          if (loader) {
            document.getElementById('loader-subtitle').innerText = `${i + 1} / ${shopReviews.length} 번 리뷰 카드 변환 중...`;
          }

          const shop = shopReviews[i];
          const mainImage = shop.images[0] || 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800';

          let titleColorClass = "text-white";
          let subColorClass = "text-[#cbb5a1]";
          let metaColorClass = "text-[#8e7a68]";
          let accentBorderClass = "border-[#cbb5a1]/25";
          let contentBg = "bg-[#2e2520]/80";

          if (activeTheme === 'cream') {
            titleColorClass = "text-[#2e2520]";
            subColorClass = "text-[#6b5e56]";
            metaColorClass = "text-[#a0938b]";
            accentBorderClass = "border-[#bfa38f]/30";
            contentBg = "bg-[#f5ebd9]/90";
          } else if (activeTheme === 'modern') {
            titleColorClass = "text-white";
            subColorClass = "text-gray-400";
            metaColorClass = "text-gray-500";
            accentBorderClass = "border-gray-800";
            contentBg = "bg-black/85";
          }

          const ratingNum = parseFloat(shop.rating || 5.0);
          const formattedReview = (shop.review || '').replace(/\\n/g, '<br>').replace(/\n/g, '<br>');
          let stars = "";
          for (let k = 1; k <= 5; k++) {
            if (ratingNum >= k) stars += "★";
            else stars += "☆";
          }

          exportContainer.innerHTML = `
            <div class="slide-render-container theme-${activeTheme} w-full h-full relative" style="width: 1080px; height: 1080px;">
              <img class="slide-bg-blur" src="${mainImage}" crossorigin="anonymous">
              <div class="slide-bg-gradient"></div>
              <div class="slide-grain-overlay"></div>
              <div class="slide-content-layer flex flex-col justify-between p-16 h-full">
                <div class="flex justify-between items-center text-[16px] font-sans-kr ${metaColorClass} border-b ${accentBorderClass} pb-4">
                  <span class="tracking-[0.2em] font-bold text-[#ef4444]">대신가본가게</span>
                  <span class="font-light">${shop.requester || '친구'}의 추천 맛집</span>
                </div>
                <div class="my-auto grid grid-cols-12 gap-8 items-center">
                  <div class="col-span-6 flex flex-col items-center">
                    <div class="w-full aspect-[4/5] photo-frame transform -rotate-1 shadow-2xl relative">
                      <img src="${mainImage}" class="photo-inner-img" crossorigin="anonymous">
                      <div class="absolute bottom-4 right-4 bg-black/60 text-white font-sans text-xs px-2.5 py-1 rounded">
                        ${stars} ${shop.rating || '5.0'}
                      </div>
                    </div>
                    <div class="grid grid-cols-5 gap-2 mt-4 w-full">
                      ${shop.images.map(img => img ? `
                        <div class="aspect-square rounded-lg overflow-hidden border border-[var(--app-card-border)] bg-[var(--app-input-bg)]">
                          <img src="${img}" class="w-full h-full object-cover" crossorigin="anonymous">
                        </div>
                      ` : '').join('')}
                    </div>
                  </div>
                  <div class="col-span-6 flex flex-col gap-6 p-6 rounded-2xl ${contentBg} border ${accentBorderClass} backdrop-blur-md shadow-xl text-left">
                    <div>
                      <span class="text-[12px] font-bold text-[#ef4444] uppercase tracking-wider block mb-1">RECOMMENDED SHOP</span>
                      <h2 class="text-[32px] font-bold font-serif-kr tracking-tight leading-tight ${titleColorClass}">${shop.name}</h2>
                    </div>
                    <div class="flex flex-col gap-4 text-[15px] font-sans-kr ${subColorClass} leading-relaxed">
                      <div>
                        <strong class="text-[16px] font-semibold ${titleColorClass} block mb-1">💡 분위기</strong>
                        <span>${shop.vibe || '로컬 감성의 매력적인 공간'}</span>
                      </div>
                      <div>
                        <strong class="text-[16px] font-semibold ${titleColorClass} block mb-1">🍴 추천 음식</strong>
                        <span class="text-[#ef4444] font-semibold">${shop.food || '대표 메뉴'}</span>
                      </div>
                      <div class="border-t ${accentBorderClass} pt-4 mt-2">
                        <strong class="text-[16px] font-semibold ${titleColorClass} block mb-2 flex items-center gap-1.5">
                          <i data-lucide="quote" class="w-4 h-4 text-[#ef4444]"></i>
                          <span>솔직 후기</span>
                        </strong>
                         <p class="font-serif-kr italic leading-relaxed text-[16px]">"${formattedReview || '정말 맛있게 먹었습니다.'}"</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="flex justify-between items-center border-t ${accentBorderClass} pt-4 text-[15px] font-sans-kr ${metaColorClass}">
                  <span>KJ KAKEHASHI 아카이브</span>
                  <span>FRIEND'S TASTE</span>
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
          zip.file(`shop_review_${(i + 1).toString().padStart(2, '0')}_${(shop.name || 'shop').replace(/\s+/g, '_')}.png`, base64Data, { base64: true });
        }

        document.body.removeChild(exportContainer);
        const blob = await zip.generateAsync({ type: "blob" });
        const link = document.createElement('a');
        link.download = `KJ_Shop_Reviews_All.zip`;
        link.href = URL.createObjectURL(blob);
        link.click();
      } catch (err) {
        console.error(err);
        alert("ZIP 압축 변환 중 오류가 발생했습니다: " + err.message);
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }


    async function generateShopAI() {
      const apiKey = document.getElementById('gemini-api-key').value.trim();
      const shopName = document.getElementById('shop-ai-name').value.trim();

      if (!apiKey) {
        alert("Gemini API Key를 상단 설정에서 먼저 입력해주세요!");
        return;
      }
      if (!shopName) {
        alert("가게 이름을 입력해주세요!");
        return;
      }

      const loader = document.getElementById('export-loader');
      if (loader) {
        document.getElementById('loader-title').innerText = "AI 맛집 리뷰 작성 중...";
        document.getElementById('loader-subtitle').innerText = `'${shopName}'의 분위기, 추천 음식, 솔직 후기를 작성하고 있습니다.`;
        loader.classList.remove('hidden');
      }

      try {
        const modelName = document.getElementById('gemini-model').value || 'gemini-2.5-flash';
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        const responseSchema = {
          type: "OBJECT",
          properties: {
            name: { type: "STRING" },
            vibe: { type: "STRING" },
            food: { type: "STRING" },
            review: { type: "STRING" },
            category: { type: "STRING", description: "One of: korean, dessert, cafe, japanese, western" }
          },
          required: ["name", "vibe", "food", "review", "category"]
        };

        const prompt = `
          가게 이름 '${shopName}'에 대한 감성적인 한국어 맛집 리뷰를 만들어주세요.
          - vibe는 1-2문장의 감도 높고 서정적인 묘사입니다.
          - food는 가게에 딱 어울리는 대표 메뉴 한 가지입니다.
          - review는 친구가 조곤조곤 속삭이듯 말해주는 솔직하고 따뜻한 어조의 후기입니다 (2-3문장).
          - category는 맛집 분류(korean, dessert, cafe, japanese, western) 중 가장 적절한 하나를 골라주세요.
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

        saveShopBackup();

        const shop = shopReviews[activeShopIndex];
        shop.name = aiResult.name;
        shop.vibe = aiResult.vibe;
        shop.food = aiResult.food;
        shop.review = aiResult.review;

        const categoryMap = {
          korean: [
            "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop"
          ],
          dessert: [
            "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop"
          ],
          cafe: [
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop"
          ],
          japanese: [
            "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=800&auto=format&fit=crop"
          ],
          western: [
            "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop"
          ]
        };

        const cat = aiResult.category || 'cafe';
        const photos = categoryMap[cat] || categoryMap.cafe;

        shop.images = [];
        for (let i = 0; i < 5; i++) {
          shop.images.push(photos[i % photos.length]);
        }

        loadActiveShopIntoEditor();
        renderActiveShopCard();
        renderShopFeed();
        showToast("🎉 AI 맛집 리뷰 글 작성이 완료되었습니다!");
      } catch (err) {
        console.error(err);
        alert("AI 리뷰 작성 실패: " + err.message);
      } finally {
        if (loader) loader.classList.add('hidden');
      }
    }

    // Expose functions globally
    window.downloadShopZip = downloadShopZip;

    // ==========================================
    // TAB 4: 교류회 일정 (Meetup Schedule)
    // ==========================================
