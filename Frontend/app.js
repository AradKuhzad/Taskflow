    submitButton.textContent = "Add task";
    formError.hidden = true;
}

// Filter
filter.addEventListener("change", () => {
    loadTask();
});

// Initial Load
loadTask();
