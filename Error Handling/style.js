// Basic structure
try {
    // Try to use a variable that doesn't exist
    console.log(mySecretData);
} catch (err){
    // This runs only if an error happens above
    console.log("Something went wrong!");
    console.error(err.message); // mySecretData is not defined
} finally {
    // This runs no matter what(succes or failure)
    console.log('Cleanup: Closing Database connection...');
}

// Handling async errors
const fetchNote = async () => {

    if (!password) {
        throw new Error("Password is required!") // This jump strait to catch
    } 
    try {
        const response = await fetch("http://api.example.com/notes");
        const data = await response.json();
        console.log(data);
    } catch {
        console.log("Failed to catch data from server.");
    }
}
try {
    let age = 20;
    if (age < 18) {
        throw new Error("Your age must be 18 for joining NexSkills");
    }
} catch (error) {
    console.log("Validation error:", message);
}

function saveNote(content) {
    if (content.length===0) {
        // Manually triggering the 'catch' block
        throw new Error("Note content cannot be empty!")
    }
    console.log("Note saved successfully.");
}

try {
    saveNote();
} catch(err) {
    console.log("User alert:", err.message);
}

const checkAuth = (token) => {
    if (!token) {
        throw new Error("401: Unauthorized access.");
    }
    return "Access Granted";
}

try {
    checkAuth(null);
} catch(err) {
    // In Express: I am able to send this back as a response
    console.log("Response send to Client:", err.message);
}