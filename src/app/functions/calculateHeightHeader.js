export default function calculateHeightHeader() {
    const headerHeight = document.querySelector('.custom-header').offsetHeight;
    if (!headerHeight) return;
    document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
}