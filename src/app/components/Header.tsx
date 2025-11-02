

export default function Header({text}:{text:"string"}){
    return(
        <section className="bg-[#0E0E0E] p-10 text-center justify-center">
        <h1 className="text-[40px] uppercase font-medium">{text}</h1>
        </section>
    )
}