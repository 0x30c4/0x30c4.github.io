
const boldPoint = `<p align="left"> &#x274F; $LINE</p>`



const bdyProj = `
  <h3 class="subheading" align="center">
    $JOB_TITLE
  </h3>
  <p align="center">
    <a href="$SITE" target="_blank">
      <b>$NAME</b>
    </a>
    <br>

    <a href="$gitrepo" target="_blank">
      <b>GitHub Repo</b>
    </a>


    <br />
    <br />
    $WORKING_PERIOD
  </p>
  <div class="separator"></div>
  $LINES
  <div class="separator"></div>
`
const bdy = `
  <h3 class="subheading" align="center">
    $JOB_TITLE
  </h3>
  <p align="center">
    at
    <a href="$SITE" target="_blank">
      <b>$NAME</b>
    </a>
    <br />
    $WORKING_PERIOD
  </p>
  <div class="separator"></div>
  $LINES
  <div class="separator"></div>
`

const skills = `
<h5 class="subheading" align="center">
              &#x274F;
  $value
            </h5>
            <div class="separator"></div>
`

function sk(data) {
  var s = ""
  for (const key in data) {
    var a = key + " : " + data[key]
    document.getElementById("skills").innerHTML += skills.replace("$value", a);

  }

}

function makeBdyProj(element) {

  var bdy_ = ""
  var exp = ""
  var jt = element.name
  var name = element.live_link
  var url = element.live_link
  var gh = element.github
  var timePeriod = "From " + element.start + " - " + element.end


  element.description.forEach(elem => {
    exp += boldPoint.replace("$LINE", elem);
  });

  bdy_ = bdyProj.replace("$LINES", exp)
  bdy_ = bdy_.replace("$WORKING_PERIOD", timePeriod)
  bdy_ = bdy_.replace("$NAME", name)
  bdy_ = bdy_.replace("$SITE", url)
  bdy_ = bdy_.replace("$JOB_TITLE", jt)
  bdy_ = bdy_.replace("$gitrepo", gh)
  return bdy_
}


function makeBdy(element) {

  var bdy_ = ""
  var exp = ""
  var jt = element.job_title + " (" + element.job_type + ")"
  var name = element.company
  var url = element.company_site
  var timePeriod = "From " + element.start + " - " + element.end

  element.responsibilities.forEach(elem => {
    exp += boldPoint.replace("$LINE", elem);
  });

  bdy_ = bdy.replace("$LINES", exp)
  bdy_ = bdy_.replace("$WORKING_PERIOD", timePeriod)
  bdy_ = bdy_.replace("$NAME", name)
  bdy_ = bdy_.replace("$SITE", url)
  bdy_ = bdy_.replace("$JOB_TITLE", jt)
  return bdy_
}



fetch("/data.json")
  .then(response => response.json())
  .then(json => {

    document.getElementById("description").innerText = json.summary

    json.experiences.forEach(element => {
      document.getElementById("experiences").innerHTML += makeBdy(element)
    });


    json.projects.forEach(element => {
      document.getElementById("projects").innerHTML += makeBdyProj(element)
    });

    sk(json.skills)

  })
  .catch(error => console.error('Error fetching data:', error));
