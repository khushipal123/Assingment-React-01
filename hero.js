const hero = () => {
    return React.createElement("section",{ className: "hero" },React.createElement("div",{ className: "vertical-col" },
        React.createElement("div",{ className: "vertical-text" },"Product designer"),
        React.createElement("div",{ className: "vertical-line" }),
        React.createElement("div",{ className: "vertical-year" },"2024")),
        React.createElement("div",{ className: "content-col" },
            React.createElement("div",{ className: "stats" },
                React.createElement("div",{ className: "stat" },
                    React.createElement("h3", null, "+200"),
                    React.createElement("p", null, "Project completed")
                ),
                React.createElement("div",{ className: "stat" },
                    React.createElement("h3", null, "+50"),
                    React.createElement("p", null, "Startup raised")
                )
            ),
            React.createElement("h1",{ className: "hero-title" },"Hello"),
            React.createElement("p",{ className: "hero-sub" },"— It’s D. Nova a design wizard"),
            React.createElement("div", { className: "scroll" }, "Scroll down"), 
               React.createElement("i", { className: "ri-arrow-down-long-line" })
            ),
            React.createElement( "div",{ className: "image-col" },
                React.createElement("img", {src: "./assets/Man.png",alt: "Profile"})
            )
    );
};
export default hero;