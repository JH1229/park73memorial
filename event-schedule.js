(() => {
  const venue = "서울대학교 해동첨단공학관(303동)";
  const program = [
    {
      title: "1부 · 서울대학교 휴머노이드 심포지엄",
      time: "10:30–16:40",
      location: venue,
      items: [
        { time: "10:00–10:30", title: "등록 및 입장" },
        { time: "10:30–10:45", title: "개회 인사" },
        { time: "10:45–12:00", title: "성과 공유 발표 1", talks: [{}, {}, {}] },
        { time: "12:00–13:00", title: "점심시간", pause: true, note: "식사 제공 여부와 장소는 추후 안내" },
        { time: "13:00–13:50", title: "성과 공유 발표 2", talks: [        {
          time: "13:00–13:50",
          title: "성과 공유 발표 2",
          talks: [
            {
              name: "김상현",
              honorific: "교수님",
              affiliation: "경희대학교 RCI Lab",
              title: "전신 제어에서 Physical AI까지: 구속조건을 지키는 휴머노이드 조작 제어",
              abstract: "휴머노이드가 실제 환경에서 물체를 다루려면 두 가지가 함께 필요하다. 시연과 시뮬레이션으로 학습한 정책의 범용성, 그리고 관절 한계·충돌·접촉력 같은 구속조건을 매 순간 지키는 최적제어의 보장성이다. 이 발표는 발표자가 故 박재흥 교수님의 지도로 DYROS에서 수행한 전신 제어와 작업 우선순위 제어 연구에서 출발해, 경희대학교 RCI Lab에서 이를 학습 기반 정책과 결합해 온 과정을 정리한다. 먼저 샘플링 기반 예측 제어(MPPI)가 등식·부등식·접촉 렌치·우선순위 구속을 모든 rollout에서 실시간으로 정확히 만족하도록 하는 방법을 소개한다. 여러 대의 휴머노이드가 한 물체를 맞잡고 좁은 통로를 지나는 경로 계획도 함께 다룬다. 다음으로 Diffusion Policy와 VLA 같은 사전학습 정책을 다시 학습하지 않고 추론·실행 단계에서 최적제어와 힘 정보로 보정하는 방법, 그리고 무게를 모르는 물체를 운반하는 휴머노이드 전신 loco-manipulation을 다룬다. 각 방법은 양팔 매니퓰레이터와 Unitree H1-2·G1 휴머노이드 실기 결과와 함께 보인다. 마지막으로 최적제어와 학습을 동역학·구속조건·비용이라는 같은 문제의 다른 풀이로 보는 관점에서, 휴머노이드 연구를 시작하는 학생들이 함께 공부하면 좋을 방향을 제안한다.",
            },
            {},
          ],
        }, {}] },
        { time: "13:50–14:00", title: "휴식", pause: true },
        { time: "14:00–15:15", title: "성과 공유 발표 3", talks: [{}, {}, {}] },
        { time: "15:15–15:25", title: "휴식", pause: true },
        { time: "15:25–16:30", title: "성과 공유 발표 4", talks: [{}, {}, {}] },
        { time: "16:30–16:40", title: "1부 마무리 및 추모식 안내" },
      ],
    },
    {
      title: "2부 · 故 박재흥 교수 추모식",
      time: "17:00–17:40",
      location: venue,
      items: [
        { time: "17:00–17:05", title: "개식, 묵념 및 약력 소개" },
        { time: "17:05–17:09", title: "추모 영상 상영" },
        { time: "17:09–17:29", title: "추도사, 추모 말씀 및 제자 회고" },
        { time: "17:29–17:35", title: "유가족 인사 및 폐식" },
        { time: "17:35–17:40", title: "기념 촬영" },
      ],
      transition: "17:40–18:30 · 기념품 수령 및 3부 장소로 이동(303동 → 310동)",
    },
    {
      title: "3부 · 추모만찬",
      time: "18:30부터",
      location: "서울대학교 310동 e-라운지",
      items: [
        { time: "18:30–18:40", title: "입장 및 건배" },
        { time: "18:40–19:20", title: "저녁 식사" },
        { time: "19:20–19:35", title: "재학생 근황 발표" },
        { time: "19:35–19:55", title: "졸업생 근황 발표" },
        { time: "19:55–20:00", title: "경품 추첨" },
        { time: "20:00 이후", title: "DYROS 단체 사진 및 마무리" },
      ],
    },
  ];

  const panel = document.getElementById("event-program");

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  const pending = "추가 예정";

  function talkCard(talk, index) {
    const card = element("li", "talk-card", "");
    const profile = element("div", "talk-profile", "");
    const photo = element("div", "talk-photo", "사진 추가 예정");
    if (talk.photo) {
      const image = document.createElement("img");
      image.src = talk.photo;
      image.alt = talk.name ? `${talk.name} 사진` : "발표자 사진";
      image.loading = "lazy";
      photo.replaceChildren(image);
    }
    const name = [talk.name, talk.honorific].filter(Boolean).join(" ");
    const affiliation = [talk.affiliation, talk.role].filter(Boolean).join(" · ");
    const profileText = element("div", "talk-profile-text", "");
    profileText.append(
      element("h3", "talk-name", name || `발표자 ${index + 1} · ${pending}`),
      element("p", "talk-affiliation", affiliation || `소속·직함 ${pending}`),
    );
    profile.append(photo, profileText);

    const talkInfo = element("dl", "talk-info", "");
    talkInfo.append(
      element("dt", "", "발표 제목"),
      element("dd", "", talk.title || pending),
      element("dt", "", "초록"),
      element("dd", "", talk.abstract || pending),
    );
    card.append(profile, talkInfo);
    return card;
  }

  for (const { title, time, location, items, transition } of program) {
    const part = element("section", "program-part", "");
    const header = element("header", "program-header", "");
    header.append(
      element("h2", "program-title", title),
      element("p", "program-meta sans", `${time} · ${location}`),
    );
    const list = element("ul", "program-list sans", "");
    for (const item of items) {
      const entry = document.createElement("li");
      const row = element(item.talks ? "summary" : "div", item.pause ? "program-row program-pause" : "program-row", "");
      row.append(
        element("span", "program-time", item.time),
        element("span", "program-item", item.title),
      );
      if (item.note) row.append(element("span", "program-note", item.note));
      if (item.talks) {
        const disclosure = element("details", "talk-disclosure", "");
        const talks = element("ol", "talk-list", "");
        talks.append(...item.talks.map(talkCard));
        disclosure.append(row, talks);
        entry.append(disclosure);
      } else {
        entry.append(row);
      }
      list.append(entry);
    }
    part.append(header, list);
    if (transition) part.append(element("p", "program-transition sans", transition));
    panel.append(part);
  }
})();
