// static/script.js (For Role Selection)
document.addEventListener('DOMContentLoaded', () => {
    const roles = document.querySelectorAll('.role');
    const roleInput = document.getElementById('role');
    const selectedText = document.querySelector('.signup p');  // "Selected: ..."

    roles.forEach(role => {
        role.addEventListener('click', () => {
            roles.forEach(r => r.classList.remove('selected'));
            role.classList.add('selected');
            const selectedRole = role.dataset.role;
            roleInput.value = selectedRole;
            selectedText.textContent = `Selected: ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`;
        });
    });
});