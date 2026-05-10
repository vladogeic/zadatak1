import { useEffect, useState } from "react"
import VozneService from "../../services/voznje/VozneService"

export default function VoznePregled(){

    const [voznje, setVoznje] = useState([])

    useEffect(()=>{
        ucitajVoznje()
    },[])

    async function ucitajVoznje() {
        await VozneService.get().then((odgovor)=>{
            setVoznje(odgovor.data)
        })
    }

    return(
        <>
        <ol>
            {voznje && voznje.map((voznja)=>(
                <li key={voznja.sifra}>
                    {voznja.klijent} — {voznja.adresaPolazista} → {voznja.adresaOdredista} — {voznja.cijena.toFixed(2)} € — {voznja.vrijemeZavrsetka ? 'Završeno' : 'U tijeku'}
                </li>
            ))}
        </ol>
        </>
    )
}
