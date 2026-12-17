
(function(){
  var PAGES = [{"slug": "parallel-tool-calling", "title": "Parallel tool calling and is_error", "minutes": 10, "tag": "2.2 \u00b7 slipped from Dec 15"}, {"slug": "mcp-in-claude-code", "title": "MCP primitives recap and MCP in Claude Code", "minutes": 10, "tag": "2.4 \u00b7 slipped from Dec 15"}, {"slug": "structured-errors", "title": "Structured errors for MCP tools", "minutes": 5, "tag": "2.2 \u00b7 slipped from Dec 15"}, {"slug": "tool-choice-and-tool-scoping", "title": "tool_choice and scoped tool sets", "minutes": 5, "tag": "2.3 \u00b7 slipped from Dec 15"}, {"slug": "built-in-tools", "title": "Claude Code built-in tools", "minutes": 8, "tag": "2.5 \u00b7 slipped from Dec 15"}, {"slug": "domain-2-review", "title": "Review: Domain 2, Tool Design and MCP", "minutes": 10, "tag": "quiz"}, {"slug": "multi-agent-research-system", "title": "How we built our multi-agent research system", "minutes": 25, "tag": "1.2 and 1.3"}, {"slug": "subagents-in-claude-code", "title": "Subagents: parallel, chained, forked", "minutes": 10, "tag": "1.3"}, {"slug": "workflows-and-agents", "title": "Workflows vs agents, decomposition patterns", "minutes": 20, "tag": "1.6"}, {"slug": "bwca-61-parallelization-workflows", "title": "BWCA L61: Parallelization workflows", "minutes": 3, "tag": "BWCA L L61 \u00b7 link only"}, {"slug": "bwca-62-chaining-workflows", "title": "BWCA L62: Chaining workflows", "minutes": 3, "tag": "BWCA L L62 \u00b7 link only"}, {"slug": "bwca-63-routing-workflows", "title": "BWCA L63: Routing workflows", "minutes": 3, "tag": "BWCA L L63 \u00b7 link only"}, {"slug": "bwca-64-agents-and-tools", "title": "BWCA L64: Agents and tools", "minutes": 3, "tag": "BWCA L L64 \u00b7 link only"}, {"slug": "bwca-65-environment-inspection", "title": "BWCA L65: Environment inspection", "minutes": 3, "tag": "BWCA L L65 \u00b7 link only"}, {"slug": "bwca-66-workflows-vs-agents", "title": "BWCA L66: Workflows vs agents", "minutes": 3, "tag": "BWCA L L66 \u00b7 link only"}, {"slug": "bwca-67-agents-and-workflows-quiz", "title": "BWCA L67: Quiz on Agents and Workflows", "minutes": 5, "tag": "BWCA L L67 \u00b7 link only"}, {"slug": "agent-sdk-hooks", "title": "Agent SDK hooks: interception and normalization", "minutes": 20, "tag": "1.5 and 1.4 gates"}, {"slug": "handoff-patterns", "title": "Enforcement and handoff patterns", "minutes": 10, "tag": "1.4"}, {"slug": "domain-1-review", "title": "Review: Domain 1, Agentic Architecture", "minutes": 15, "tag": "quiz"}];
  var KEY = 'tachi_study_done';
  function done(){ try { return JSON.parse(localStorage.getItem(KEY)||'{}'); } catch(e){ return {}; } }
  function isDone(slug){ return !!done()[slug]; }
  function setDone(slug,v){ var d=done(); if(v) d[slug]=1; else delete d[slug]; localStorage.setItem(KEY,JSON.stringify(d)); render(); }
  window.StudyToggle = setDone;

  var path = location.pathname.split('/').pop() || 'index.html';
  var idx = -1;
  for (var i=0;i<PAGES.length;i++) if (PAGES[i].slug+'.html'===path) idx=i;

  function render(){
    var nav = document.querySelector('nav.menu ol');
    if (nav){
      var h='';
      PAGES.forEach(function(p,i){
        var cls = (i===idx?'current ':'') + (isDone(p.slug)?'done':'');
        h += '<li class="'+cls+'"><a href="'+p.slug+'.html"><span class="n">'+(i+1)+'</span><span>'+p.title+'</span></a></li>';
      });
      nav.innerHTML = h;
    }
    var dk = document.querySelector('[data-done]');
    var pg = document.querySelector('.pager');
    if (dk && pg && dk.nextElementSibling!==pg) pg.parentNode.insertBefore(dk, pg);
    if (dk && idx>=0){
      var s = PAGES[idx].slug;
      dk.innerHTML = '<label><input type="checkbox" '+(isDone(s)?'checked':'')+'> Done</label>';
      dk.querySelector('input').onchange = function(e){ setDone(s, e.target.checked); };
    }
    var pager = document.querySelector('.pager');
    if (pager && idx>=0){
      var prev = PAGES[idx-1], next = PAGES[idx+1];
      pager.innerHTML =
        (prev?'<a class="prev" href="'+prev.slug+'.html">← '+prev.title+'</a>':'<span></span>') +
        (next?'<a class="next" href="'+next.slug+'.html">'+next.title+' →</a>':'<span></span>');
    }
  }
  var bar = document.querySelector('.progress-bar');
  if (bar){
    var d = done(); var c = PAGES.filter(function(p){return d[p.slug];}).length;
    bar.textContent = c+' of '+PAGES.length+' topics done';
  }
  var mt = document.querySelector('.menu-toggle');
  if (mt) mt.onclick = function(){ document.querySelector('nav.menu').classList.toggle('open'); };
  render();
})();
