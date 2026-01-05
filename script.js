let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn =document.getElementById("input-btn")
const ulEl =document.getElementById("ul-el")
const deleteBtn = document.getElementById ("delete-btn")
const tabBtn = document.getElementById("tab-btn")
const leadsFromLocalStorage= JSON.parse(localStorag.getItem)

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tab){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})

function render(leads) {

    let listItems =""
    for(let i=0; i < leads.length; i ++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTMLL = listItems
}
    
inputBtn.addEventListener("click", function(){
    myLeads.push(inputEl.value)
        inputEl.value = ""
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
})

deleteBtn.addEventListener("dblcick", function() {
    localStorage.clear
    myLeads = []
    render(myLeads)
})
