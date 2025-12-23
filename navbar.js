const nav = () => {
    return React.createElement("div", { className: "nav" },
        React.createElement("div", { className: "nav-left" }, React.createElement("img", { src: "./assets/image.png", alt: "Logo" }),
            React.createElement('div', { className: "nav-items" },
                React.createElement("a", { href: "#" }, "About Me"),
                React.createElement("a", { href: "#" }, "Porfolio"),
                React.createElement("a", { href: "#" }, "Services"),
                React.createElement("a", { href: "#" }, "Blog")
            )
        ),
        React.createElement("div", { className: "nav-right" },
            React.createElement("button", { className: "btn btn-primary" }, React.createElement("a", { href: "#" }, "Book A Call"), React.createElement("i", { className: "ri-arrow-right-up-line" })
            ))
    )
}

export default nav;