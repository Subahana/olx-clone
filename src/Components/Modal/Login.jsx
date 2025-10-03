import { Modal, ModalBody, Carousel } from "flowbite-react"
import google from '../../assets/google.png'
import mobile from '../../assets/mobile.svg'
import guitar from '../../assets/guita.png'
import love from '../../assets/love.png'
import avatar from '../../assets/avatar.png'
import close from '../../assets/close.svg'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import { auth, provider } from "../Firebase/Firebase"
import { useState } from "react"

const Login = ({toggleModal, status}) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLogin, setIsLogin] = useState(true);
    const [showEmailForm, setShowEmailForm] = useState(false);
    const [error, setError] = useState("");

    const handleClick = async()=>{
    try {

     const result =   await signInWithPopup(auth,provider);
        toggleModal();
        console.log('User' , result.user);
    } catch (error) {
        console.log(error);
        
    }
   }
    const handleEmailAuth = async (e) => {
    e.preventDefault();
    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }
      toggleModal();
      console.log('User', userCredential.user);
    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  };
  return (
    <div>
            <Modal theme={{
                "content": {
                    "base": "relative w-full p-4 md:h-auto",
                    "inner": "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700"
                },
            }} onClick={toggleModal} className="bg-black rounded-none" position={'center'} show={status} size="md" popup={true}>
                <div onClick={(event)=> event.stopPropagation()}   className="p-6 pl-2 pr-2 bg-white">
                    <img onClick={toggleModal} className="w-6 absolute z-10 top-4 right-4 cursor-pointer" src={close} alt="" />
                    <Carousel slide={false} theme={{
                        "indicators": {
                            "active": {
                                "off": "bg-gray-300",
                                "on": "bg-teal-300"
                            },
                            "base": "h-2 w-2 rounded-full",
                            "wrapper": "absolute bottom-2 left-1/2 flex -translate-x-1/2 space-x-3"
                        },
                        "scrollContainer": {
                            "base": "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth",
                            "snap": "snap-x"
                        }, "control": {
                            "base": "inline-flex items-center justify-center bg-transparent",
                            "icon": "w-8 text-black dark:text-black"
                        },
                    }}  onClick={(event)=>{event.stopPropagation()}}   className="w-full h-56 pb-5 rounded-none">
                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={guitar} alt="Car Image 1" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Help us become one of the safest place to buy and sell.</p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={love} alt="Car Image 2" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Close deals from the comfort of your home.</p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <img className="w-24 pb-5" src={avatar} alt="Car Image 3" />
                            <p style={{ color: '#002f34' }} className=" w-60 sm:w-72 text-center pb-5 font-semibold">Keep all your favorites in one place.</p>
                        </div>
                    </Carousel>
                </div>

                <ModalBody className="bg-white h-96 p-0 rounded-none" onClick={(event)=> {event.stopPropagation()}} >

          <div className="p-6 pt-0 flex flex-col items-center">
            {!showEmailForm ? (
              <>
                <div className="flex items-center justify-start rounded-md border-2 border-solid border-black p-5 pl-4 relative h-8 mb-4 cursor-pointer" onClick={() => setShowEmailForm(true)}>
                  <img className="w-6 mr-2" src={mobile} alt="" />
                  <p className="text-sm font-bold">Continue with Email</p>
                </div>
                <div className="flex items-center justify-center rounded-md border-2 border-solid border-gray-300 p-5 relative h-8 cursor-pointer active:bg-teal-100" onClick={handleClick}>
                  <img className="w-7 absolute left-2" src={google} alt="" />
                  <p className="text-sm text-gray-500">Continue with Google</p>
                </div>
              </>
            ) : (
              <form className="flex flex-col w-full px-4" onSubmit={handleEmailAuth}>
                {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mb-4 p-2 border border-gray-300 rounded"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mb-4 p-2 border border-gray-300 rounded"
                  required
                />
                <button type="submit" className="bg-teal-500 text-white p-2 rounded font-semibold">
                  {isLogin ? "Login" : "Sign Up"}
                </button>
                <p className="text-sm pt-3 text-center cursor-pointer text-blue-600" onClick={() => {setIsLogin(!isLogin); setError("")}}>
                  {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </p>
              </form>
            )}

            {!showEmailForm && (
              <div className="pt-5 flex flex-col items-center justify-center">
                <p className="font-semibold text-sm">OR</p>
                <p className="font-bold text-sm pt-3 underline underline-offset-4 cursor-pointer" onClick={() => setShowEmailForm(true)}>
                  Login with Email
                </p>
              </div>
            )}

            <div className="pt-10 sm:pt-20 flex flex-col items-center justify-center">
              <p className="text-xs">All your personal details are safe with us.</p>
              <p className="text-xs pt-5 text-center">
                If you continue, you are accepting <span className="text-blue-600">OLX Terms and Conditions and Privacy Policy</span>
              </p>
            </div>
          </div>
                </ModalBody>
            </Modal>
        </div>
  )
}

export default Login