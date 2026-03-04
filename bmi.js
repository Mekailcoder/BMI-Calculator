const gender = document.querySelector("#gender");
const height = document.querySelector("#height");
const weight = document.querySelector("#weight");
const btn = document.querySelector(".cal-btn");
const data = document.querySelector("h1");
const inpu_name = document.querySelector("#name");

btn.addEventListener("click", () => {
  const heightValue = Number(height.value);
  const weightValue = Number(weight.value);
  const genderValue = gender.value;

  if (isNaN(heightValue) || heightValue <= 0) {
    alert("Enter valid height");
    return;
  }

  if (isNaN(weightValue) || weightValue <= 0) {
    alert("Enter valid weight");
    return;
  }

  if (!genderValue) {
    alert("Select gender");
    return;
  }

  const heightMeter = heightValue / 100;
  const bmi = weightValue / (heightMeter * heightMeter);
  const finalBmi = Number(bmi.toFixed(2));

  if (finalBmi < 18.5) {
    data.textContent = `${finalBmi} Underweight`;
    data.style.color = "orange";
  } else if (finalBmi >= 18.5 && finalBmi <= 24.9) {
    data.textContent = `${finalBmi} Normal Weight`;
    data.style.color = "lightgreen";
  } else if (finalBmi >= 25 && finalBmi <= 29.9) {
    data.textContent = `${finalBmi} Overweight`;
    data.style.color = "gold";
  } else {
    data.textContent = `${finalBmi} Obese`;
    data.style.color = "lightcoral";
  }
  let records = JSON.parse(localStorage.getItem("bmiRecords")) || [];

  records.push({
    height: heightValue,
    weight: weightValue,
    gender: genderValue,
    bmi: finalBmi,
    date: new Date().toLocaleString(),
  });

  localStorage.setItem("bmiRecords", JSON.stringify(records));
  height.value = "";
  weight.value = "";
  gender.value = "";
  inpu_name.value = "";
});
