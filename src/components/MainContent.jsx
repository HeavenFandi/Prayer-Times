import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Prayer from "./Prayer";
import Dawn from "../assets/الفجر.png";
import Dhuhr from "../assets/الظهر.png";
import Asr from "../assets/العصر.png";
import Maghrib from "../assets/المغرب.png";
import Isha from "../assets/المساء.png";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import "moment/dist/locale/ar-dz";

moment.locale("ar");
export default function MainContent() {
  const [remainingTime, setRemainingTime] = useState("");
  const [nextPrayerIndex, setNextPrayerIndex] = useState(2);
  const [timings, setTimings] = useState({
    Asr: "14:48",
    Dhuhr: "11:49",
    Fajr: "05:07",
    Isha: "18:38",
    Maghrib: "17:08",
  });
  const [selectedCity, setSelectedCity] = useState({
    apiName: "Makkah al Mukarramah",
    displayName: "مكة المكرمة",
  });
  const [today, setToday] = useState("");
  const avilableCities = [
    {
      displayName: "مكة المكرمة",
      apiName: "Makkah al Mukarramah",
    },
    {
      displayName: "الرياض",
      apiName: "Riyadh",
    },
    {
      displayName: "الدمام",
      apiName: "Dammam",
    },
  ];
  const prayersArray = [
    { key: "Fajr", displayName: "الفجر" },
    { key: "Dhuhr", displayName: "الظهر" },
    { key: "Asr", displayName: "العصر" },
    { key: "Maghrib", displayName: "المغرب" },
    { key: "Isha", displayName: "العشاء" },
  ];
  const getTimes = async () => {
    const response = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?country=SA&city=${selectedCity.apiName}`
    );

    setTimings(response.data.data.timings);
  };
  useEffect(() => {
    getTimes();
  }, [selectedCity]);

  useEffect(() => {
    let interval = setInterval(() => {
      console.log("calling timer");
      setupCountdownTimer();
    }, 1000);
    const t = moment();
    setToday(t.format("MMM Do YYYY | h:mm"));
    return () => clearInterval(interval);
  }, [timings]);
  const setupCountdownTimer = () => {
    const momentNow = moment();
    let prayerIndex = 2;

    if (
      momentNow.isAfter(moment(timings["Fajr"], "hh:mm")) &&
      momentNow.isBefore(moment(timings["Dhuhr"], "hh:mm"))
    ) {
      prayerIndex = 1;
    } else if (
      momentNow.isAfter(moment(timings["Dhuhr"], "hh:mm")) &&
      momentNow.isBefore(moment(timings["Asr"], "hh:mm"))
    ) {
      prayerIndex = 2;
    } else if (
      momentNow.isAfter(moment(timings["Asr"], "hh:mm")) &&
      momentNow.isBefore(moment(timings["Maghrib"], "hh:mm"))
    ) {
      prayerIndex = 3;
    } else if (
      momentNow.isAfter(moment(timings["Sunset"], "hh:mm")) &&
      momentNow.isBefore(moment(timings["Isha"], "hh:mm"))
    ) {
      prayerIndex = 4;
    } else {
      prayerIndex = 0;
    }
    setNextPrayerIndex(prayerIndex);
    const nextPrayerObject = prayersArray[nextPrayerIndex];
    const nextPrayerTime = timings[nextPrayerObject.key];
    const nextPrayerTimeMoment = moment(nextPrayerTime, "hh:mm");
    let remainingTime = moment(nextPrayerTime, "hh:mm").diff(momentNow);
    if (remainingTime < 0) {
      const midnightDiff = moment("23:59:59", "hh:mm:ss").diff(momentNow);
      const fajrToMidnightDiff = nextPrayerTimeMoment.diff(
        moment("00:00:00", "hh:mm:ss")
      );

      const totalDiffernce = midnightDiff + fajrToMidnightDiff;

      remainingTime = totalDiffernce;
    }

    const durationRemainingTime = moment.duration(remainingTime);
    setRemainingTime(
      `${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}`
    );
  };
  const handleCityChange = (event) => {
    const cityObject = avilableCities.find((city) => {
      return city.apiName == event.target.value;
    });

    setSelectedCity(cityObject);
  };

  return (
    <>
      {/* TOP ROW */}
      <Grid container>
        <Grid size={6}>
          <div>
            <h2>{today}</h2>
            <h1>{selectedCity.displayName}</h1>
          </div>
        </Grid>
        <Grid size={6}>
          <div>
            <h2>متبقي حتى صلاة {prayersArray[nextPrayerIndex].displayName}</h2>
            <h1>{remainingTime}</h1>
          </div>
        </Grid>
      </Grid>
      {/* TOP ROW */}
      {/* DIVIDER */}
      <Divider style={{ borderColor: "white", opacity: "0.1" }} />
      {/* DIVIDER */}
      {/* PARYER ROW */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent={"space-around"}
        style={{ marginTop: "50px" }}
      >
        <Prayer name={"الفجر"} time={timings.Fajr} image={Dawn} />
        <Prayer name={"الضهر"} time={timings.Dhuhr} image={Dhuhr} />
        <Prayer name={"العصر"} time={timings.Asr} image={Asr} />
        <Prayer name={"المغرب"} time={timings.Maghrib} image={Maghrib} />
        <Prayer name={"العشاء"} time={timings.Isha} image={Isha} />
      </Stack>
      {/* PARYER ROW */}
      {/* SELECT ROW */}
      <Stack
        direction="row"
        spacing={2}
        justifyContent={"center"}
        style={{ marginTop: "40px" }}
      >
        <FormControl style={{ width: "20%" }}>
          <InputLabel id="demo-simple-select-label ">
            {" "}
            <span style={{ color: "white" }}>المدينة</span>
          </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            label="المدينة"
            onChange={handleCityChange}
          >
            {avilableCities.map((city) => {
              return (
                <MenuItem value={city.apiName} key={city.apiName}>
                  {city.displayName}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      </Stack>
      {/* SELECT ROW */}
    </>
  );
}
