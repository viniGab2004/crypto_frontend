import Lottie from "lottie-react";
import animationData from "../../assets/Searching.json";

const Section = () => {
    return(
        <section className="flex flex-row w-full h-full p-3.5 mt-4">
            <div className="w-[50%] flex flex-col justify-center px-32">
                <h1 className="text-5xl font-bold text-emerald-700">Criptografe de forma segura</h1>
                <p className="text-xl mt-4 text-gray-600 w-[98%]">
                    Bem-vindo ao Crypto, sua plataforma de criptografia segura e confiável.
                    Não armazenamos seus dados. Todo o conteúdo é criptografado instantaneamente, 
                    garantindo total privacidade e proteção.
                </p>
                <button className="mt-6 bg-emerald-500 text-white px-6 py-3 rounded-lg w-[35%] cursor-pointer hover:bg-emerald-600 transition-colors">
                    Começar Agora
                </button>
            </div>
            <div className="w-[50%] flex items-center justify-center">
                <Lottie animationData={animationData} loop={true} className="w-[75%] h-[75%]" />
            </div>
        </section>
    )
}

export default Section;