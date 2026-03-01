// DOM Elements
const postContent = document.getElementById('postContent');
const publishBtn = document.getElementById('publishBtn');
const addImageBtn = document.getElementById('addImageBtn');
const addVideoBtn = document.getElementById('addVideoBtn');
const addPollBtn = document.getElementById('addPollBtn');
const imageInput = document.getElementById('imageInput');
const videoInput = document.getElementById('videoInput');
const mediaPreview = document.getElementById('mediaPreview');
const postsContainer = document.getElementById('postsContainer');
const createPostBtn = document.getElementById('createPostBtn');
const createPostCard = document.getElementById('createPostCard');

// State Management
let currentMedia = null;
let currentMediaType = null;
let posts = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadPosts();
    setupEventListeners();
    initializeAnimations();
    setupPostInteractions(); // Enabled for AI functionality
    setupFollowButtons(); // Enabled for AI functionality
    
    // Handle stories visibility on scroll
    handleStoriesScroll();
});

// Handle stories visibility on scroll
function handleStoriesScroll() {
    let lastScrollTop = 0;
    let isScrollingDown = false;
    
    window.addEventListener('scroll', () => {
        const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScrollTop > lastScrollTop) {
            // Scrolling down
            isScrollingDown = true;
        } else if (currentScrollTop < lastScrollTop && isScrollingDown) {
            // Scrolling up
            isScrollingDown = false;
        }
        
        lastScrollTop = currentScrollTop;
        
        // Hide/show stories based on scroll direction
        const storiesSection = document.querySelector('.stories-section');
        if (storiesSection) {
            if (isScrollingDown) {
                storiesSection.classList.add('hidden');
            } else {
                storiesSection.classList.remove('hidden');
            }
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Post creation
    publishBtn.addEventListener('click', createPostWithAI);
    postContent.addEventListener('input', handlePostInput);
    
    // Media upload
    addImageBtn.addEventListener('click', () => imageInput.click());
    addVideoBtn.addEventListener('click', () => videoInput.click());
    addPollBtn.addEventListener('click', createPoll);
    
    // AI functionality
    const aiGenerateBtn = document.querySelector('.ai-btn');
    const aiEnhanceBtn = document.querySelector('.ai-enhance-btn');
    
    if (aiGenerateBtn) {
        aiGenerateBtn.addEventListener('click', generateContentWithAI);
    }
    
    if (aiEnhanceBtn) {
        aiEnhanceBtn.addEventListener('click', enhanceContentWithAI);
    }
    
    // Search functionality
    setupSearchFunctionality();
    
    imageInput.addEventListener('change', handleImageUpload);
    videoInput.addEventListener('change', handleVideoUpload);
    
    // Post interactions
    setupPostInteractions();
    
    // Navigation
    setupNavigation();
    
    // Follow buttons
    setupFollowButtons();
    
    // Auto-resize textarea
    postContent.addEventListener('input', autoResizeTextarea);
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    const searchSuggestions = document.getElementById('searchSuggestions');
    const searchContainer = document.querySelector('.search-container');
    const searchBox = document.querySelector('.search-box');
    
    if (!searchInput || !searchSuggestions || !searchContainer) return;
    
    // Initialize as icon-only
    searchContainer.classList.add('icon-only');
    
    // Sample search data
    const searchData = [
        { text: 'Jenny Rose Padillo', type: 'user', icon: 'user' },
        { text: '#TechInnovation', type: 'hashtag', icon: 'hashtag' },
        { text: '#DesignInspiration', type: 'hashtag', icon: 'hashtag' },
        { text: 'Web Development', type: 'topic', icon: 'fire' },
        { text: 'AI and Machine Learning', type: 'topic', icon: 'brain' },
        { text: '@alexj', type: 'user', icon: 'user' },
        { text: '@sarahm', type: 'user', icon: 'user' },
        { text: 'Photography', type: 'topic', icon: 'camera' },
        { text: 'Travel Adventures', type: 'topic', icon: 'plane' },
        { text: '#SocialMediaTips', type: 'hashtag', icon: 'hashtag' }
    ];
    
    let searchTimeout;
    
    // Expand search on click
    searchBox.addEventListener('click', (e) => {
        if (searchContainer.classList.contains('icon-only')) {
            e.preventDefault();
            searchContainer.classList.remove('icon-only');
            searchContainer.classList.add('expanded');
            searchInput.focus();
        }
    });
    
    // Collapse when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container') && 
            searchContainer.classList.contains('expanded') && 
            searchInput.value.trim() === '') {
            searchContainer.classList.remove('expanded');
            searchContainer.classList.add('icon-only');
            searchSuggestions.classList.remove('active');
        }
    });
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        
        // Clear previous timeout
        clearTimeout(searchTimeout);
        
        if (query.length === 0) {
            searchSuggestions.classList.remove('active');
            return;
        }
        
        // Debounce search
        searchTimeout = setTimeout(() => {
            const filteredResults = searchData.filter(item => 
                item.text.toLowerCase().includes(query)
            );
            
            displaySearchSuggestions(filteredResults);
        }, 300);
    });
    
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim().length > 0) {
            searchSuggestions.classList.add('active');
        }
    });
    
    // Prevent collapse when clicking inside suggestions
    searchSuggestions.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function displaySearchSuggestions(results) {
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (results.length === 0) {
        searchSuggestions.innerHTML = `
            <div class="suggestion-item">
                <i class="fas fa-search suggestion-icon"></i>
                <span class="suggestion-text">No results found</span>
            </div>
        `;
    } else {
        searchSuggestions.innerHTML = results.map(result => `
            <div class="suggestion-item" onclick="selectSuggestion('${result.text}', '${result.type}')">
                <i class="fas fa-${result.icon} suggestion-icon"></i>
                <span class="suggestion-text">${result.text}</span>
                <span class="suggestion-type">${result.type}</span>
            </div>
        `).join('');
    }
    
    searchSuggestions.classList.add('active');
}

