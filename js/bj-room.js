(function () {
  const CLIENT_ID_KEY = 'remi_dadu_client_id_v1';

  function getClientId() {
    try {
      let cid = sessionStorage.getItem(CLIENT_ID_KEY);
      if (!cid) {
        cid = 'c_' + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(CLIENT_ID_KEY, cid);
      }
      return cid;
    } catch (_) {
      return 'c_' + Math.random().toString(36).slice(2, 10);
    }
  }

  const clientId = getClientId();
  let claims = {};
  let leaveMode = 'bot'; // 'bot' | 'shrink'

  function syncClaim(seatIndex) {
    Object.keys(claims).forEach((k) => {
      if (claims[k] === clientId) delete claims[k];
    });
    if (seatIndex !== null && seatIndex !== undefined) {
      claims[String(seatIndex)] = clientId;
    }
  }

  function isTakenByOther(seatIndex) {
    const owner = claims[String(seatIndex)];
    return Boolean(owner && owner !== clientId);
  }

  function releaseClient(cid) {
    const released = Object.keys(claims)
      .filter((k) => claims[k] === cid)
      .map((k) => parseInt(k, 10));
    released.forEach((k) => delete claims[String(k)]);
    return released.sort((a, b) => b - a);
  }

  function setClaims(nextClaims) {
    claims = nextClaims && typeof nextClaims === 'object' ? { ...nextClaims } : {};
  }

  function getClaims() {
    return { ...claims };
  }

  function toggleLeaveMode() {
    leaveMode = leaveMode === 'bot' ? 'shrink' : 'bot';
    return leaveMode;
  }

  function getLeaveMode() {
    return leaveMode;
  }

  window.BJRoomAddon = {
    clientId,
    syncClaim,
    isTakenByOther,
    releaseClient,
    setClaims,
    getClaims,
    toggleLeaveMode,
    getLeaveMode
  };
})();
