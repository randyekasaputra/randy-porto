// Portfolio Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                    item.classList.add('show');
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('show');
                }
            });
        });
    });

    // Animate progress bars when they come into view
    const progressBars = document.querySelectorAll('.progress');
    
    const animateProgressBars = () => {
        progressBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && !bar.classList.contains('animate')) {
                const width = bar.getAttribute('data-width');
                bar.style.setProperty('--target-width', width);
                bar.classList.add('animate');
            }
        });
    };

    // Initial check
    animateProgressBars();

    // Check on scroll
    window.addEventListener('scroll', animateProgressBars);

    // Smooth scrolling for navigation links (if any are added later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add hover effects to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Advanced typing effect for header text
    const typingName = document.getElementById('typing-name');
    const typingTagline = document.getElementById('typing-tagline');
    const typingCursor = document.querySelector('.typing-cursor');
    
    if (typingName && typingTagline) {
        const nameText = typingName.textContent;
        const taglineText = typingTagline.textContent;
        
        // Clear initial text
        typingName.textContent = '';
        typingTagline.textContent = '';
        
        // Typing effect for name
        const typeName = () => {
            let i = 0;
            const typeNameChar = () => {
                if (i < nameText.length) {
                    typingName.textContent += nameText.charAt(i);
                    i++;
                    setTimeout(typeNameChar, 80);
                } else {
                    // Start typing tagline after name is complete
                    setTimeout(typeTagline, 500);
                }
            };
            typeNameChar();
        };
        
        // Typing effect for tagline
        const typeTagline = () => {
            let i = 0;
            const typeTaglineChar = () => {
                if (i < taglineText.length) {
                    typingTagline.textContent += taglineText.charAt(i);
                    i++;
                    setTimeout(typeTaglineChar, 50);
                } else {
                    // Hide cursor after typing is complete
                    setTimeout(() => {
                        if (typingCursor) {
                            typingCursor.style.display = 'none';
                        }
                    }, 1000);
                }
            };
            typeTaglineChar();
        };
        
        // Start typing effect after page load
        setTimeout(typeName, 1000);
    }

    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add staggered animation for multiple elements
                if (entry.target.classList.contains('skill-item')) {
                    const skillItems = document.querySelectorAll('.skill-item');
                    const index = Array.from(skillItems).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.timeline-item, .org-card, .skill-item, .portfolio-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add scroll indicator functionality
    const scrollIndicator = document.querySelector('.scroll-arrow');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Add click effect to portfolio items
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add a subtle click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Ensure avatar image is always visible
    const avatarImg = document.querySelector('.avatar img');
    if (avatarImg) {
        avatarImg.style.opacity = '1';
        avatarImg.style.visibility = 'visible';
        avatarImg.style.display = 'block';
        
        // Force image to be visible even if it fails to load
        avatarImg.addEventListener('error', function() {
            this.style.opacity = '1';
            this.style.visibility = 'visible';
            this.style.display = 'block';
        });
    }
    
    // Ensure organization logos are always visible
    const orgLogos = document.querySelectorAll('.org-logo img');
    orgLogos.forEach(logo => {
        logo.style.opacity = '1';
        logo.style.visibility = 'visible';
        logo.style.display = 'block';
        
        // Force logo to be visible even if it fails to load
        logo.addEventListener('error', function() {
            this.style.opacity = '1';
            this.style.visibility = 'visible';
            this.style.display = 'block';
        });
    });
    
    // Add loading animation for other images (not avatar and org logos)
    const images = document.querySelectorAll('img:not(.avatar img):not(.org-logo img)');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Set initial opacity for smooth loading
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });

    // Add parallax effect to header (subtle)
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add counter animation for skills percentages
    const animateCounters = () => {
        const counters = document.querySelectorAll('.percentage');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const increment = target / 50; // Animation duration control
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current) + '%';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '%';
                }
            };
            
            updateCounter();
        });
    };

    // Trigger counter animation when skills section is visible
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        skillsObserver.observe(skillsSection);
    }

    // Add mobile menu functionality (if needed in future)
    const createMobileMenu = () => {
        // This can be expanded if navigation menu is added
        console.log('Mobile menu functionality ready');
    };

    // Initialize mobile menu
    createMobileMenu();

    // Add form validation (if contact form is added later)
    const validateForm = (form) => {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#e53e3e';
                isValid = false;
            } else {
                input.style.borderColor = '#cbd5e0';
            }
        });
        
        return isValid;
    };

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });

    // Add focus styles for keyboard navigation
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-navigation *:focus {
            outline: 2px solid #667eea !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(style);

    // Spotify-Style Audio Player Functionality
    const audio = document.getElementById('background-music');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playIcon = document.getElementById('play-icon');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const shuffleBtn = document.getElementById('shuffle-btn');
    const repeatBtn = document.getElementById('repeat-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeIcon = document.getElementById('volume-icon');
    const currentTrackElement = document.getElementById('current-track');
    const currentTimeElement = document.getElementById('current-time');
    const durationElement = document.getElementById('duration');
    const progressFill = document.getElementById('progress-fill');
    const progressBar = document.querySelector('.progress-bar');
    const progressHandle = document.getElementById('progress-handle');
    const playlistSidebar = document.getElementById('playlist-sidebar');
    const playlistToggle = document.getElementById('playlist-toggle');
    const closePlaylist = document.getElementById('close-playlist');
    const playlistTracks = document.getElementById('playlist-tracks');
    
    // Hindia Playlist with artwork
    const hindiaPlaylist = [
        {
            title: "Secukupnya",
            artist: "Hindia",
            src: "audio/hindia/hindia-secukupnya.mp3",
            artwork: "images/hindia-artwork.jpg"
        },
        {
            title: "Evakuasi",
            artist: "Hindia",
            src: "audio/hindia/hindia-evakuasi.mp3",
            artwork: "images/hindia-artwork.jpg"
        },
        {
            title: "Rumah Ke Rumah",
            artist: "Hindia",
            src: "audio/hindia/hindia-rumah-ke-rumah.mp3",
            artwork: "images/hindia-artwork.jpg"
        },
        {
            title: "Evaluasi",
            artist: "Hindia",
            src: "audio/hindia/hindia-evaluasi.mp3",
            artwork: "images/hindia-artwork.jpg"
        },
        {
            title: "Menari Dengan Bayangan",
            artist: "Hindia",
            src: "audio/hindia/hindia-menari-dengan-bayangan.mp3",
            artwork: "images/hindia-artwork.jpg"
        },
        {
            title: "Berdiri Di Depan",
            artist: "Hindia",
            src: "audio/hindia/hindia-berdiri-di-depan.mp3",
            artwork: "images/hindia-artwork.jpg"
        }
    ];
    
    let currentTrackIndex = 0;
    let isShuffled = false;
    let isRepeated = false;
    let isDragging = false;
    
    if (audio && playPauseBtn && playIcon && prevBtn && nextBtn && volumeSlider && currentTrackElement) {
        // Format time helper
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }
        
        // Load current track
        function loadTrack(index) {
            const track = hindiaPlaylist[index];
            audio.src = track.src;
            currentTrackElement.textContent = track.title;
            
            // Update track artwork
            const trackArtwork = document.getElementById('track-artwork');
            if (trackArtwork) {
                trackArtwork.src = track.artwork;
            }
            
            // Update playlist active state
            updatePlaylistActiveState();
            
            // Handle audio loading errors
            audio.addEventListener('error', function() {
                console.log('Audio file not found:', track.src);
                currentTrackElement.textContent = track.title + ' (File tidak tersedia)';
                playPauseBtn.disabled = true;
                playPauseBtn.style.opacity = '0.5';
            });
            
            // Re-enable play button when new track loads successfully
            audio.addEventListener('canplay', function() {
                playPauseBtn.disabled = false;
                playPauseBtn.style.opacity = '1';
            });
        }
        
        // Update playlist active state
        function updatePlaylistActiveState() {
            const playlistItems = document.querySelectorAll('.playlist-track');
            playlistItems.forEach((item, index) => {
                item.classList.toggle('active', index === currentTrackIndex);
            });
        }
        
        // Generate playlist
        function generatePlaylist() {
            playlistTracks.innerHTML = '';
            hindiaPlaylist.forEach((track, index) => {
                const playlistItem = document.createElement('div');
                playlistItem.className = 'playlist-track';
                if (index === currentTrackIndex) playlistItem.classList.add('active');
                
                playlistItem.innerHTML = `
                    <div class="playlist-track-artwork">
                        <img src="${track.artwork}" alt="${track.title}">
                    </div>
                    <div class="playlist-track-info">
                        <div class="playlist-track-title">${track.title}</div>
                        <div class="playlist-track-artist">${track.artist}</div>
                    </div>
                `;
                
                playlistItem.addEventListener('click', () => {
                    currentTrackIndex = index;
                    loadTrack(currentTrackIndex);
                    if (!audio.paused) {
                        audio.play();
                    }
                });
                
                playlistTracks.appendChild(playlistItem);
            });
        }
        
        // Play/Pause functionality
        playPauseBtn.addEventListener('click', function() {
            if (audio.paused) {
                audio.play();
                playIcon.className = 'fas fa-pause';
            } else {
                audio.pause();
                playIcon.className = 'fas fa-play';
            }
        });
        
        // Previous track
        prevBtn.addEventListener('click', function() {
            currentTrackIndex = (currentTrackIndex - 1 + hindiaPlaylist.length) % hindiaPlaylist.length;
            loadTrack(currentTrackIndex);
            if (!audio.paused) {
                audio.play();
            }
        });
        
        // Next track
        nextBtn.addEventListener('click', function() {
            if (isRepeated) {
                audio.currentTime = 0;
                audio.play();
            } else {
                currentTrackIndex = (currentTrackIndex + 1) % hindiaPlaylist.length;
                loadTrack(currentTrackIndex);
                if (!audio.paused) {
                    audio.play();
                }
            }
        });
        
        // Shuffle functionality
        shuffleBtn.addEventListener('click', function() {
            isShuffled = !isShuffled;
            shuffleBtn.style.color = isShuffled ? '#1db954' : '#ffffff';
        });
        
        // Repeat functionality
        repeatBtn.addEventListener('click', function() {
            isRepeated = !isRepeated;
            repeatBtn.style.color = isRepeated ? '#1db954' : '#ffffff';
        });
        
        // Auto play next track when current ends
        audio.addEventListener('ended', function() {
            if (!isRepeated) {
                if (isShuffled) {
                    currentTrackIndex = Math.floor(Math.random() * hindiaPlaylist.length);
                } else {
                    currentTrackIndex = (currentTrackIndex + 1) % hindiaPlaylist.length;
                }
                loadTrack(currentTrackIndex);
                audio.play();
            } else {
                audio.currentTime = 0;
                audio.play();
            }
        });
        
        // Progress bar functionality
        audio.addEventListener('timeupdate', function() {
            if (!isDragging) {
                const progress = (audio.currentTime / audio.duration) * 100;
                progressFill.style.width = progress + '%';
                progressHandle.style.left = progress + '%';
                currentTimeElement.textContent = formatTime(audio.currentTime);
            }
        });
        
        audio.addEventListener('loadedmetadata', function() {
            durationElement.textContent = formatTime(audio.duration);
        });
        
        // Progress bar click
        progressBar.addEventListener('click', function(e) {
            const rect = progressBar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percentage = clickX / rect.width;
            audio.currentTime = percentage * audio.duration;
        });
        
        // Volume control
        volumeSlider.addEventListener('input', function() {
            audio.volume = this.value / 100;
            
            if (this.value == 0) {
                volumeIcon.className = 'fas fa-volume-mute';
            } else if (this.value < 50) {
                volumeIcon.className = 'fas fa-volume-down';
            } else {
                volumeIcon.className = 'fas fa-volume-up';
            }
        });
        
        // Playlist toggle
        playlistToggle.addEventListener('click', function() {
            playlistSidebar.classList.toggle('open');
        });
        
        closePlaylist.addEventListener('click', function() {
            playlistSidebar.classList.remove('open');
        });
        
        // Set initial volume and load first track
        audio.volume = 0.5;
        loadTrack(currentTrackIndex);
        generatePlaylist();
        
        // Auto-play prevention (browsers require user interaction)
        document.addEventListener('click', function() {
            if (audio.paused) {
                playPauseBtn.style.opacity = '1';
            }
        }, { once: true });
        
        // Add pulsing animation when playing
        audio.addEventListener('play', function() {
            playPauseBtn.style.animation = 'pulse 1.5s ease-in-out infinite';
        });
        
        audio.addEventListener('pause', function() {
            playPauseBtn.style.animation = 'none';
        });
        
        // Keyboard controls
        document.addEventListener('keydown', function(e) {
            if (e.code === 'Space' && (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA')) {
                e.preventDefault();
                playPauseBtn.click();
            } else if (e.code === 'ArrowLeft') {
                e.preventDefault();
                prevBtn.click();
            } else if (e.code === 'ArrowRight') {
                e.preventDefault();
                nextBtn.click();
            }
        });
    }

    console.log('Portfolio website loaded successfully!');
});
