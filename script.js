
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

// JOB DATABASE
// Sample listings are demonstrations only.

let jobs = [
  {
    business: "Creative Studio",
    title: "Graphic Designer",
    city: "Lahore",
    skills: ["graphic design", "photoshop", "logo design"],
    type: "Full-time",
    salary: "Not specified",
    description: "Create graphics and visual designs.",
    phone: ""
  },
  {
    business: "Digital Solutions",
    title: "Web Developer",
    city: "Remote",
    skills: ["html", "css", "javascript", "web development"],
    type: "Remote",
    salary: "Not specified",
    description: "Build and maintain websites.",
    phone: ""
  },
  {
    business: "Learning Academy",
    title: "Mathematics Teacher",
    city: "Bahawalpur",
    skills: ["mathematics", "teaching", "education"],
    type: "Part-time",
    salary: "Not specified",
    description: "Teach mathematics to students.",
    phone: ""
  }
];

// HELPER: CREATE HTML ELEMENTS SAFELY

function makeElement(tag, className, content) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (content !== undefined) {
    element.textContent = content;
  }

  return element;
}

// DISPLAY JOB LISTINGS

function displayJobs(list) {
  const jobList = document.getElementById("jobList");

  jobList.replaceChildren();

  if (list.length === 0) {
    jobList.appendChild(
      makeElement("p", "message", "No matching jobs found.")
    );
    return;
  }

  list.forEach(job => {
    const card = makeElement("article", "job-card");

    card.appendChild(
      makeElement("span", "job-type", job.type)
    );

    card.appendChild(
      makeElement("h3", "", job.title)
    );

    card.appendChild(
      makeElement("p", "", job.business)
    );

    card.appendChild(
      makeElement("p", "", job.city)
    );

    card.appendChild(
      makeElement("p", "job-salary", "Salary: " + job.salary)
    );

    card.appendChild(
      makeElement("p", "", job.description)
    );

    card.appendChild(
      makeElement(
        "p",
        "",
        "Required skills: " + job.skills.join(", ")
      )
    );

    if (job.phone) {
      const callButton = makeElement(
        "a",
        "call-button",
        "☎ Call Employer"
      );

      callButton.href = "tel:" + job.phone;
      card.appendChild(callButton);
    } else {
      card.appendChild(
        makeElement(
          "p",
          "message",
          "Demonstration listing: contact unavailable."
        )
      );
    }

    jobList.appendChild(card);
  });
}

displayJobs(jobs);

// EMPLOYER JOB POSTING

const employerForm = document.getElementById("employerForm");
const employerMessage = document.getElementById("employerMessage");

employerForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const data = new FormData(employerForm);

  const rawPhone = data.get("phone").trim();

  // Allow international phone number characters only.

  if (!/^\+?[0-9\s()-]{7,20}$/.test(rawPhone)) {
    employerMessage.textContent =
      "Please enter a valid contact number.";
    return;
  }

  const phone = rawPhone.replace(/[\s()-]/g, "");

  const newJob = {
    business: data.get("business").trim(),
    phone: phone,
    city: data.get("city"),
    title: data.get("title").trim(),
    skills: data.get("skills")
      .split(",")
      .map(skill => skill.trim().toLowerCase())
      .filter(Boolean),
    type: data.get("type"),
    salary: data.get("salary").trim() || "Not specified",
    description: data.get("description").trim()
  };

  jobs.push(newJob);

  displayJobs(jobs);

  employerMessage.textContent =
    "Your vacancy has been added to this demonstration website.";

  employerForm.reset();

  document.getElementById("jobs").scrollIntoView({
    behavior: "smooth"
  });
});

// JOB SEARCH

const jobSearch = document.getElementById("jobSearch");

jobSearch.addEventListener("submit", function(event) {
  event.preventDefault();

  const query = document.getElementById("searchInput")
    .value.trim().toLowerCase();

  const location = document.getElementById("locationSearch")
    .value.trim().toLowerCase();

  const filteredJobs = jobs.filter(job => {

    const searchableText = [
      job.title,
      job.business,
      job.description,
      ...job.skills
    ].join(" ").toLowerCase();

    const matchesQuery =
      !query || searchableText.includes(query);

    const matchesLocation =
      !location ||
      job.city.toLowerCase().includes(location) ||
      job.city.toLowerCase() === "remote";

    return matchesQuery && matchesLocation;
  });

  displayJobs(filteredJobs);

  document.getElementById("searchMessage").textContent =
    filteredJobs.length + " matching opportunities found.";

  document.getElementById("jobs").scrollIntoView({
    behavior: "smooth"
  });
});

// CANDIDATE MATCHING

const candidateForm = document.getElementById("candidateForm");
const matchResults = document.getElementById("matchResults");

candidateForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const data = new FormData(candidateForm);

  const candidateSkills = [
    data.get("mainSkill"),
    ...data.get("skills").split(",")
  ]
  .map(skill => skill.trim().toLowerCase())
  .filter(Boolean);

  const candidateCity = data.get("city").trim().toLowerCase();

  const matches = jobs.map(job => {

    const matchingSkills = job.skills.filter(skill =>
      candidateSkills.some(candidateSkill =>
        candidateSkill.includes(skill) ||
        skill.includes(candidateSkill)
      )
    );

    return {
      job,
      matchingSkills
    };

  }).filter(result => result.matchingSkills.length > 0)
    .sort((a, b) =>
      b.matchingSkills.length - a.matchingSkills.length
    );

  matchResults.replaceChildren();

  matchResults.appendChild(
    makeElement("h3", "", "Your Matching Opportunities")
  );

  if (matches.length === 0) {
    matchResults.appendChild(
      makeElement(
        "p",
        "",
        "No matching vacancies are currently available."
      )
    );
    return;
  }

  matches.forEach(result => {

    const card = makeElement("div", "match-card");

    card.appendChild(
      makeElement("h4", "", result.job.title)
    );

    card.appendChild(
      makeElement("p", "", result.job.business)
    );

    card.appendChild(
      makeElement(
        "p",
        "",
        "Location: " + result.job.city
      )
    );

    card.appendChild(
      makeElement(
        "p",
        "",
        "Matching skills: " + result.matchingSkills.join(", ")
      )
    );

    if (result.job.phone) {
      const call = makeElement(
        "a",
        "call-button",
        "☎ Call Employer"
      );

      call.href = "tel:" + result.job.phone;
      card.appendChild(call);
    }

    matchResults.appendChild(card);
  });

  matchResults.scrollIntoView({
    behavior: "smooth"
  });
});
