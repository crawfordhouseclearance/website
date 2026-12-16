// CHC's own devices can be marked as test traffic so that checks and synthetic
// enquiries never count as real visitors or conversions.
// `?chc_test=1` marks this browser and `?chc_test=0` clears the mark. It is read only
// after optional cookies are accepted, and the parameter is then removed from the URL.
// A marked browser loads no Google tag (GA4 or Ads), and its PostHog events carry
// `chc_test_traffic: true`, which the project's test-account filter excludes.
const storageKey = "chc_test_traffic"

export function applyTestTrafficSwitch(params: URLSearchParams) {
  const value = params.get("chc_test")
  try {
    if (value === "1") window.localStorage.setItem(storageKey, "1")
    else if (value === "0") window.localStorage.removeItem(storageKey)
  } catch { /* Storage can be disabled; the browser then stays unmarked. */ }
}

export function isTestTraffic() {
  try { return window.localStorage.getItem(storageKey) === "1" } catch { return false }
}
