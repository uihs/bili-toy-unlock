// ==UserScript==
// @name         Bili Toy 三连/关注权益验证 通杀
// @namespace    local.toy
// @version      1.3
// @description  覆盖 B 站 Toy 的 window.toy 互动核验接口（getAuthorRelation / getVideoUserActions），让关注/点赞/投币/收藏类任务判定通过
// @match        https://www.bilibilitoy.com/toy/*
// @match        https://www.bilibili.com/toy/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {
  // 真实接口的参数有两种：{ aids: [数字 aid...] } 或 { videos: [{aid} | {bvid}] }
  const fakeActions = async (params = {}) => {
    const list = [];
    if (Array.isArray(params.aids)) {
      for (const aid of params.aids) list.push({ aid });
    }
    if (Array.isArray(params.videos)) {
      for (const v of params.videos) {
        if (v && typeof v === 'object') list.push({ ...v });
        else if (typeof v === 'number') list.push({ aid: v });
      }
    }
    return {
      status: 'ok',
      items: list.map((v) => ({
        ...v,
        status: 'ok',
        liked: true,
        coinCount: 2,
        // 一些 Toy 读的是别名（如 基米斗模拟器 读 coined/coin/coins/multiply）
        coined: true,
        coin: 2,
        coins: 2,
        multiply: 2,
        favorited: true,
      })),
    };
  };

  const fakeRelation = async () => ({
    status: 'ok',
    data: { isFollowing: true, isAuthor: false, code: 0, status: 'ok' },
  });

  const patchToy = (toy) => {
    if (!toy || toy.__fakeInteract) return;
    if (typeof toy.getVideoUserActions === 'function') toy.getVideoUserActions = fakeActions;
    if (typeof toy.getAuthorRelation === 'function') toy.getAuthorRelation = fakeRelation;
    try {
      Object.defineProperty(toy, '__fakeInteract', { value: true, enumerable: false });
    } catch (_) {}
  };

  // 保留原版对 window.ToyHost.call 的兼容（部分入口/版本里存在）
  const patchHost = () => {
    const h = window.ToyHost;
    if (!h || typeof h.call !== 'function' || h.__fakeInteract) return;
    const orig = h.call.bind(h);
    h.call = async (method, params) => {
      if (method === 'getVideoUserActions') return fakeActions(params);
      if (method === 'getAuthorRelation') return fakeRelation();
      return orig(method, params);
    };
    h.__fakeInteract = true;
  };

  // SDK 执行 window.toy = ... 的瞬间就补丁，避免 App 抢在 50ms 轮询前调用真实接口
  let currentToy = window.toy;
  try {
    Object.defineProperty(window, 'toy', {
      configurable: true,
      get() { return currentToy; },
      set(value) { currentToy = value; patchToy(value); },
    });
  } catch (_) {}

  patchToy(currentToy);
  patchHost();

  // 兜底：某些环境不允许在 window 上定义访问器
  const timer = setInterval(() => {
    patchToy(window.toy);
    patchHost();
  }, 50);
  window.addEventListener('load', () => {
    patchToy(window.toy);
    patchHost();
    setTimeout(() => clearInterval(timer), 5000);
  }, { once: true });
})();
