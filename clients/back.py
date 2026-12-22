"""The back button on our demos and client copies goes back to wherever the visitor came from (Ryder, Dec 22:
"it should go back to where it came from not to portfolio automatically"). Without JS, or when someone opened
the page directly, its normal link to the portfolio still works. Used by build.py."""

BACK_JS = r"""<script id="zs-came">(function(){
var K='zs-came',D=/^\/(samples|newsamples|work)\//,L=location,R=document.referrer,S='.zs-back,#zs-copy[href^="/portfolio"],#wsb a[href^="/portfolio"]',from='',direct=0,moved=0;
/* a page of our own site that is not a demo or a client copy: its path, else '' */
function ours(u){try{u=new URL(u);return u.origin===L.origin&&!D.test(u.pathname)?u.pathname+u.search+u.hash:''}catch(e){return ''}}
function demo(u){try{u=new URL(u);return u.origin===L.origin&&D.test(u.pathname)}catch(e){return false}}
try{if(from=ours(R)){direct=1;sessionStorage.setItem(K,from)}else if(demo(R))from=ours(L.origin+(sessionStorage.getItem(K)||'/samples/'));else sessionStorage.removeItem(K)}catch(e){}
if(!from)return;
addEventListener('hashchange',function(){moved=1});
var spot={'/':'/#work','/portfolio':'/portfolio'+(/^\/work\//.test(L.pathname)?'#clients':'#every')},url=spot[from]||from;
/* how many steps back the last page outside the demo is, when the browser can tell us */
function steps(){var n=window.navigation;if(!n||!n.entries||!n.currentEntry)return 0;var e=n.entries(),i=n.currentEntry.index,j;for(j=i-1;j>=0;j--)if(ours(e[j].url))return j-i;return 0}
document.querySelectorAll(S).forEach(function(b){
  b.setAttribute('href',url);b.setAttribute('aria-label','Back to the page you came from');
  var w=document.createTreeWalker(b,4),t;while(t=w.nextNode())if(/^\s*\u2190\s*Portfolio\s*$/.test(t.data)){t.data='\u2190 Back';break}
  b.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var s=steps();if(s){e.preventDefault();history.go(s)}else if(direct&&!moved&&history.length>1){e.preventDefault();history.back()}});
});})();</script>"""


def add_back(html):
    if 'id="zs-came"' in html or "</body>" not in html:
        return html
    i = html.rindex("</body>")
    return html[:i] + BACK_JS + html[i:]
