export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function handleHomeHashClick(href: string) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) {
    return;
  }

  if (window.location.pathname === "/") {
    scrollToHash(href.slice(hashIndex));
  }
}
