(function(){
  var API='https://abacus.jasoncameron.dev';
  var NS='maarefa';
  function hit(key){
    try{
      var img=new Image();
      img.src=API+'/hit/'+NS+'/'+key+'?t='+Date.now()+Math.random();
    }catch(e){}
  }
  var ch='direct';
  try{ ch = sessionStorage.getItem('mf_ch') || 'direct'; }catch(e){}
  try{
    if(!sessionStorage.getItem('mf_v')){
      sessionStorage.setItem('mf_v','1');
      hit('v-'+ch);
    }
  }catch(e){}
  document.addEventListener('click',function(ev){
    var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
    if(!a) return;
    var h = a.getAttribute('href') || '';
    if(h.indexOf('/order')===0 || h.indexOf('/buy')===0 || h.indexOf('wa.me')>-1){
      hit('o-'+ch);
    }
  },true);
})();
