document.addEventListener('DOMContentLoaded', () => {
    // Get references to all necessary DOM elements
    const occasionInput = document.getElementById('occasion');
    const genderButtons = document.querySelectorAll('.gender-btn');
    const weatherButtons = document.querySelectorAll('.weather-btn');
    const styleButtons = document.querySelectorAll('.style-btn');
    const generateButton = document.getElementById('generate-outfit-btn');
    const outfitDetailsDiv = document.getElementById('outfit-details');
    const outfitDisplay = document.getElementById('outfit-suggestion');
    const body = document.body;

    let selectedGender = '';
    let selectedWeather = '';
    let selectedStyle = '';

    // Function to handle button selection (add 'active' class)
    function handleButtonClick(buttons, dataAttribute, valueSetter) {
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove 'active' class from all buttons in the group
                buttons.forEach(btn => btn.classList.remove('active'));
                // Add 'active' class to the clicked button
                button.classList.add('active');
                // Set the selected value
                valueSetter(button.dataset[dataAttribute]);
            });
        });
    }

    // Initialize button selection handlers
    handleButtonClick(genderButtons, 'gender', (val) => selectedGender = val);
    handleButtonClick(weatherButtons, 'weather', (val) => selectedWeather = val);
    handleButtonClick(styleButtons, 'style', (val) => selectedStyle = val);

    // Main outfit generation logic
    generateButton.addEventListener('click', () => {
        const occasion = occasionInput.value.toLowerCase().trim();

        // Basic validation
        if (!selectedGender || !selectedWeather || !selectedStyle) {
            outfitDetailsDiv.innerHTML = '<p style="color: #e74c3c;">Please select gender, weather, and style!</p>';
            outfitDetailsDiv.style.opacity = 1;
            outfitDetailsDiv.style.transform = 'translateY(0)';
            return;
        }

        // Initialize outfit with default values
        let outfit = {
            top: '',
            bottom: '',
            accessories: '',
            tone: 'neutral' // Default tone for TinyColor.js
        };

        // --- Outfit Suggestion Logic - More Nuanced Approach ---

        // 1. Establish Base Outfit based on Gender
        if (selectedGender === 'male') {
            outfit.top = 'A comfortable t-shirt';
            outfit.bottom = 'Well-fitting jeans';
            outfit.accessories = 'A classic watch';
        } else { // female
            outfit.top = 'A stylish blouse';
            outfit.bottom = 'A versatile skirt';
            outfit.accessories = 'A simple necklace';
        }

        // 2. Adjust for Weather (Significantly modifies the base)
        if (selectedWeather === 'hot') {
            if (selectedGender === 'male') {
                outfit.top = 'Lightweight linen shirt';
                outfit.bottom = 'Breathable chino shorts';
                outfit.accessories += ', Sunglasses, Canvas sneakers, Baseball cap';
            } else { // female
                outfit.top = 'Flowy sundress or a light camisole';
                outfit.bottom = 'Sandals or espadrilles'; // Sundress acts as combined top/bottom
                outfit.accessories += ', Wide-brim hat, Sunglasses, Woven tote bag';
            }
            outfit.tone = 'bright';
        } else if (selectedWeather === 'cold') {
            if (selectedGender === 'male') {
                outfit.top = 'Warm wool sweater over a long-sleeve tee';
                outfit.bottom = 'Thick corduroy pants or dark wash jeans';
                outfit.accessories += ', Wool scarf, Leather gloves, Beanie, Insulated boots';
            } else { // female
                outfit.top = 'Cozy turtleneck knit sweater';
                outfit.bottom = 'Wool blend trousers or warm leggings with a midi skirt';
                outfit.accessories += ', Chunky scarf, Knit gloves, Boots, Stylish leather handbag';
            }
            outfit.tone = 'darker';
        } else if (selectedWeather === 'rainy') {
            if (selectedGender === 'male') {
                outfit.top = 'Waterproof jacket over a casual shirt';
                outfit.bottom = 'Dark wash jeans or water-resistant trousers';
                outfit.accessories += ', Umbrella, Waterproof boots, Backpack';
            } else { // female
                outfit.top = 'Stylish trench coat or a hooded rain jacket';
                outfit.bottom = 'Skinny jeans or ankle boots';
                outfit.accessories += ', Compact umbrella, Rain boots, Crossbody bag';
            }
            outfit.tone = 'muted';
        } else { // dry (moderate/default)
            if (selectedGender === 'male') {
                outfit.top = 'Button-up shirt (cotton/chambray)';
                outfit.bottom = 'Chinos or dark jeans';
                outfit.accessories += ', Light jacket (denim/bomber), Casual sneakers';
            } else { // female
                outfit.top = 'Elegant blouse or a fitted top with a cardigan';
                outfit.bottom = 'Straight-leg jeans or a pleated midi skirt';
                outfit.accessories += ', Handbag, Loafers/ballet flats';
            }
            outfit.tone = 'neutral';
        }

        // 3. Apply Style (Strongly influences the main pieces based on current context)
        // This section should modify the weather-adjusted outfit.
        if (selectedStyle === 'formal') {
            if (selectedGender === 'male') {
                outfit.top = 'Crisp white dress shirt, a tailored ' + (occasion.includes('wedding') ? 'Tuxedo' : 'Suit Jacket') + ' (black/navy)';
                outfit.bottom = 'Matching dress pants';
                outfit.accessories = 'Silk tie/bow tie, Polished dress shoes, Cufflinks, Pocket square, High-end watch';
                if (selectedWeather === 'cold') outfit.top += ' & an elegant overcoat';
            } else { // female
                outfit.top = (occasion.includes('wedding') ? 'Elegant evening gown' : 'Chic cocktail dress or a tailored pantsuit') + ' (black/white/navy/pastels)';
                outfit.bottom = 'Heels or dress pumps';
                outfit.accessories = 'Delicate diamond/pearl jewelry, Sophisticated clutch bag, Sheer stockings (optional)';
                if (selectedWeather === 'cold') outfit.top = 'Long-sleeved formal gown or a velvet suit with a warm shawl';
            }
            outfit.tone = 'elegant'; // Tone for UI background
        } else if (selectedStyle === 'classic') {
            if (selectedGender === 'male') {
                outfit.top = (selectedWeather === 'hot' ? 'Polo shirt' : 'Oxford button-down shirt with a V-neck sweater');
                outfit.bottom = 'Khaki chinos or tailored wool trousers';
                outfit.accessories = 'Leather belt, Loafers or brogues, Classic wristwatch';
            } else { // female
                outfit.top = (selectedWeather === 'hot' ? 'Striped Breton tee' : 'Silk blouse with a structured blazer');
                outfit.bottom = 'A-line skirt or tailored dark wash jeans';
                outfit.accessories = 'Pearl earrings, Ballet flats or low heels, Quilted shoulder bag';
            }
            outfit.tone = 'sophisticated';
        } else if (selectedStyle === 'streetwear') {
            if (selectedGender === 'male') {
                outfit.top = (selectedWeather === 'hot' ? 'Oversized graphic tee' : 'Layered hoodie with a trendy bomber jacket');
                outfit.bottom = 'Distressed cargo pants or baggy denim jeans';
                outfit.accessories = 'Chunky sneakers, Beanie or snapback cap, Chain necklace, Crossbody utility bag';
            } else { // female
                outfit.top = (selectedWeather === 'hot' ? 'Cropped tank top & oversized denim jacket' : 'Baggy hoodie or a cropped sweatshirt');
                outfit.bottom = 'High-waisted ripped jeans or a mini skirt with fishnet stockings';
                outfit.accessories = 'Platform sneakers, Bucket hat, Mini backpack, Hoop earrings';
            }
            outfit.tone = 'vibrant';
        } else if (selectedStyle === 'comfy') {
            if (selectedGender === 'male') {
                outfit.top = (selectedWeather === 'hot' ? 'Loose-fit cotton tank top' : 'Soft fleece sweatshirt');
                outfit.bottom = 'Joggers or relaxed-fit sweatpants';
                outfit.accessories = 'Slide sandals or comfortable sneakers, Cozy socks, Headphones';
            } else { // female
                outfit.top = (selectedWeather === 'hot' ? 'Soft modal camisole' : 'Oversized knit sweater or a plush robe');
                outfit.bottom = 'Buttery soft leggings or wide-leg lounge pants';
                outfit.accessories = 'Fuzzy slippers or Ugg boots, Warm socks, Eye mask';
            }
            outfit.tone = 'calm';
        } else if (selectedStyle === 'bohemian') {
            if (selectedGender === 'male') {
                outfit.top = (selectedWeather === 'hot' ? 'Loose-fitting printed short-sleeve shirt' : 'Embroidered tunic shirt in natural fabrics');
                outfit.bottom = 'Linen drawstring pants or distressed light wash jeans';
                outfit.accessories = 'Leather sandals, Beaded bracelets, Wide-brim felt hat, Layered necklaces with natural elements';
            } else { // female
                outfit.top = (selectedWeather === 'hot' ? 'Flowy off-the-shoulder blouse with intricate lace' : 'Peasant blouse with ethnic prints and embroidery');
                outfit.bottom = 'Tiered maxi skirt or wide-leg palazzo pants with floral patterns';
                outfit.accessories = 'Wedge sandals or bare feet, Dangly feather earrings, Headband/scarf, Fringe bag, Stacked rings';
            }
            outfit.tone = 'earthy';
        }

        // 4. Occasion Influence (Final adjustments or strong overrides)
        if (occasion.includes('wedding')) {
            // Already heavily influenced by 'formal' style. Ensure accessories are top-tier.
            if (selectedGender === 'male') {
                outfit.accessories = 'Designer watch, Polished dress shoes, Elegant bow tie, Silk pocket square';
            } else {
                outfit.accessories = 'Diamond stud earrings, Statement necklace, Designer clutch, Strappy heels';
            }
            outfit.tone = 'elegant';
        } else if (occasion.includes('party')) {
            if (selectedStyle === 'formal' || selectedStyle === 'classic') {
                if (selectedGender === 'male') {
                    outfit.top = outfit.top.replace('dress shirt', 'patterned dress shirt') + ' & a velvet blazer';
                    outfit.accessories += ', Trendy loafers';
                } else {
                    outfit.top = outfit.top.replace('blouse', 'sparkling top') + ' or a sequin mini dress';
                    outfit.accessories += ', Statement jewelry, Heeled ankle boots';
                }
            } else if (selectedStyle === 'streetwear') {
                if (selectedGender === 'male') {
                    outfit.top = 'A statement graphic jacket & a band tee';
                    outfit.accessories += ', Limited edition sneakers';
                } else {
                    outfit.top = 'A mesh crop top & leather pants';
                    outfit.bottom = 'High-waisted cargo pants';
                    outfit.accessories += ', Platform boots, Choker necklace';
                }
            } else { // general party
                if (selectedGender === 'male') outfit.top += ' & a stylish jacket';
                if (selectedGender === 'female') outfit.top += ' & some sparkly details';
            }
            outfit.accessories += ', A small, chic bag';
            outfit.tone = 'vibrant';
        } else if (occasion.includes('work') || occasion.includes('business')) {
            // Always lean towards professional for work
            if (selectedGender === 'male') {
                outfit.top = 'Tailored dress shirt, ' + (selectedWeather === 'cold' ? 'Wool blazer' : 'Lightweight blazer') + ' or a vest';
                outfit.bottom = 'Formal trousers (charcoal/navy)';
                outfit.accessories = 'Leather dress shoes, Professional watch, Briefcase/messenger bag';
            } else { // female
                outfit.top = 'Sophisticated blouse & a fitted blazer';
                outfit.bottom = 'Pencil skirt or tailored wide-leg pants';
                outfit.accessories = 'Low heels or elegant flats, Structured handbag, Minimalist jewelry';
            }
            outfit.tone = 'professional';
        } else if (occasion.includes('casual')) {
            // Emphasize comfort and relaxed elements, tone down formality if any
            if (selectedStyle === 'formal' || selectedStyle === 'classic') {
                if (selectedGender === 'male') {
                    outfit.top = 'A relaxed polo shirt & a denim jacket';
                    outfit.bottom = 'Comfortable chinos';
                } else {
                    outfit.top = 'A soft knit tee & an open cardigan';
                    outfit.bottom = 'Comfortable straight-leg jeans';
                }
            }
            outfit.accessories = 'Sneakers, Tote bag, Simple cap (optional)';
            outfit.tone = 'calm';
        }


        // Display the outfit with animation
        // For 'Sundress', 'Evening gown', 'Cocktail dress', bottom will not be displayed separately
        const combinedOutfits = ['sundress', 'evening gown', 'cocktail dress', 'pantsuit', 'jumpsuit', 'robe']; // Keywords for combined top/bottom
        const isCombinedOutfit = combinedOutfits.some(keyword => outfit.top.toLowerCase().includes(keyword));

        const bottomDisplay = isCombinedOutfit ? '' : `<p><strong>Bottom:</strong> ${outfit.bottom}</p>`;

        const outfitHTML = `
            <p><strong>Top:</strong> ${outfit.top}</p>
            ${bottomDisplay}
            <p><strong>Accessories:</strong> ${outfit.accessories}</p>
        `;

        outfitDetailsDiv.innerHTML = outfitHTML;

        // Anime.js animation (fade-in and slide-up stagger)
        anime.remove('#outfit-details p'); // Clear previous animations if any
        anime({
            targets: '#outfit-details p',
            opacity: [0, 1],
            translateY: [20, 0],
            delay: anime.stagger(100), // Stagger by 100ms
            easing: 'easeOutQuad'
        });

        // TinyColor.js integration for background color
        let bgColor;
        switch (outfit.tone) {
            case 'bright':
                bgColor = tinycolor('#F8E0F0').setAlpha(0.7).toRgbString(); // Light pastel pink
                break;
            case 'darker':
                bgColor = tinycolor('#D5EFFD').setAlpha(0.7).toRgbString(); // Light pastel blue
                break;
            case 'muted':
                bgColor = tinycolor('#E0F7FA').setAlpha(0.7).toRgbString(); // Light pastel cyan
                break;
            case 'elegant':
                // Elegant formal pastel - soft grey-blue, almost ethereal
                bgColor = tinycolor('#E8F0F3').setAlpha(0.8).toRgbString();
                break;
            case 'sophisticated':
                bgColor = tinycolor('#EDE7F6').setAlpha(0.7).toRgbString(); // Light pastel lavender
                break;
            case 'vibrant':
                bgColor = tinycolor('#FFF9C4').setAlpha(0.7).toRgbString(); // Light pastel yellow
                break;
            case 'calm':
                bgColor = tinycolor('#F1F8E9').setAlpha(0.7).toRgbString(); // Light pastel green
                break;
            case 'earthy':
                bgColor = tinycolor('#FFECB3').setAlpha(0.7).toRgbString(); // Soft peach/cream
                break;
            case 'professional':
                bgColor = tinycolor('#E3F2FD').setAlpha(0.7).toRgbString(); // Light pastel corporate blue
                break;
            case 'neutral':
            default:
                bgColor = tinycolor('#F0F4C3').setAlpha(0.7).toRgbString(); // Light pastel lime
                break;
        }

        // Apply background color to the outfit display div
        outfitDisplay.style.backgroundColor = bgColor;
        // Also subtly change body background
        body.style.backgroundColor = tinycolor(bgColor).setAlpha(0.3).lighten(10).toRgbString();
    });
});