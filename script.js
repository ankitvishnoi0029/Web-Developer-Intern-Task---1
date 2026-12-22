
document.addEventListener("DOMContentLoaded", function () {

    const demoButton = document.getElementById("demoButton");

    if (demoButton) {
        demoButton.addEventListener("click", function () {

            alert(
                "Welcome to DataLearn!\n\n" +
                "Start your Data Analytics journey.\n\n" +
                "Learn Python, NumPy, Pandas, SQL and Data Visualization.\n\n" +
                "Happy Learning!"
            );

        });
    }


    document.querySelectorAll('.navbar a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});