function selectSuggestion(text, type) {
    const searchInput = document.querySelector('.search-input');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    searchInput.value = text;
    searchSuggestions.classList.remove('active');
    
    // Handle different types of searches
    switch(type) {
        case 'user':
            showNotification(`Navigating to ${text}'s profile...`, 'info');
            break;
        case 'hashtag':
            showNotification(`Searching for ${text}...`, 'info');
            break;
        case 'topic':
            showNotification(`Exploring ${text}...`, 'info');
            break;
        default:
            showNotification(`Searching for ${text}...`, 'info');
    }
    
    // Simulate search action
    setTimeout(() => {
        showNotification('Search completed!', 'success');
    }, 1000);
}

// AI Content Generation Functions
async function generateContentWithAI() {
    const content = postContent.value.trim();
    if (!content) {
        showNotification('Please enter some text to generate content', 'warning');
        return;
    }
    
    showNotification('Generating content with AI...', 'info');
    
    try {
        const prompt = `Generate an engaging social media post based on this idea: "${content}". Make it professional, engaging, and suitable for a social media platform. Keep it concise but impactful.`;
        
        const generatedContent = await callGeminiAPI(prompt);
        
        if (generatedContent) {
            postContent.value = generatedContent;
            handlePostInput();
            showNotification('Content generated successfully!', 'success');
        }
    } catch (error) {
        console.error('AI generation error:', error);
        showNotification('Failed to generate content. Please try again.', 'error');
    }
}

