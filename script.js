console.log("teste")

let nome= document.getElementById("from-nome")
let assunto= document.getElementById("from-assunto")
let descricao= document.getElementById("from-descricao")
let botao= document.getElementById("from-botao")

botao.addEventListener("click", ()=>{
    let mensagem= "Ola,meu nome e "+nome.value + ", gostaria de falar sobre "+ assunto.value +".\n\n"+descricao.value 
    console.log(mensagem)

    let whatsapp=" "
    telefone+ "& text" + mensagem

    console.log(whatsapp)
    console.log(whatsapp, "_blank")
})
