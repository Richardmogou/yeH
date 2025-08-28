const formatDate=(dateString: any)=>{
    if(!dateString) return undefined;
    const months=[
        "january",
        "February",
        "March", 
        "April", 
        "May",
         "June",
        "July",
        "August",
         "Septembre",
         "Octobre",
         "Novembre",
         "Decembre"
    ];
    const date = new Date(dateString);
    const day= date.getDate();
    const month=months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`
}
const formatDateWithTime=(dateString:any)=>{
    if(!dateString) return undefined;
    const date= new Date(dateString);
    if (isNaN(date.getTime())) return undefined;
   const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
    };
    
    return date.toLocaleString('en-US', options);
}
export {formatDate, formatDateWithTime}