async function enhanceContentWithAI() {
    const content = postContent.value.trim();
    if (!content) {
        showNotification('Please enter some text to enhance', 'warning');
        return;
    }
    
    showNotification('Enhancing content with AI...', 'info');
    
    try {
        const prompt = `Enhance this social media post to make it more engaging and professional: "${content}". Improve grammar, style, and impact while keeping the original meaning.`;
        
        const enhancedContent = await callGeminiAPI(prompt);
        
        if (enhancedContent) {
            postContent.value = enhancedContent;
            handlePostInput();
            showNotification('Content enhanced successfully!', 'success');
        }
    } catch (error) {
        console.error('AI enhancement error:', error);
        showNotification('Failed to enhance content. Please try again.', 'error');
    }
}

// Gemini API Configuration
const GEMINI_API_KEY = 'YOUR GEMINI API KEY'; // Replace with your actual Gemini API key
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Gemini API Functions
async function callGeminiAPI(prompt) {
    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid API response format');
        }
    } catch (error) {
        console.error('Gemini API error:', error);
        throw error;
    }
}

// Notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// AI-Powered Features
async function generatePostContent(topic) {
    const prompt = `Generate a creative social media post about ${topic}. Make it engaging and include relevant hashtags. Keep it under 200 characters.`;
    
    const aiContent = await callGeminiAPI(prompt);
    if (aiContent) {
        return aiContent.trim();
    }
    
    return `Excited to share something about ${topic}! #${topic.replace(/\s+/g, '')} #SocialSpace`;
}

async function generateComment(postContent) {
    const prompt = `Write a thoughtful comment for this social media post: "${postContent}". Make it engaging and friendly.`;
    
    const aiComment = await callGeminiAPI(prompt);
    if (aiComment) {
        return aiComment.trim();
    }
    
    return "Great post! Thanks for sharing this. 👍";
}

async function generatePostSummary(posts) {
    const postTexts = posts.map(p => p.content).slice(0, 5).join(' | ');
    const prompt = `Summarize these social media posts in a creative way: ${postTexts}`;
    
    const aiSummary = await callGeminiAPI(prompt);
    if (aiSummary) {
        return aiSummary.trim();
    }
    
    return "Here's what's trending in your feed today!";
}

// AI Content Generation Functions
async function generateAIPost() {
    const topics = ['technology', 'design', 'innovation', 'creativity', 'inspiration', 'coding', 'art', 'music'];
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    
    showNotification('Generating AI content...', 'info');
    const content = await generatePostContent(randomTopic);
    
    if (content) {
        // Auto-fill the post content
        postContent.value = content;
        handlePostInput();
        showNotification('AI content generated!', 'success');
    }
}

async function generateAIComment(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const postText = postElement ? postElement.querySelector('.post-content p').textContent : '';
    
    if (postText) {
        showNotification('Generating AI comment...', 'info');
        const comment = await generateComment(postText);
        
        if (comment) {
            showNotification('AI comment ready!', 'success');
            // In a real app, this would add the comment to the post
            showNotification(`Comment: "${comment}"`, 'info');
        }
    }
}

// Enhanced Post Creation with AI
async function createPostWithAI() {
    const content = postContent.value.trim();
    
    if (!content) {
        // Generate AI content if empty
        await generateAIPost();
        return;
    }
    
    // Enhance content with AI
    const enhancedContent = await enhancePostContent(content);
    const finalContent = enhancedContent || content;
    
    const postData = {
        author: 'Jenny Rose Padillo',
        username: '@jenjen',
        avatar: 'https://picsum.photos/seed/cat/40/40.jpg',
        content: finalContent,
        media: currentMedia,
        mediaType: currentMediaType,
        timestamp: new Date().toISOString()
    };
    
    // Add to posts array (UI only, no backend)
    posts.unshift(postData);
    renderPost(postData);
    resetPostForm();
    showNotification('Post published successfully!', 'success');
    
    // Save to localStorage for persistence
    savePosts();
}

async function enhancePostContent(content) {
    const prompt = `Enhance this social media post to make it more engaging: "${content}". Add relevant emojis and improve the wording while keeping the original meaning. Keep it under 300 characters.`;
    
    const enhancedContent = await callGeminiAPI(prompt);
    return enhancedContent ? enhancedContent.trim() : null;
}

