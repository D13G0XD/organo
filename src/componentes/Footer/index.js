import './Footer.css'

const Footer = () => {

    return(
        <footer className='footer'>
            <section >
                <ul>
                    <li>
                        <a href='https://www.facebook.com/' target='_blank'><img src='images/fb.png' alt='logo facebook'></img></a>
                    </li>

                    <li>
                        <a href='https://x.com/' target='_blank'><img src='images/tw.png' alt='logo X'></img></a>
                    </li>

                    <li>
                        <a href='https://instagram.com/' target='_blank'><img src='images/ig.png' alt='logo X'></img></a>
                    </li>

                </ul>
            </section>
            <section>
                <img src='images/logo.png'></img>
            </section>
            <section className='author'>
                <p>Desenvolvido por Alura</p>
            </section>
        </footer>

       
    )


}

export default Footer