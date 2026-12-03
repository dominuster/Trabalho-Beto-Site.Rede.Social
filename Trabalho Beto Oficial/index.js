// PÁGINA PRINCIPAL
const loading = document.getElementById('loading')
const loading2 = document.getElementById('loading2')
const postsContainer = document.getElementById('postsContainer')

// PÁGINA DE POST
const postContainer = document.getElementById('postContainer')
const commentsContainer = document.getElementById('comments')

// PERFIL DE USUÁRIO
const profilePostsContainer = document.getElementById('profilePostsContainer')
const mainProfileContainer = document.getElementById('profileContainer')
const profilePicture = new Image()
profilePicture.src = 'https://picsum.photos/seed/3/600'

// PROCURANDO PARÂMETROS
const URL = 'https://jsonplaceholder.typicode.com/posts'
const usersURL = 'https://jsonplaceholder.typicode.com/users'
const urlSearchParams = new URLSearchParams(window.location.search);
const postId = urlSearchParams.get('id');
const userId = urlSearchParams.get('userId');
// console.log(urlSearchParams2)

function adicionarEventoBackground (elemento){
    elemento.addEventListener('mouseover', () =>{
        elemento.style.backgroundColor = 'rgba(255, 255, 255, 0.25)'
        elemento.style.border = '2px solid #fff'
    })

    elemento.addEventListener('mouseout', () => {
        elemento.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'
        elemento.style.border = 'none'
    })
}

function adicionarEventoSublinhar (elemento) {
    elemento.style.textDecoration = none

    elemento.addEventListener('mouseover', () =>{
        elemento.style.textDecoration = 'underline'
    })

    elemento.addEventListener('mouseout', () => {
        elemento.style.textDecoration = 'none'
    })
}

// Pegando todos os posts

async function getPostsData() {
    try {
        // const [respostaPosts, respostaUsuarios] = await Promise.all([
        //     fetch(URL),
        //     fetch('https://jsonplaceholder.typicode.com/users')
        // ])
        // if (respostaPosts.ok && respostaUsuarios.ok) {
            // const dadosP = await respostaPosts.json()
            // const dadosU = await respostaUsuarios.json()

            // localStorage.setItem('dadosPosts', JSON.stringify(dadosP))
            // localStorage.setItem('dadosUsuarios', JSON.stringify(dadosU))

            const dadosPosts = JSON.parse(localStorage.getItem('dadosPosts' || []))
            const dadosUsuarios = JSON.parse(localStorage.getItem('dadosUsuarios' || []))

            // console.log(dadosPost)
            loading.classList.add("hidden");

            dadosPosts.map(post => {
                const div = document.createElement('div')
                const username = document.createElement('a')
                const title = document.createElement('h2')
                const body = document.createElement('p')
                // const link = document.createElement('a')

                dadosUsuarios.filter(usuario => {
                    if (post.userId === usuario.id) {
                        return username.innerText = `@${usuario.name}`
                    }
                })
                title.innerText = post.title
                body.innerText = post.body
                // link.innerText = 'Ler mais'
                // div.setAttribute('onClick', `Post.html?id=${post.id}`)
                div.addEventListener('click', () => window.location=`Post.html?id=${post.id}`)
                username.setAttribute('href', `profile.html?userId=${post.userId}`)


                // Estilização
                
                // link.style.color = '#fff'
                // link.style.textDecoration = 'none'
                // link.style.width = '10%'

                username.style.color = '#fff'
                username.style.textDecoration = 'none'
                username.style.width = '18%'

                div.appendChild(username)
                div.appendChild(title)
                div.appendChild(body)
                // div.appendChild(link)
                div.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'
                div.style.backdropFilter = 'blur(8px)'
                div.style.display = 'flex'
                div.style.flexDirection = 'column'
                div.style.marginBottom = '1rem'
                div.style.padding = '2rem'
                div.style.borderRadius = '1rem'
                div.style.transition = '.5s ease-in-out'
                
                adicionarEventoBackground(div)
                // div.style.width = '100%'

                postsContainer.appendChild(div)
                postsContainer.style.width = '80%'
                postsContainer.style.display = 'flex'
                postsContainer.style.flexDirection = 'column'
                postsContainer.style.justifyContent = 'center'
                // postsContainer.style.alignItems = 'center'
                // postsContainer.style.width = '50rem'
                

                // console.log(body)
                // link.innerHTML = 
            })
        // }
    } catch {

    }
}

// Pegando um único post

