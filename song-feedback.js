/* Sledge Hammer Music — private, opt-in song feedback.
   One reusable Tally form; no rating counts or identifiers are published or sent to GoatCounter. */
(()=>{
"use strict";
const formId="vX2g9d";
const choices=[{icon:"👍",label:"I enjoyed it",value:"👍 I enjoyed it"},{icon:"👎",label:"Not for me",value:"👎 Not for me"}];
const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;};
const style=make("style");
style.textContent=`
.shm-song-feedback{display:flex;align-items:center;flex-wrap:wrap;gap:7px;margin:12px 0 0;padding-top:9px;border-top:1px solid #71829a35;color:var(--muted,#c3cedb);font:500 .84rem/1.35 system-ui,sans-serif}
.shm-song-feedback .shm-vote-label{font-size:.82rem;margin-right:2px}
.shm-song-feedback .shm-vote{display:inline-flex!important;justify-content:center;align-items:center;min-height:44px;min-width:44px;padding:5px 9px!important;border:1px solid #64748b88!important;border-radius:8px;background:#253144!important;color:#f1f4f8!important;font-size:1.15rem!important;line-height:1;text-decoration:none!important;touch-action:manipulation}
.shm-song-feedback .shm-vote:hover{background:#344258!important;border-color:#e7bd7c!important}
.shm-song-feedback .shm-vote:focus-visible,#shm-vote-dialog a:focus-visible,#shm-vote-dialog button:focus-visible{outline:2px solid #e7bd7c;outline-offset:3px}
#shm-vote-dialog{width:min(540px,calc(100% - 24px));max-width:540px;max-height:calc(100dvh - 24px);padding:16px!important;margin:auto!important;border-radius:14px;background:#1b2432;color:#f1f4f8;border:1px solid #65758e;overflow:auto;line-height:1.45;box-shadow:0 12px 50px #0008}
#shm-vote-dialog::backdrop{background:#080b13b8}
#shm-vote-dialog .shm-vote-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin:0 0 8px}
#shm-vote-dialog h2{font-size:1.1rem!important;margin:0!important;color:#f1f4f8!important;line-height:1.35}
#shm-vote-dialog p{font-size:.82rem;margin:6px 0 10px;color:#c3cedb}
#shm-vote-dialog a{color:#e7bd7c}
#shm-vote-dialog .shm-vote-close{min-width:44px;min-height:44px;background:#253144;color:#f1f4f8;border:1px solid #65758e;border-radius:8px;font:inherit;cursor:pointer}
#shm-vote-dialog iframe{display:block;width:100%;height:min(430px,62dvh);min-height:240px;border:0;border-radius:8px;background:#1b2432}
@media print{.shm-song-feedback,#shm-vote-dialog{display:none!important}}
`;
document.head.append(style);
function formUrl(path,id,title,vote){
const url=new URL("https://tally.so/"+path+"/"+formId);
url.searchParams.set("song_id",id);
url.searchParams.set("song_title",title);
url.searchParams.set("vote_prefill",vote);
if(path==="embed"){url.searchParams.set("hideTitle","1");url.searchParams.set("transparentBackground","1");}
return url.href;
}
let dlg=null,frame=null,dlgTitle=null,external=null,lastTrigger=null;
function setupDialog(){
if(dlg)return dlg;
const candidate=make("dialog");
if(typeof candidate.showModal!=="function")return null;
dlg=candidate;dlg.id="shm-vote-dialog";dlg.setAttribute("aria-labelledby","shm-vote-title");
const head=make("div","shm-vote-head");
dlgTitle=make("h2",null,"Private song feedback");dlgTitle.id="shm-vote-title";
const close=make("button","shm-vote-close","Close ×");close.type="button";close.setAttribute("aria-label","Close song feedback");close.addEventListener("click",()=>dlg.close());head.append(dlgTitle,close);
const note=make("p",null,"Your choice is private. Confirm it in the form below, or ");
external=make("a",null,"open the form in a new tab");external.target="_blank";external.rel="noopener noreferrer";note.append(external,document.createTextNode(". See "));
const privacy=make("a",null,"privacy information");privacy.href="/privacy.html";privacy.target="_blank";privacy.rel="noopener noreferrer";note.append(privacy,document.createTextNode("."));
frame=make("iframe");frame.title="Private song feedback form";frame.referrerPolicy="no-referrer";
dlg.append(head,note,frame);document.body.append(dlg);
dlg.addEventListener("close",()=>{frame.removeAttribute("src");if(lastTrigger?.isConnected)lastTrigger.focus();lastTrigger=null;});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
return dlg;
}
function appendTo(parent,id,title){
if(!parent||!(/^[A-Za-z0-9_-]{11}$/.test(id||""))||!title)return null;
const existing=parent.querySelector(":scope > .shm-song-feedback");
if(existing)existing.remove();
const wrap=make("div","shm-song-feedback");wrap.setAttribute("role","group");wrap.setAttribute("aria-label","Private feedback for "+title);
wrap.append(make("span","shm-vote-label","Private feedback:"));
for(const choice of choices){
 const link=make("a","shm-vote",choice.icon);link.href=formUrl("r",id,title,choice.value);link.target="_blank";link.rel="noopener noreferrer";link.title=choice.label+" — give private feedback";link.setAttribute("aria-label",choice.label+" — "+title);
 link.addEventListener("click",e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
  const dialog=setupDialog();if(!dialog)return;
  e.preventDefault();lastTrigger=link;dlgTitle.textContent="Your feedback: "+title;external.href=link.href;
  frame.src=formUrl("embed",id,title,choice.value);dialog.showModal();
 });
 wrap.append(link);
}
parent.append(wrap);return wrap;
}
window.SledgeSongFeedback=Object.freeze({appendTo});
document.querySelectorAll("[data-shm-song-feedback]").forEach(el=>appendTo(el,el.dataset.songId,el.dataset.songTitle));
})();