// Post Creation
async function createPost() {
    const content = postContent.value.trim();
    
    if (!content && !currentMedia) {
        showNotification('Please add some content to your post', 'warning');
        return;
    }
    
    const postData = {
        author: 'Alex Johnson',
        username: '@alexj',
        avatar: 'https://picsum.photos/seed/user1/40/40.jpg',
        content: content,
        media: currentMedia,
        mediaType: currentMediaType,
        timestamp: new Date().toISOString()
    };
    
    // Try API first, fallback to localStorage
    const newPost = await apiRequest('/posts', {
        method: 'POST',
        body: JSON.stringify(postData)
    });
    
    const post = newPost || {
        ...postData,
        id: Date.now(),
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
    };
    
    posts.unshift(post);
    renderPost(post);
    resetPostForm();
    showNotification('Post published successfully!', 'success');
    
    // Save to localStorage as backup
    if (!newPost) savePosts();
}

function resetPostForm() {
    postContent.value = '';
    currentMedia = null;
    currentMediaType = null;
    mediaPreview.innerHTML = '';
    postContent.style.height = 'auto';
}

function handlePostInput() {
    const hasContent = postContent.value.trim() || currentMedia;
    publishBtn.disabled = !hasContent;
    
    if (hasContent) {
        publishBtn.classList.add('active');
    } else {
        publishBtn.classList.remove('active');
    }
}

// Media Handling
// Media Upload with API
async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        // Try API upload first
        const formData = new FormData();
        formData.append('image', file);
        
        try {
            const response = await fetch(`${API_BASE_URL}/media/upload`, {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const result = await response.json();
                currentMedia = result.url;
                currentMediaType = 'image';
                displayMediaPreview(result.url, 'image');
                return;
            }
        } catch (error) {
            console.log('API upload failed, using local file');
        }
        
        // Fallback to local file
        const reader = new FileReader();
        reader.onload = (e) => {
            currentMedia = e.target.result;
            currentMediaType = 'image';
            displayMediaPreview(e.target.result, 'image');
        };
        reader.readAsDataURL(file);
    }
}

async function handleVideoUpload(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('video/')) {
        // Try API upload first
        const formData = new FormData();
        formData.append('video', file);
        
        try {
            const response = await fetch(`${API_BASE_URL}/media/upload`, {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const result = await response.json();
                currentMedia = result.url;
                currentMediaType = 'video';
                displayMediaPreview(result.url, 'video');
                return;
            }
        } catch (error) {
            console.log('API upload failed, using local file');
        }
        
        // Fallback to local file
        const reader = new FileReader();
        reader.onload = (e) => {
            currentMedia = e.target.result;
            currentMediaType = 'video';
            displayMediaPreview(e.target.result, 'video');
        };
        reader.readAsDataURL(file);
    }
}

