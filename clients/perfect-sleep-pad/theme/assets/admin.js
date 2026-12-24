(function(){
document.addEventListener('click',function(e){
 var t=e.target;
 if(t.classList.contains('psp-pick')){var b=t.parentNode,f=wp.media({title:'Choose a picture',multiple:false,library:{type:'image'}});f.on('select',function(){var a=f.state().get('selection').first().toJSON();b.querySelector('input').value=a.id;b.querySelector('img').src=(a.sizes&&a.sizes.medium||a).url});f.open()}
 if(t.classList.contains('psp-del'))t.closest('.psp-r').remove();
 if(t.classList.contains('psp-add')){var w=t.parentNode,n=w.querySelector('.psp-new').cloneNode(true),i=w.dataset.n=+w.dataset.n+1;n.classList.remove('psp-new');n.querySelectorAll('[data-name]').forEach(function(x){x.name=x.dataset.name.replace('[__]','['+i+']');x.removeAttribute('data-name')});w.insertBefore(n,t)}
})})();
