const useText = (text: string | null = "") => {
  let currentText: string  = text === null ? "" : text;
  const phoneFormat = () => {
    let dial = "";
    let phone = "";
    let format = "";
    let country = ""    
    let reverse = Array.from(currentText).reverse().join("");    
    phone = reverse.substring(0, 10);
    phone = Array.from(phone).reverse().join("");
    dial = currentText.length > 10 ? currentText.substring(1, currentText.length - phone.length) : "";    
    if (phone.length >3 && phone.length <10) format = `${dial}${phone}`;
    if(phone.length <=3) format = ``;
    else
      format = `+${dial} (${phone.substring(0, 3)}) ${phone.substring(3, 6)} ${phone.substring(6, 8)} ${phone.substring(8, 10)}`;
    switch (dial) {
      case "1":
        country = "USA";
        break;
      case "52":
        country = "MEX";
        break;        
      case "51":
        country = "PER";
        break;
      default:
        country = "placeholder";
        break;
    }
    return { dial, phone, format, country }
  }
  const setText = (text: string) => {
    currentText = text;
  }
  const formatOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  };
  const dateFormat = (text: string) => {
    return new Date(text).toLocaleDateString('en-GB', formatOptions)
  }
  return { dateFormat, phoneFormat, setText };
}

export default useText;
