const menuToggle=document.getElementById('menuToggle');const navLinks=document.getElementById('navLinks');const form=document.getElementById('freteForm');const formMessage=document.getElementById('formMessage');menuToggle.addEventListener('click',()=>{navLinks.classList.toggle('active')});document.querySelectorAll('.nav-links a').forEach(link=>{link.addEventListener('click',()=>navLinks.classList.remove('active'))});const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible')}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));form.addEventListener('submit',event=>{event.preventDefault();const dados=Object.fromEntries(new FormData(form).entries());const mensagem=`Olá Marcelo, vim pelo site e gostaria de solicitar um frete.

Transportadora: ${dados.transportadora}
Responsável: ${dados.responsavel}
Origem: ${dados.origem}
Destino: ${dados.destino}
Data: ${dados.data}
Tipo de carga: ${dados.carga}
Telefone/WhatsApp: ${dados.telefone}
Observações: ${dados.observacoes||'Não informado'}`;formMessage.textContent='Solicitação enviada! Retornarei o mais breve possível.';const whatsappUrl=`https://wa.me/5544998995545?text=${encodeURIComponent(mensagem)}`;setTimeout(()=>{window.open(whatsappUrl,'_blank');form.reset()},900)});
