// 1. Select the button
const btn = document.getElementById('themeBtn');

// 2. Add the Event Listener
btn.addEventListener('click', function() {
    
    // 3. Toggle the 'dark-mode' class on the body
    document.body.classList.toggle('dark-mode');
    

    // 4. Update the button text so the user knows what happened
    if (document.body.classList.contains('dark-mode')) {
        btn.innerText = "Light Mode";
    } else {
        btn.innerText = "Dark Mode";
    }
    
});