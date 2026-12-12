const url =
  "https://raw.githubusercontent.com/hunafazaky/koda-b11-weekly1/refs/heads/main/store/data.json";
const response = await fetch(url);
const data = await response.json();

export { data };
