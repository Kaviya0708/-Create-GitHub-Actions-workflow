function greet(name) {
    return "Hello " + name;
}

document.getElementById("output").innerHTML =
    greet("GitHub Actions");

// Export for testing
if (typeof module !== "undefined") {
    module.exports = greet;
}