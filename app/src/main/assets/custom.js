window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});(function(){
    let mediaUrl = null;
    let topBar = null;
    let dlBtn = null;

    // 1. 创建顶部链接输入栏
    function createTopBar(){
        if(topBar) return;
        topBar = document.createElement("div");
        Object.assign(topBar.style, {
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            zIndex: "999999",
            background: "#ffffff",
            padding: "8px",
            display: "flex",
            gap: "6px",
            boxSizing: "border-box",
            boxShadow: "0 2px 6px #00000020"
        });

        const input = document.createElement("input");
        input.id = "myppt_link_input";
        input.placeholder = "粘贴 myppt.cc 分享链接";
        Object.assign(input.style, {
            flexGrow: "1",
            padding: "8px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "6px"
        });

        const goBtn = document.createElement("button");
        goBtn.innerText = "打开";
        Object.assign(goBtn.style, {
            padding: "8px 14px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            borderRadius: "6px",
            fontSize: "16px"
        });

        goBtn.onclick = ()=>{
            const val = input.value.trim();
            if(val){
                window.location.href = val;
            }
        };
        // 回车直接跳转
        input.onkeydown = (e)=>{
            if(e.key === "Enter") goBtn.click();
        };

        topBar.appendChild(input);
        topBar.appendChild(goBtn);
        document.body.appendChild(topBar);

        // 给 body 上边距，防止页面内容被输入栏挡住
        document.body.style.paddingTop = "56px";
    }

    // 2. 创建右下角下载按钮
    function createDlBtn(){
        if(dlBtn) return;
        dlBtn = document.createElement("button");
        dlBtn.id = "myppt_dl_btn";
        dlBtn.innerText = "下载媒体";
        Object.assign(dlBtn.style, {
            position: "fixed",
            bottom: "30px",
            right: "20px",
            zIndex: "999999",
            padding: "10px 16px",
            fontSize: "16px",
            background: "#10b981",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            boxShadow: "0 2px 8px #0003",
            display: "none"
        });
        dlBtn.onclick = ()=>{
            if(!mediaUrl) return;
            const a = document.createElement("a");
            a.href = mediaUrl;
            a.target = "_blank";
            a.click();
        };
        document.body.appendChild(dlBtn);
    }

    // 3. 扫描媒体
    function scanMedia(){
        mediaUrl = null;
        const v = document.querySelector("video");
        if(v && v.src){
            mediaUrl = v.src;
        }else{
            const imgs = document.querySelectorAll(".content img");
            for(let img of imgs){
                if(img.src){
                    mediaUrl = img.src;
                    break;
                }
            }
        }
        if(mediaUrl){
            dlBtn.style.display = "block";
        }else{
            dlBtn.style.display = "none";
        }
    }

    // 4. DOM 监听，密码提交后页面更新自动扫描
    const observer = new MutationObserver(()=> scanMedia());

    function init(){
        createTopBar();
        createDlBtn();
        scanMedia();
        observer.observe(document.body, {childList:true, subtree:true});
    }

    // 防止多次注入叠加
    if(!document.getElementById("myppt_link_input")){
        init();
    }
})();
