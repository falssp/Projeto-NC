/* senha-equipe: pede a senha uma vez por navegador quando o servidor exigir */
(function(){
  var ALVOS=["AKfycbxPWhUtZS9mZIf1KtkGjhr9Ypj8gQkEJdr-25jbZCkFJ_nv9K5rMGX_qrbafIPMiXeX", "AKfycbxiWW0zVuFdRJCvzwCBeH8OIqsFJyKkhqZotgHX8vrD0UARbU3SUtJ7IxZsg2BXc_QrPw", "AKfycbxsWwjHesITTTtSefT8ALksQn50ap1DUb2BrR_JNfvjooBKgIKSVGFeshOIG1BTwzy4FQ", "AKfycby6h6qvXqacFrf2TmcXYaflRQp7rvhklpnR27VWhIueh9pLxWvUCRYkFToJPxYezUN7cw", "AKfycbzeza1pMxxji0sd5wlXq2-naRozuGIyKNOa4gn3ix9oXKApNL32ttRHzhRaBDyQUpVA", "AKfycbzzyai0QuTCT8EFTf3k9wHYHvCdjDYT0COvt5VdMBYxgfqSwfY1ZiPGr-daEfe0DJw7Bw", "nc-proxy.falssp.workers.dev/?fase=f4"], K='nc-senha-equipe', mem='', desistiu=false, orig=window.fetch.bind(window);
  function ler(){try{return localStorage.getItem(K)||mem}catch(e){return mem}}
  function gravar(v){mem=v;try{localStorage.setItem(K,v)}catch(e){}}
  var exige={};
  function comSenha(url,opts,senha,tentativa){
    var o=Object.assign({},opts), u=url, b;
    if(tentativa) delete o.signal;
    if(String(o.method||'GET').toUpperCase()==='POST'){try{b=JSON.parse(o.body);b.senha=senha;o.body=JSON.stringify(b)}catch(e){}}
    else{
      var x=new URL(url), g={};
      x.searchParams.forEach(function(v,k){if(k!=='fase'&&k!=='env')g[k]=v});
      o.method='POST';o.headers={'Content-Type':'text/plain'};o.body=JSON.stringify({_get:g,senha:senha});
      u=x.origin+x.pathname+(x.searchParams.get('fase')?'?fase='+x.searchParams.get('fase')+'&env='+x.searchParams.get('env'):'');
    }
    return orig(u,o);
  }
  function pedir(url,opts,tentativa){
    var base=url.split('?')[0]+((url.match(/env=\w+/)||[''])[0]);
    var usada=exige[base]?ler():'';
    return (usada?comSenha(url,opts,usada,tentativa):orig(url,opts)).then(function(r){
      return r.clone().text().then(function(t){
        if(t.indexOf('"error":"SENHA_EQUIPE')<0) return r;
        if(tentativa>3) return r;
        exige[base]=true;
        if(ler()===usada){
          if(desistiu) return r;
          var nova=window.prompt(usada?'Senha incorreta. Digite a senha da equipe:':'Digite a senha da equipe:');
          if(!nova){desistiu=true;return r}
          gravar(nova.trim());
        }
        return pedir(url,opts,tentativa+1);
      });
    });
  }
  window.fetch=function(url,opts){
    if(typeof url!=='string'||!ALVOS.some(function(a){return url.indexOf(a)>=0})) return orig(url,opts);
    return pedir(url,opts||{},0);
  };
})();