async function getPost(id) {
    try {
        const [respostaPosts, respostaComentarios, respostaUsuarios] = await Promise.all([
            fetch(`${URL}/${id}`),
            fetch(`${URL}/${id}/comments`),
            fetch('https://jsonplaceholder.typicode.com/users')
        ])
        
        if (respostaPosts.ok && respostaComentarios.ok){
            const dadosP = await respostaPosts.json();
            const dadosC = await respostaComentarios.json();
            const dadosU = await respostaUsuarios.json();

            localStorage.setItem('dadosPost', JSON.stringify(dadosP));
            localStorage.setItem('dadosComentarios', JSON.stringify(dadosC));
            localStorage.setItem('dadosUsuarios', JSON.stringify(dadosU));

            const dadosPost = JSON.parse(localStorage.getItem('dadosPost'))
            const dadosComentarios = JSON.parse(localStorage.getItem('dadosComentarios'))
            const dadosUsuarios = JSON.parse(localStorage.getItem('dadosUsuarios'))
            
            console.log(dadosComentarios)
            console.log(dadosPost)

            loading2.classList.add('hidden')
            postContainer.classList.remove('hidden')

        
            // Postagem
            const postDiv = document.createElement('div')
            const postUserID = document.createElement('h2')
            const postTitle = document.createElement('h2')
            const postBody = document.createElement('p')

            dadosUsuarios.filter(usuario => {
                if (dadosPost.userId == usuario.id) {
                    return postUserID.innerText = `@${usuario.name}`
                }
            })
            postTitle.innerText = dadosPost.title
            postBody.innerText = dadosPost.body

            postDiv.appendChild(postUserID)
            postDiv.appendChild(postTitle)
            postDiv.appendChild(postBody)

            // Estilização

            postDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'
            postDiv.style.backdropFilter = 'blur(8px)'
            postDiv.style.borderRadius = '1rem'
            postDiv.style.padding = '1.5rem'

            // Estilização div geral

            postContainer.style.margin  = '1.5rem'

                

            // Comentários
            dadosComentarios.map(comment => {
                const commentDiv = document.createElement('div')
                const commentEmail = document.createElement('h4')
                const commentName = document.createElement('h4')
                const commentBody = document.createElement('p')

                commentEmail.innerText = comment.email
                commentName.innerText = comment.name
                commentBody.innerText = comment.body

                commentDiv.appendChild(commentEmail)
                commentDiv.appendChild(commentName)
                commentDiv.appendChild(commentBody)

                commentsContainer.appendChild(commentDiv)

                // Estilização
                commentsContainer.style.padding = '1rem'
                commentDiv.style.borderBottom = '1px solid #fff'
            })
            
            postContainer.appendChild(postDiv)
        }
    } catch {
       
    }
}


// PÁGINA DE USUÁRIOS

const usersContainer = document.getElementById('usersContainer')
const loadingUsers = document.getElementById('loadingUsers')
async function getUsersData() {
    try {
        const resposta = await fetch('https://jsonplaceholder.typicode.com/users')
        if (resposta.ok) {
            const dados = await resposta.json()
            console.log(dados)

            localStorage.setItem('dadosUsuarios', JSON.stringify(dados))
            const dadosUsuarios = JSON.parse(localStorage.getItem('dadosUsuarios') || '[]')

            if (loadingUsers) {
                loadingUsers.classList.add("hidden")
            }

            if (usersContainer) {
                dadosUsuarios.map(user => {
                    const div = document.createElement('div')
                    const name = document.createElement('a')
                    const username = document.createElement('h4')
                    const email = document.createElement('p')
                    const phone = document.createElement('p')
                    const website = document.createElement('p')

                    name.innerText = user.name
                    username.innerText = `@${user.username}`
                    email.innerText = `Email: ${user.email}`
                    phone.innerText = `Telefone: ${user.phone}`
                    website.innerText = `Website: ${user.website}`

                    div.appendChild(name)
                    div.appendChild(username)
                    div.appendChild(email)
                    div.appendChild(phone)
                    div.appendChild(website)

                    // Estilização
                    name.setAttribute('href', `profile.html?userId=${user.id}`)
                    name.style.fontSize = '1.5rem'
                    name.style.color = '#fff'
                    name.style.textDecoration = 'none'
                    name.style.width = '30%'
                    name.addEventListener('mouseover', () => {
                        name.style.textDecoration = 'underline'
                    })

                    name.addEventListener('mouseout', () => {
                        name.style.textDecoration = 'none'
                    })

                    div.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'
                    div.style.backdropFilter = 'blur(8px)'
                    div.style.display = 'flex'
                    div.style.flexDirection = 'column'
                    div.style.marginBottom = '1rem'
                    div.style.padding = '2rem'
                    div.style.borderRadius = '1rem'
                    div.style.transition = '.5s ease-in-out'

                    adicionarEventoBackground(div)

                    usersContainer.appendChild(div)
                })

                usersContainer.style.width = '80%'
                usersContainer.style.display = 'flex'
                usersContainer.style.flexDirection = 'column'
                usersContainer.style.justifyContent = 'center'
            }
        }
    } catch (error) {
        console.error(error)
    }
}

