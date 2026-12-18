        }
    }
});

// Reset Form
function resetForm() {
    taskForm.reset();

    editId = null;

    submitButton.textContent = "Add task";
    formError.hidden = true;
}

// Filter
filter.addEventListener("change", () => {
    loadTask();
});

// Initial Load
loadTask();
