// date and time
const dateAndTime = () => {
  const dateAndTimeNow = new Date();
  const updateDate = dateAndTimeNow.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const updateTime = dateAndTimeNow.toLocaleTimeString("id-ID");
  const date = document.getElementById("date");
  const time = document.getElementById("time");
  date.textContent = updateDate;
  time.textContent = updateTime;
};
dateAndTime();
setInterval(dateAndTime, 1000);

// add job
let dataJob = [];

// data done job
let dataDoneJob = [];

// edit job
let editJobByIndex = null;

// function add data user
const addJob = (data) => {
  dataJob = [data, ...dataJob];
  console.log(dataJob);
  renderJobList();
};

// function delete all job
const deleteAllDaftarJob = () => {
  dataJob = [];
  renderJobList();
};

// function render delete all job
const renderDeleteDaftarJob = () => {
  const deleteDaftarJob = document.getElementById("deleteDaftarJob");
  deleteDaftarJob.addEventListener("click", () => {
    deleteAllDaftarJob();
  });
};
renderDeleteDaftarJob();

// delete all done job
const deleteAllDoneJobs = () => {
  dataDoneJob = [];
  renderDataDoneJob();
};

// function render delete all done job
const renderdeleteAllDoneJob = () => {
  const deleteAllDoneJob = document.getElementById("deleteAllDoneJob");
  deleteAllDoneJob.addEventListener("click", () => {
    deleteAllDoneJobs();
  });
};
renderdeleteAllDoneJob();

// function delete Job
const deleteJob = (index) => {
  dataJob = dataJob.filter((_, i) => {
    return i !== index;
  });
};

// function edit data
const editJob = (index, data) => {
  dataJob[index] = {
    ...dataJob[index],
    ...data,
  };
};

// function date in job item
const dateInJobItem = (currentDateJob) => {
  const dateAndTimeJob = new Date(currentDateJob);

  const jobDate = dateAndTimeJob.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return jobDate;
};

// function render daftar job
const renderJobList = (jobs = dataJob) => {
  const showJob = document.querySelector(".daftarJob .showJob");
  showJob.innerHTML = "";

  if (jobs.length === 0) {
    const p = document.createElement("p");
    p.textContent = "Belum ada target pekerjaan";
    p.style.textAlign = "center";
    p.style.color = "#9cafaa";
    p.style.fontStyle = "italic";
    showJob.appendChild(p);
  } else {
    jobs.forEach((item, index) => {
      const listItem = document.createElement("div");
      listItem.classList.add("listItem");

      listItem.innerHTML = `
               <div class="contentJobItem">
                  <div class="titleItemJob">
                    <input type = "checkbox">
                    <label>${item.job}</label>
                  </div>
                  <div class="detailItemJob">
                    <p class="levelJobItem">${item.priority}</p>
                    <p class="dateJobItem">${dateInJobItem(item.dateJob)}</p>
                    <p class="descJobItem">${item.descJob}</p>
                  </div>
                </div>
                <div class="buttonJobItem">
                  <button type="button" class="deleteJobItem">Hapus</button>
                  <button type="button" class="editJobItem">Edit</button>
                </div> `;

      // render checkbox
      const checkbox = listItem.querySelector("input[type='checkbox']");
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          dataDoneJob = [item, ...dataDoneJob]; // pindakan data ke done
          deleteJob(index); // delete dari daftar job aktif

          // render ulang
          renderJobList();
          renderDataDoneJob();
        }
      });

      // render delete job
      const deleteJobItem = listItem.querySelector(".deleteJobItem");
      deleteJobItem.addEventListener("click", () => {
        deleteJob(index);
        renderJobList();
      });
      // render edit Job
      const editJobItem = listItem.querySelector(".editJobItem");
      editJobItem.addEventListener("click", () => {
        const jobData = dataJob[index];

        // isi data lama di form
        formInputJob.job.value = jobData.job;
        formInputJob.priority.value = jobData.priority;
        formInputJob.dateJob.value = jobData.dateJob;
        formInputJob.descJob.value = jobData.descJob;

        editJobByIndex = index; // simpan index data
        saveJob.textContent = "Update";
        titleForm.textContent = "✏️ Yuk, ubah pekerjaanmu";
        formInputJob.style.border = "0.9px solid #0046ff";

        // scroll otomatis dan auto focus input job
        formInputJob.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      showJob.appendChild(listItem);
    });
  }
};

renderJobList();

// function filter job base on date
const filterJobByDate = () => {
  const btnFilterDate = document.getElementById("btnFilterDate");
  const btnBack = document.getElementById("btnBack");
  const baseOnDate = document.getElementById("baseOnDate");

  btnFilterDate.addEventListener("click", () => {
    const selectedDate = baseOnDate.value;
    const filteredJobs = dataJob.filter(
      (item) => item.dateJob === selectedDate
    );
    renderJobList(filteredJobs);
  });

  btnBack.addEventListener("click", () => {
    baseOnDate.value = "";
    renderJobList();
  });
};
filterJobByDate();

// form input job
const formInputJob = document.getElementById("formInputJob");
const saveJob = document.getElementById("saveJob");
const titleForm = document.getElementById("titleForm");

// function sumbmit
formInputJob.addEventListener("submit", (e) => {
  e.preventDefault();

  // ambil data dari form
  const dataForm = {
    job: e.target.job.value,
    priority: e.target.priority.value,
    dateJob: e.target.dateJob.value,
    descJob: e.target.descJob.value,
  };

  if (editJobByIndex !== null) {
    editJob(editJobByIndex, dataForm);
    editJobByIndex = null; // reset index
    saveJob.textContent = "Simpan";
    titleForm.textContent =
      "Yuk, mulai bikin daftar pekerjaanmu sekarang! biar ga lupa 😉";
    formInputJob.style.border = "0.5px solid #ffffff";

    const showJob = document.querySelector(".daftarJob .showJob");
    showJob.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    addJob(dataForm);
    renderJobList();
    const showJob = document.querySelector(".daftarJob .showJob");
    showJob.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
  renderJobList();
  formInputJob.reset();
});

// render done job
const renderDataDoneJob = () => {
  const showDoneJob = document.querySelector(".daftarDoneJob .showJob");
  showDoneJob.innerHTML = "";

  if (dataDoneJob.length === 0) {
    const p = document.createElement("p");
    p.textContent = "Belum ada pekerjaan yang selesai";
    p.style.fontStyle = "italic";
    p.style.color = "#9cafaa";
    p.style.textAlign = "center";
    showDoneJob.appendChild(p);
  } else {
    dataDoneJob.forEach((item, index) => {
      const listItem = document.createElement("div");
      listItem.classList.add("listItem");

      listItem.innerHTML = `
        <div class="contentJobItem">
          <p class="nameJobItem"
            style="text-decoration: line-through;">${item.job}
          </p>
          <p class="levelJobItem">${item.priority}</p>
          <p class="dateJobItem">${dateInJobItem(item.dateJob)}</p>
          <p class="descJobItem">${item.descJob}</p>
        </div>
        <div class="buttonJobItem">
          <button type="button" class="deleteDoneJobItem">Hapus</button>
        </div>
      `;

      // render delete done job
      const deleteDoneJobItem = listItem.querySelector(".deleteDoneJobItem");
      deleteDoneJobItem.addEventListener("click", () => {
        dataDoneJob = dataDoneJob.filter((_, i) => i !== index);
        renderDataDoneJob();
      });

      showDoneJob.appendChild(listItem);
    });
  }
};

renderDataDoneJob();