// Página de perfil

async function getProfile(userId) {
    try {
        const [respostaUsuario, respostaPostsUsuario] = await Promise.all([
            fetch(`${usersURL}/${userId}`),
            fetch(`${usersURL}/${userId}/posts`)
        ])

        const dadosPU = await respostaPostsUsuario.json()
        const dadosP = await respostaUsuario.json()

        // console.log(dadosPU)

        // localStorage.setItem('dadosUsuarios', JSON.stringify(dadosU))

        localStorage.setItem('dadosPostsUsuario', JSON.stringify(dadosPU))
        localStorage.setItem('dadosPerfil', JSON.stringify(dadosP))

        const dadosPostsUsuario = JSON.parse(localStorage.getItem('dadosPostsUsuario' || []))
        console.log(dadosPostsUsuario)
        const dadosPerfil = JSON.parse(localStorage.getItem('dadosPerfil' || []))
        const dadosPosts = JSON.parse(localStorage.getItem('dadosPosts' || []))

        let contadorTotalPosts = dadosPostsUsuario.length
        

        // DIV perfil (parte superior)
        
        const profileContainer = document.createElement('div')
        const userNameDiv = document.createElement('div')
        const countersDiv = document.createElement('div')
        const userNameCountersDiv = document.createElement('div')
        const wholeProfileDiv = document.createElement('div')
        // const pfp = document.createElement('img')
        const name = document.createElement('h2')
        const username = document.createElement('h4')
        const postsCounter = document.createElement('p')
        const commentsCounter = document.createElement('p')

        name.innerText = dadosPerfil.name
        username.innerText = dadosPerfil.username
        postsCounter.innerText = `Posts\n${contadorTotalPosts}`
        commentsCounter.innerText = 'Comentários em posts\n50'

        profilePicture.style.width = '7rem'
        profilePicture.style.height= '7rem'
        profilePicture.style.borderRadius = '4rem'

        countersDiv.style.display = 'flex'
        countersDiv.style.gap = '1.5rem'
        countersDiv.style.textAlign = 'center'

        userNameDiv.style.textAlign = 'left'

        wholeProfileDiv.style.display = 'flex'
        wholeProfileDiv.style.gap = '1rem'
        wholeProfileDiv.style.padding = '1rem'

        profileContainer.style.display = 'flex'
        profileContainer.style.flexDirection = 'column'
        profileContainer.style.gap = '.5rem'
        
        profileContainer.style.width = '100%'
        profileContainer.style.backdropFilter = 'blur(8px)'
        profileContainer.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'
        profileContainer.style.borderRadius = '1rem'
        profileContainer.style.padding = '1.5rem'

        countersDiv.appendChild(postsCounter)
        countersDiv.appendChild(commentsCounter)

        userNameDiv.appendChild(name)
        userNameDiv.appendChild(username)

        userNameCountersDiv.appendChild(userNameDiv)
        userNameCountersDiv.appendChild(countersDiv)

        wholeProfileDiv.appendChild(profilePicture)
        wholeProfileDiv.appendChild(userNameCountersDiv)
        
        
        profileContainer.appendChild(wholeProfileDiv)
        // profileContainer.appendChild(profilePicture)
        // profileContainer.appendChild(pfp)
        // profileContainer.appendChild(userNameDiv)
        // profileContainer.appendChild(countersDiv)

        mainProfileContainer.appendChild(profileContainer)


        // DIV Posts (parte inferior)
        

        dadosPostsUsuario.map(post => {
            const divPosts = document.createElement('div')
            const title = document.createElement('h2')
            const body = document.createElement('p')
            const link = document.createElement('a')

            title.innerText = post.title
            body.innerText = post.body
            link.innerText = 'Ler mais'
            link.style.color = '#fff'
            link.setAttribute('href', `Post.html?id=${post.id}`)
            // adicionarEvento(link)

            divPosts.appendChild(title)
            divPosts.appendChild(body)
            divPosts.appendChild(link)
            
            divPosts.style.borderTop = '1px solid #fff'
            divPosts.style.padding = '.5rem'
            divPosts.addEventListener('click', () => window.location = `Post.html?id=${post.id}`)

            profileContainer.appendChild(divPosts)
        })

        // console.log(dadosPostsUsuario)
        


    } catch {
        // console.error(error)
    }
}

if (postId) {
    getPost(postId);
} else if (document.getElementById('postsContainer')) {
    getPostsData();
} else if (document.getElementById('usersContainer')) {
    getUsersData();
} else if (userId) {
    getProfile(userId)
}



