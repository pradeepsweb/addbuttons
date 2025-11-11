let myLeads = []
let oldLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("save-el")
const deleteBtn = document.getElementById("delete-el")
const ulEl = document.getElementById("ul-el")
//const aEl = document.getElementById("a-el")

  
  let leadsFromLocalStorage=JSON.parse(localStorage.getItem("myLeads"))
  console.log(leadsFromLocalStorage)
  if (leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    render(myLeads)
  }

  function render(leads) {
 let listItems = ""
 for (let i = 0; i < leads.length; i++) {
    listItems += `<li>
    <a target='_blank' href='${leads[i]}'>   ${leads[i]} </a>
    </li>`
  
   //listItems += "<li><a target='_blank' href= '"+ myLeads[i] +"'>" + myLeads[i] + "</a></li>"
   //listItems += `<li><a target='_blank' href= ${myLeads[i]} > ${myLeads[i]} </a></li>`
   //listItems += "<li>"+inputEl.value + "</li>"
   }
   ulEl.innerHTML = listItems
   //console.log(listItems)
 
  }


inputBtn.addEventListener("click", function () {
  myLeads.push(inputEl.value)
  inputEl.value = ""
  localStorage.setItem("myLeads", JSON.stringify(myLeads))
  render(myLeads)

})


deleteBtn.addEventListener("dblclick", function() {
  console.log("double clicked")
  localStorage.clear()
  myLeads = []
  render(myLeads)
})



//   ulEl.innerHTML = listItems
//   console.log(listItems)
 //}
// for (i = 0; i< myLeads.length; i++){

//   ulEl.innerHTML += "<li>" + myLeads[i] + "</li>"

// }
//  function renderLead() {
//    let listItem = "<li>" + inputEl.value + "</li>"
//    ulEl.innerHTML += listItem
//  }

//function renderLead() {
  // let listItems = ""
  // for (let i = 0; i < myLeads.length; i++) {
    // listItems += "<li>" + myLeads[i] + "</li>"
  // }

//   ulEl.innerHTML = listItems
//   console.log(listItems)
 //}