function displayMediaPreview(src, type) {
    const mediaElement = type === 'image' 
        ? `<img src="${src}" alt="Preview" style="max-width: 100%; border-radius: 8px;">`
        : `<video src="${src}" controls style="max-width: 100%; border-radius: 8px;"></video>`;
    
    mediaPreview.innerHTML = `
        <div style="position: relative;">
            ${mediaElement}
            <button class="remove-media" style="
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(239, 68, 68, 0.9);
                color: white;
                border: none;
                border-radius: 50%;
                width: 30px;
                height: 30px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
            ">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
}

function removeMedia() {
    currentMedia = null;
    currentMediaType = null;
    mediaPreview.innerHTML = '';
    imageInput.value = '';
    videoInput.value = '';
}

// Poll Creation
function createPoll() {
    const pollOptions = ['Option 1', 'Option 2', 'Option 3'];
    const pollHTML = `
        <div class="poll-container" style="margin: 1rem 0;">
            <p style="font-weight: 600; margin-bottom: 0.5rem;">📊 Quick Poll</p>
            ${pollOptions.map((option, index) => `
                <div class="poll-option" style="
                    background: var(--secondary-color);
                    padding: 0.75rem;
                    margin: 0.5rem 0;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    <span>${option}</span>
                    <div class="poll-bar" style="
                        height: 4px;
                        background: var(--primary-color);
                        border-radius: 2px;
                        margin-top: 0.5rem;
                        width: 0%;
                        transition: width 0.5s ease;
                    "></div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Add poll to current post content
    postContent.value += '\n\n[Poll Added]';
    showNotification('Poll added to your post', 'success');
}

// Post Rendering
function renderPost(post) {
    const postHTML = `
        <article class="post-card" data-post-id="${post.id}">
            <div class="post-header">
                <img src="${post.avatar}" alt="User" class="user-avatar">
                <div class="post-meta">
                    <div class="user-info">
                        <h4>${post.author}</h4>
                        <span class="username">${post.username}</span>
                        <span class="timestamp">${formatTimestamp(post.timestamp)}</span>
                    </div>
                    <div class="post-menu">
                        <button class="menu-btn"><i class="fas fa-ellipsis-h"></i></button>
                    </div>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
                ${post.media ? `
                    <div class="post-media">
                        ${post.mediaType === 'image' 
                            ? `<img src="${post.media}" alt="Post media">`
                            : `<video src="${post.media}" controls></video>`
                        }
                    </div>
                ` : ''}
            </div>
            <div class="post-actions">
                <button class="action-btn like-btn ${post.liked ? 'liked' : ''}">
                    <i class="${post.liked ? 'fas' : 'far'} fa-heart"></i> <span>${post.likes}</span>
                </button>
                <button class="action-btn comment-btn">
                    <i class="far fa-comment"></i> <span>${post.comments}</span>
                </button>
                <button class="action-btn share-btn">
                    <i class="fas fa-share"></i> <span>${post.shares}</span>
                </button>
                <button class="action-btn save-btn">
                    <i class="far fa-bookmark"></i>
                </button>
            </div>
        </article>
    `;
    
    // Insert at the beginning of posts container
    postsContainer.insertAdjacentHTML('afterbegin', postHTML);
    
    // Add animation
    const newPost = postsContainer.firstElementChild;
    newPost.style.animation = 'fadeIn 0.5s ease-out';
    
    // Setup interactions for new post (disabled for UI-only)
    // setupPostInteractions(newPost);
}

// Post Interactions (disabled for UI-only)
// function setupPostInteractions(container = document) {
//     // Like buttons
//     container.querySelectorAll('.like-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//             const postId = this.closest('.post-card').dataset.postId;
//             toggleLike(postId);
//         });
//     });
//     
//     // Comment buttons
//     container.querySelectorAll('.comment-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//             const postId = this.closest('.post-card').dataset.postId;
//             openComments(postId);
//         });
//     });
//     
//     // Share buttons
//     container.querySelectorAll('.share-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//             const postId = this.closest('.post-card').dataset.postId;
//             sharePost(postId);
//         });
//     });
//     
//     // Save buttons
//     container.querySelectorAll('.save-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//             const postId = this.closest('.post-card').dataset.postId;
//             savePost(postId);
//         });
//     });
// }

async function toggleLike(postId) {
    const post = posts.find(p => p.id == postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        
        // Try API call
        await apiRequest(`/posts/${postId}/like`, {
            method: 'POST',
            body: JSON.stringify({ liked: post.liked })
        });
        
        const postElement = document.querySelector(`[data-post-id="${postId}"]`);
        const likeBtn = postElement.querySelector('.like-btn');
        const icon = likeBtn.querySelector('i');
        const count = likeBtn.querySelector('span');
        
        if (post.liked) {
            likeBtn.classList.add('liked');
            icon.classList.remove('far');
            icon.classList.add('fas');
            icon.style.animation = 'heartBeat 0.3s ease-out';
        } else {
            likeBtn.classList.remove('liked');
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
        
        count.textContent = post.likes;
        savePosts();
    }
}

function openComments(postId) {
    showNotification('Comments feature coming soon!', 'info');
}

function sharePost(postId) {
    const post = posts.find(p => p.id == postId);
    if (post) {
        post.shares++;
        const postElement = document.querySelector(`[data-post-id="${postId}"]`);
        const shareBtn = postElement.querySelector('.share-btn span');
        shareBtn.textContent = post.shares;
        
        // Copy link to clipboard
        const url = `${window.location.href}#post-${postId}`;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Post link copied to clipboard!', 'success');
        });
        
        savePosts();
    }
}

