
// ==================================================
// TECHNICAL JOURNAL
// ==================================================


document.addEventListener("DOMContentLoaded", () => {


    // ==================================================
    // CODE BLOCK ENHANCEMENTS
    // ==================================================

    const codeBlocks = document.querySelectorAll(
        ".article-content pre"
    );


    // PROGRAMMING LANGUAGE LABELS
    // --------------------------

    const languageNames = {

        python: "Python",
        powershell: "PowerShell",
        bash: "Bash",
        shell: "Shell",
        sh: "Bash",
        console: "Terminal",
        javascript: "JavaScript",
        js: "JavaScript",
        html: "HTML",
        css: "CSS",
        json: "JSON",
        yaml: "YAML",
        yml: "YAML",
        sql: "SQL",
        markdown: "Markdown",
        cisco: "Cisco IOS",
        plaintext: "Plain Text",
        text: "Plain Text"

    };


    codeBlocks.forEach((pre) => {

        const code = pre.querySelector("code");

        if (!code) {

            return;

        }


        // Preserve the original code for the copy button.

        const originalCode = code.textContent;


        // IDENTIFY THE PROGRAMMING LANGUAGE
        // ---------------------------------

        const languageElement = pre.closest('[class*="language-"]');

        const languageClass = [
            ...code.classList,
            ...(languageElement ? languageElement.classList : [])
        ].find(className => className.startsWith("language-"));

        const language = languageClass
            ? languageClass.replace("language-", "")
            : "text";

        const languageName = languageNames[language] || language;


        // IDENTIFY THE CODE BLOCK CONTAINER
        // ---------------------------------

        let wrapper = pre.closest(".highlighter-rouge, figure.highlight");

        // Create a container if Rouge did not provide one.

        if (!wrapper) {

            wrapper = document.createElement("div");

            wrapper.className = "highlighter-rouge";

            pre.parentNode.insertBefore(wrapper, pre);

            wrapper.appendChild(pre);

        }


        // CREATE THE CODE BLOCK HEADER
        // ----------------------------

        const header = document.createElement("div");

        header.className = "code-header";


        // Create the programming language label.

        const languageLabel = document.createElement("span");

        languageLabel.className = "code-language";

        languageLabel.textContent = languageName;


        // CREATE THE COPY BUTTON
        // ----------------------

        const copyButton = document.createElement("button");

        copyButton.type = "button";

        copyButton.className = "code-copy-button";

        copyButton.textContent = "Copy";

        copyButton.setAttribute("aria-label", "Copy code to clipboard");

        copyButton.setAttribute("aria-live", "polite");


        // Copy the original code without line numbers.

        let resetTimer;

        copyButton.addEventListener("click", async () => {

            clearTimeout(resetTimer);

            try {

                await navigator.clipboard.writeText(originalCode);

                copyButton.textContent = "Copied!";

                copyButton.classList.add("copied");

            } catch (error) {

                copyButton.textContent = "Copy failed";

                console.error("Unable to copy code:", error);

            }


            // Restore the original button after two seconds.

            resetTimer = setTimeout(() => {

                copyButton.textContent = "Copy";

                copyButton.classList.remove("copied");

            }, 2000);

        });


        // Add the language label and button to the header.

        header.appendChild(languageLabel);

        header.appendChild(copyButton);

        wrapper.prepend(header);


        // ADD CODE LINE NUMBERS
        // ---------------------

        const lines = originalCode.replace(/\n$/, "").split("\n");

        const lineNumbers = document.createElement("span");

        lineNumbers.className = "code-line-numbers";

        lineNumbers.setAttribute("aria-hidden", "true");


        // Generate a number for each line of code.

        lines.forEach((line, index) => {

            const lineNumber = document.createElement("span");

            lineNumber.className = "code-line-number";

            lineNumber.textContent = index + 1;

            lineNumbers.appendChild(lineNumber);

        });


        // Insert the line numbers without modifying
        // Rouge's syntax-highlighted code.

        pre.prepend(lineNumbers);

    });



    // ==================================================
    // AUTOMATIC TABLE OF CONTENTS
    // ==================================================

    const tableOfContents = document.querySelector(".article-toc");

    const tocList = document.getElementById("article-toc-list");

    const headings = document.querySelectorAll(
        ".article-content h2, .article-content h3"
    );


    // Only display the table of contents when an article
    // contains at least two eligible headings.

    if (tableOfContents && tocList && headings.length >= 2) {

        headings.forEach((heading, index) => {


            // Generate an ID if Jekyll did not provide one.

            if (!heading.id) {

                let headingId = heading.textContent
                    .toLowerCase()
                    .trim()
                    .replace(/[^a-z0-9\s-]/g, "")
                    .replace(/\s+/g, "-");

                headingId = headingId || `section-${index + 1}`;

                let uniqueId = headingId;

                let suffix = 2;

                while (document.getElementById(uniqueId)) {

                    uniqueId = `${headingId}-${suffix}`;

                    suffix++;

                }

                heading.id = uniqueId;

            }


            // Create a table of contents entry.

            const listItem = document.createElement("li");

            const link = document.createElement("a");

            link.href = "#" + encodeURIComponent(heading.id);

            link.textContent = heading.textContent;


            // Indent third-level headings.

            if (heading.tagName === "H3") {

                listItem.classList.add("toc-subheading");

            }


            listItem.appendChild(link);

            tocList.appendChild(listItem);

        });


        // Display the completed table of contents.

        tableOfContents.hidden = false;

    }



    // ==================================================
    // JOURNAL CATEGORY FILTERING
    // ==================================================

    const filterButtons = document.querySelectorAll(".journal-filter");

    const journalEntries = document.querySelectorAll(
        "#journal-list .journal-entry"
    );

    const journalCount = document.getElementById("journal-count");

    const noResults = document.getElementById("journal-no-results");


    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {


            // Retrieve the selected category.

            const selectedCategory = button.dataset.category;


            // RESET ALL FILTER BUTTONS
            // ------------------------

            filterButtons.forEach((filter) => {

                filter.classList.remove("active");

                filter.setAttribute("aria-pressed", "false");

            });


            // Highlight the selected filter.

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");


            // FILTER ARTICLES
            // ---------------

            let visibleArticles = 0;


            journalEntries.forEach((article) => {

                const categories = (article.dataset.categories || "")
                    .trim()
                    .split(/\s+/);


                const matchesCategory =
                    selectedCategory === "all" ||
                    categories.includes(selectedCategory);


                // Show or hide the article.

                article.hidden = !matchesCategory;


                // Count visible articles.

                if (matchesCategory) {

                    visibleArticles++;

                }

            });


            // UPDATE THE ARTICLE COUNT
            // ------------------------

            if (journalCount) {

                journalCount.textContent =
                    `${visibleArticles} ${visibleArticles === 1 ? "article" : "articles"
                    }`;

            }


            // DISPLAY THE NO RESULTS MESSAGE
            // ------------------------------

            if (noResults) {

                noResults.hidden =
                    visibleArticles > 0 || journalEntries.length === 0;

            }

        });

    });

});
