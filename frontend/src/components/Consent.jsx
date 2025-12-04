import React from 'react'
import '../assets/css/consent_css.css'

const Consent = () => {
  return (
    <>
        <div className="form-container">
            <div className="title-bar">
                <p className='form-title'>Privacy and policy</p>
            </div>

            <div className="content">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe soluta in voluptas rerum vero nesciunt. 
                Sequi ratione adipisci earum accusantium quis! Porro explicabo, atque non ad maiores et ratione tempore asperiores ea voluptatum alias. 
                Necessitatibus,aut nam voluptates vel corporis est nostrum facilis molestiae accusamus tempora enim non 
                maiores aliquid cumque quas illo ducimus ratione nisi laboriosam sed error voluptate distinctio! 
                Voluptatem reiciendis beatae omnis praesentium animi recusandae accusantium officia obcaecati fugit numquam quasi, 
                dicta veritatis modi consequuntur delectus enim iusto iste ipsum explicabo. Mollitia fugit in iusto culpa laborum earum 
                vitae alias consequatur vero cumque rem, accusamus nulla sequi!
            </div>

            <div className="form-area">
                <form action="">
                    <input type="checkbox" />I agree with terms and conditions
                    <button className='submit' type='submit'>Submit</button>
                </form>
            </div>
        </div>
    </>
  )
}

export default Consent