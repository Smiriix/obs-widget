document.addEventListener("DOMContentLoaded", () => {
    const ws = new WebSocket("ws://localhost:1910/");
    ws.addEventListener("open", (e) => {
        ws.send(JSON.stringify({
            "request": "Subscribe",
            "id": "myEvents",
            "events": {
                "Custom": ["Event"]
            }
        }));
    });
    ws.addEventListener("message", (e) => {
        let event = e?.data ? JSON.parse(e.data)?.data : null;
        if (event?.eventName === "WSFollow") {
            let followItem = document.querySelector(".follow--item");
            followItem.querySelector("p").innerHTML = event.args.userName;
            startAnim();
        }
    });
    startAnim = () => {
        let followItem = document.querySelector(".follow--item");
        followItem.classList.add("show");
        setTimeout(() => {
            followItem.classList.remove("show");
        }, 2000);
    }
});