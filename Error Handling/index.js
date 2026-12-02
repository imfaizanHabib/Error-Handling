// The basic structure
/*try {
    // Risky code: Trying to use a variable that does'nt exist
    console.log(mySecretData);
} catch (Error) {
    // This runs only if an error happens above 
    console.log("Something went wrong!");
    console.error(err.message); // Print: "mySecretData is not defined"
} finally {
    // This runs NO MATTER WHAT (success or failure)
    console.log("CLeanup: Closing database connection...");
} */

// Handling Async Errors (The MERN standard)
/*const fetchNotes = async () => {
    if (!password) {
        throw new Error("Password is required!") // This jumps straight to catch
    }
    try {
        const response = await fetch('https://api.example.com/notes');
        const data = await response.json();
        console.log(data);
    } catch(err) {
        console.log("Failed to fetch data from the server.");
    }
}; */

try {
    let age = 20;
    if (age < 18) {
        throw new Error("You must be 18 to join Skill-Swap.");
    }
} catch (error) {
    console.log("Validation Error:", error.message);
}

function saveNote(content) {
    if (content.length === 0) {
        // Manually triggering the 'catch' block
        throw new Error("Note content cannot be empty!");
    } 
    console.log("Note saved successfully.");

}

try {
    saveNote(); // This will fail our role
} catch(error) {
    console.log("User alert:", error.message);
}

const checkAuth = (token) => {
    if (!token) {
        throw new Error("401: Unauthorized access");
    }
    return "Access Granted";
};

try {
    checkAuth(null);
} catch (err) {
    // In Express, you'd send this back as a response
    console.log("Response Sent to Client:", err.message);
}