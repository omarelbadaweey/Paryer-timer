// import { useState } from "react"
import { useEffect, useState } from "react"
import Prayer from "./components/Prayer"


function App() {
  const [PrayerTimes , setPrayerTimes] = useState({})
  const [date , setdate] = useState({})
  const [city , setcity] = useState('cairo')
  const cities = [
    { name: "القاهره", value: "cairo" },
    { name: "الاسكندريه", value: "alex" },
    { name: "الجيزه", value: "giza" },
    { name: "طنطا", value: "tanta" },
    { name: "المنصوره", value: "mansoura" },
    { name: "الزقازيق", value: "zagazig" },
    { name: "السويس", value: "suez" },
  ]
  useEffect(() =>{
    const fetchPrayerTimes = async () =>{
      try{
        const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Eg&country=${city}`)
        const data_prayer = await response.json();
        setPrayerTimes(data_prayer.data.timings);
        setdate(data_prayer.data.date.gregorian);
        // console.log(data_prayer);
      } catch(error){
      alert("حدث خطأ ما، يرجى المحاولة مرة أخرى."+error.message)
    }
    }
    fetchPrayerTimes();
  },[city])

  const FormatTime = (time) => {
    if(!time) return "00:00";
    let [hours, minutes] = time.split(':').map(Number);
    const perd = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; 
    return ` ${hours}:${minutes >= 10 ? minutes : '0' + minutes} ${perd}`;
  }

  return (
    <section className="min-h-[100vh] flex items-center bg-image">
      <div className="w-[350px] sm:w-[450px] mr-auto ml-auto md:mr-[15%] p-[20px] bg-[#332a224e] backdrop-blur-[10px] rounded-[10px] text-white border-1 border-[#ffffff36]">
        <div className=" flex justify-between pb-4 border-b border-[#ffffff36] mb-3">
          <div className="city">
            <h3 className="text-xl font-bold">المدينة</h3>
            <select onChange={(e) => setcity(e.target.value)} className=" cursor-pointer w-[180px] sm:w-[220px] rounded-[10px] py-1 px-3 bg-[#854130] text-[18px] mt-[10px] outline-none border border-[#d7d7d74e]">

              {
                cities.map((city) => (
                  <option key={city.value} value={city.value}>{city.name}</option>
                ))
              }

            </select>
          </div>
          <div className="w-[120px] sm:w-[150px] text-right">
            <h3 className="text-xl">التاريخ</h3>
            <h4 className="text-xl mt-1">{date.date}</h4>
          </div>
        </div>
        <Prayer name="الفجر" time={FormatTime(PrayerTimes.Fajr)}/>
        <Prayer name="الظهر" time={FormatTime(PrayerTimes.Dhuhr)}/>
        <Prayer name="العصر" time={FormatTime(PrayerTimes.Asr)}/>
        <Prayer name="المغرب" time={FormatTime(PrayerTimes.Maghrib)}/>
        <Prayer name="العشاء" time={FormatTime(PrayerTimes.Isha)}/>
      </div>
    </section>
  )
}

export default App