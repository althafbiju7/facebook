function handleform(event) {
    event.preventdefault()

    let isValid=true

    let unamee=document.getElementById("uname").value.trim()
    let umail=document.getElementById("pmail").value.trim()
    let unumber=document.getElementById("upswd").value.trim()

    document.getElementById("unamespan").textContent=""
    document.getElementById("pmailspan").textContent=""
    document.getElementById("upswdspan").textContent=""

      if (!unamee.match(/^[a-zA-Z0-9._]+$/)) {
        document.getElementById("unamespan").textContent = "Please enter a valid username"
        isValid = false
    }

    if (!umail.match(/^[a-zA-Z0-9._]+$/)) {
        document.getElementById("pmailspan").textContent = "Please enter a valid username"
        isValid = false
    }

    if (!unumber.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        document.getElementById("upswdspan").textContent = "password must contain at least 8 characters"
        isValid = false
    }
    
}