function savePost(postId) {
    const postElement = document.querySelector(`[data-post-id="${postId}"]`);
    const saveBtn = postElement.querySelector('.save-btn i');
    
    if (saveBtn.classList.contains('far')) {
        saveBtn.classList.remove('far');
        saveBtn.classList.add('fas');
        showNotification('Post saved!', 'success');
    } else {
        saveBtn.classList.remove('fas');
        saveBtn.classList.add('far');
        showNotification('Post removed from saved', 'info');
    }
}

// Navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Handle navigation (in a real app, this would route to different pages)
            const page = this.textContent.trim();
            showNotification(`Navigating to ${page}`, 'info');
        });
    });
}

// Messages Interface Setup
function setupMessagesInterface() {
    // Setup chat item clicks
    const chatItems = document.querySelectorAll('.chat-item');
    chatItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all chat items
            chatItems.forEach(chat => chat.classList.remove('active'));
            
            // Add active class to clicked chat item
            this.classList.add('active');
            
            // Update chat header with selected user info
            const userName = this.querySelector('h4').textContent;
            const userAvatar = this.querySelector('img').src;
            const onlineStatus = this.querySelector('.online-status');
            
            const chatHeader = document.querySelector('.chat-window .chat-user-details h3');
            const chatAvatar = document.querySelector('.chat-window .chat-avatar img');
            const chatStatus = document.querySelector('.chat-window .user-status');
            
            if (chatHeader) chatHeader.textContent = userName;
            if (chatAvatar) chatAvatar.src = userAvatar;
            if (chatStatus && onlineStatus) {
                chatStatus.textContent = onlineStatus.classList.contains('offline') ? 'Offline' : 'Active now';
            }
        });
    });
    
    // Setup category filters
    const categories = document.querySelectorAll('.category');
    categories.forEach(category => {
        category.addEventListener('click', function() {
            // Remove active class from all categories
            categories.forEach(cat => cat.classList.remove('active'));
            
            // Add active class to clicked category
            this.classList.add('active');
            
            // Filter chat conversations based on category
            const categoryName = this.textContent;
            filterChatConversations(categoryName);
        });
    });
    
    // Setup message input
    const messageInput = document.querySelector('.message-input');
    const sendBtn = document.querySelector('.send-btn');
    
    if (messageInput && sendBtn) {
        const sendMessage = () => {
            const message = messageInput.value.trim();
            if (message) {
                // Add new message to chat (UI only, no functionality)
                addMessageToChat(message, 'sent');
                messageInput.value = '';
                
                // Simulate typing indicator and response
                setTimeout(() => {
                    showTypingIndicator();
                    setTimeout(() => {
                        hideTypingIndicator();
                        addMessageToChat("Thanks for your message! This is just a demo interface.", 'received');
                    }, 2000);
                }, 500);
            }
        };
        
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Filter chat conversations
function filterChatConversations(category) {
    const chatItems = document.querySelectorAll('.chat-item');
    
    chatItems.forEach(item => {
        if (category === 'All') {
            item.style.display = 'flex';
        } else if (category === 'Unread') {
            const hasUnread = item.querySelector('.unread-badge');
            item.style.display = hasUnread ? 'flex' : 'none';
        } else if (category === 'Groups') {
            const isGroup = item.querySelector('.group-avatar');
            item.style.display = isGroup ? 'flex' : 'none';
        }
    });
}

// Add message to chat (UI only)
function addMessageToChat(message, type) {
    const chatMessages = document.querySelector('.chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    if (type === 'sent') {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">${time}</span>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <img src="https://picsum.photos/seed/user2/30/30.jpg" alt="User">
            </div>
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">${time}</span>
            </div>
        `;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const chatMessages = document.querySelector('.chat-messages');
    if (!chatMessages) return;
    
    // Remove existing typing indicator if any
    hideTypingIndicator();
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <img src="https://picsum.photos/seed/user2/30/30.jpg" alt="User">
        </div>
        <div class="typing-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Follow Buttons (disabled for UI-only)
// function setupFollowButtons() {
//     const followBtns = document.querySelectorAll('.follow-btn');
//     followBtns.forEach(btn => {
//         btn.addEventListener('click', function() {
//             if (this.classList.contains('following')) {
//                 this.classList.remove('following');
//                 this.textContent = 'Follow';
//                 showNotification('User unfollowed', 'info');
//             } else {
//                 this.classList.add('following');
//                 this.textContent = 'Following';
//                 showNotification('User followed!', 'success');
//             }
//         });
//     });
// }

// Utility Functions
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.floor((now - date) / 1000); // difference in seconds
    
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;
    
    return date.toLocaleDateString();
}

function autoResizeTextarea() {
    postContent.style.height = 'auto';
    postContent.style.height = Math.min(postContent.scrollHeight, 200) + 'px';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// Load Posts from API
async function loadPosts() {
    // Try API first
    const apiPosts = await apiRequest('/posts');
    
    if (apiPosts) {
        posts = apiPosts;
        posts.forEach(post => renderPost(post));
    } else {
        // Fallback to localStorage
        const savedPosts = localStorage.getItem('socialConnect_posts');
        if (savedPosts) {
            posts = JSON.parse(savedPosts);
            posts.forEach(post => renderPost(post));
        }
    }
}

// Storage Functions (backup)
function savePosts() {
    localStorage.setItem('socialConnect_posts', JSON.stringify(posts));
}

// Animations
function initializeAnimations() {
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes heartBeat {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }
        
        .notification {
            font-family: 'Inter', sans-serif;
            font-weight: 500;
        }
        
        .btn-primary.active {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }
        
        .poll-option:hover {
            background: rgba(99, 102, 241, 0.1);
            transform: translateX(4px);
        }
        
        .post-media img,
        .post-media video {
            width: 100%;
            border-radius: 12px;
            margin: 1rem 0;
        }
    `;
    document.head.appendChild(style);
}

// Poll Voting
function votePoll(element, optionIndex) {
    const options = element.parentElement.querySelectorAll('.poll-option');
    const votes = [45, 30, 25]; // Sample vote percentages
    
    options.forEach((option, index) => {
        const bar = option.querySelector('.poll-bar');
        const percentage = votes[index];
        bar.style.width = percentage + '%';
        
        if (index === optionIndex) {
            option.style.background = 'rgba(99, 102, 241, 0.1)';
            option.style.border = '1px solid var(--primary-color)';
        }
    });
    
    showNotification('Vote recorded!', 'success');
}

// Infinite Scroll (for future enhancement)
function setupInfiniteScroll() {
    window.addEventListener('scroll', () => {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000) {
            // Load more posts
            loadMorePosts();
        }
    });
}

function loadMorePosts() {
    // This would typically fetch more posts from an API
    showNotification('Loading more posts...', 'info');
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to publish post
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (postContent === document.activeElement) {
            createPost();
        }
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        resetPostForm();
    }
});

// Make functions globally available
window.toggleLike = toggleLike;
window.openComments = openComments;
window.sharePost = sharePost;
window.savePost = savePost;
window.removeMedia = removeMedia;
window.votePoll = votePoll;
