// Basic structure
/*try {
    // Try to use a variable that doesn't exist
    console.log("mySecretData");
} catch (error) {
    // This runs only if an error happens above
    console.log("Something went wrong!");
    console.error(error.message); // Print: "mySecretData is not define"
} finally {
   // This runs no matter what(success or failure)
   console.log("Cleanup: Closing Database Connection...");
}*/

// Handling async error
/*const fetchNote = async () => {
    if(!password) {
        throw new Error("Password is required!"); // This jumps strait to catch
    }
    try {
        const response = await fetch('https://api.example.com/notes');
        const data = await response.json();
        console.log(data);
    } catch (err) {
        console.log("Failed to fetch data from the server.");
    }
};*/

try {
    let age = 20;
    if (age < 18) {
        throw new Error("Your age must be 18 to join NexSkills");
    }

} catch (err) {
    console.log("Validation error:", err.message);
}

function saveNote(content) {
    if(content.length === 0) {
        // Manually triggering the 'catch' block
        throw new Error("Note content cannot be empty!")
    }  
    console.log("Note saved successfully.");
}

try {
    saveNote() // This will fail our role
} catch (err) {
    console.log("User alert:", err.message);
}

const checkAuth = (token) => {
    if (!token) {
        throw new Error("401: Unauthorized access");
    }
    return "Access Granted";
}

try {
    checkAuth(null);
} catch (err) {
    // In Express, i am able to send this back as a response
    console.log("Response sent to Client: ", err.message);
}