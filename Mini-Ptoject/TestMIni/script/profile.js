// Profile JavaScript

// Load Profile Data
async function loadProfile() {
    try {
        const user = blogAdmin.getUserData();
        
        if (user) {
            // Set profile header
            document.getElementById('profileName').textContent = user.fullname || user.name || 'User';
            document.getElementById('profileEmail').textContent = user.email || '';
            
            // Set form values
            const nameParts = (user.fullname || user.name || '').split(' ');
            document.getElementById('firstName').value = nameParts[0] || '';
            document.getElementById('lastName').value = nameParts.slice(1).join(' ') || '';
            document.getElementById('email').value = user.email || '';
            document.getElementById('bio').value = user.bio || '';
            document.getElementById('website').value = user.website || '';
            document.getElementById('phone').value = user.phone || '';
            document.getElementById('location').value = user.location || '';
            
            // Set avatar
            if (user.avatar) {
                document.getElementById('profileAvatarLarge').innerHTML = 
                    `<img src="${user.avatar}" alt="${user.name}">`;
            }
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Account Form Submit
const accountForm = document.getElementById('accountForm');
if (accountForm) {
    accountForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('firstName', document.getElementById('firstName').value);
        formData.append('lastName', document.getElementById('lastName').value);
        formData.append('email', document.getElementById('email').value);
        formData.append('bio', document.getElementById('bio').value);
        formData.append('website', document.getElementById('website').value);
        formData.append('phone', document.getElementById('phone').value);
        formData.append('location', document.getElementById('location').value);
        
        const avatarFile = document.getElementById('avatar').files[0];
        if (avatarFile) {
            formData.append('avatar', avatarFile);
        }
        
        try {
            const response = await fetch(`${blogAdmin.BASE_URL}/profile`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${blogAdmin.getAuthToken()}`
                },
                body: formData
            });
            
            const data = await response.json();
            
            if (response.ok) {
                // Update local user data
                localStorage.setItem('user', JSON.stringify(data.user));
                alert('Profile updated successfully!');
                loadProfile();
            } else {
                alert(data.message || 'Failed to update profile');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        }
    });
}

// Security Form Submit
const securityForm = document.getElementById('securityForm');
if (securityForm) {
    securityForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;
        
        // Validate
        if (newPassword !== confirmNewPassword) {
            alert('New passwords do not match!');
            return;
        }
        
        if (newPassword.length < 8) {
            alert('Password must be at least 8 characters long');
            return;
        }
        
        try {
            const response = await blogAdmin.apiRequest('/profile/change-password', {
                method: 'POST',
                body: JSON.stringify({
                    currentPassword,
                    newPassword
                })
            });
            
            if (response) {
                alert('Password changed successfully!');
                securityForm.reset();
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to change password');
        }
    });
}

// Preferences Form Submit
const preferencesForm = document.getElementById('preferencesForm');
if (preferencesForm) {
    preferencesForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const preferences = {
            emailNotifications: document.getElementById('emailNotifications').checked,
            commentNotifications: document.getElementById('commentNotifications').checked,
            likeNotifications: document.getElementById('likeNotifications').checked,
            theme: document.getElementById('theme').value,
            language: document.getElementById('language').value
        };
        
        try {
            const response = await blogAdmin.apiRequest('/profile/preferences', {
                method: 'PUT',
                body: JSON.stringify(preferences)
            });
            
            if (response) {
                alert('Preferences saved successfully!');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to save preferences');
        }
    });
}

// Avatar Preview
const avatarInput = document.getElementById('avatar');
if (avatarInput) {
    avatarInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profileAvatarLarge').innerHTML = 
                    `<img src="${e.target.result}" alt="Avatar Preview" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
            };
            reader.readAsDataURL(file);
        }
    });
}

// Initialize
loadProfile();
