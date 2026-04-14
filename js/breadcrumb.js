async function loadBreadcrumb() {
    const container = document.querySelector("#breadcrumb");

    const response = await fetch("components/breadcrumb.html");
    const html = await response.text();

    container.innerHTML = html;

    const text = document.querySelector("#breadcrumbText");

    const page = window.location.pathname.split("/").pop();

    if (page === "login.html") {
        text.innerText = "Homepage > Login";
    } else if (page === "register.html") {
        text.innerText = "Homepage > Register";
    } else {
        text.innerText = "Homepage";
    }
}

loadBreadcrumb();