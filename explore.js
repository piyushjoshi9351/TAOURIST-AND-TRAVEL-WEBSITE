// const touristData = {
//     jaipur: [
//         { name: "Amber Fort", description: "A magnificent fort with intricate architecture.", image: "amer.jpg", rating: 4.7, extraInfo: "Buy traditional Rajasthani handicrafts" },
//         { name: "Hawa Mahal", description: "The Palace of Winds, an iconic structure.", image: "hawamahal.jpg", rating: 4.6, extraInfo: "Best to visit at sunrise" },
//         { name: "City Palace", description: "A beautiful blend of Mughal and Rajput architecture.", image: "city palace.jpg", rating: 4.8, extraInfo: "Explore the museums inside" },
//         { name: "Jantar Mantar", description: "A collection of astronomical instruments.", image: "jantarmantar.jpg", rating: 4.5, extraInfo: "Visit the observatory" }
//     ],
//     delhi: [
//         { name: "India Gate", description: "A war memorial and a symbol of pride.", image: "indiagate.jpg", rating: 4.7, extraInfo: "Evening walks around the gate" },
//         { name: "Qutub Minar", description: "Tallest brick minaret in the world.", image: "qutubminar.jpg", rating: 4.6, extraInfo: "Enjoy the light and sound show" },
//         { name: "Red Fort", description: "Historic fort and UNESCO World Heritage site.", image: "redfort.jpg", rating: 4.9, extraInfo: "Visit the museum inside" },
//         { name: "Lotus Temple", description: "A Bahá'í House of Worship notable for its flower-like shape.", image: "lotustemple.jpg", rating: 4.8, extraInfo: "Great place for meditation" }
//     ],
//     mumbai: [
//         { name: "Gateway of India", description: "An arch-monument built in the early 20th century.", image: "gatewayofinida.jpg", rating: 4.7, extraInfo: "Best viewed during sunset" },
//         { name: "Marine Drive", description: "A scenic coastal road in Mumbai.", image: "marinedrive.jpg", rating: 4.6, extraInfo: "Walk along the promenade during the evening" },
//         { name: "Elephanta Caves", description: "A UNESCO World Heritage site known for ancient rock-cut caves.", image: "elephantacave.jpg", rating: 4.8, extraInfo: "Take a ferry ride from the Gateway of India" },
//         { name: "Chhatrapati Shivaji Maharaj Terminus", description: "A historic railway station with Victorian Gothic architecture.", image: "shivaji.jpg", rating: 4.9, extraInfo: "Visit this iconic site and see its stunning architecture" }
//     ],
//     agra: [
//         { name: "Taj Mahal", description: "A symbol of love and one of the Seven Wonders of the World.", image: "tajmahal.jpg", rating: 4.9, extraInfo: "A must-visit landmark" },
//         { name: "Agra Fort", description: "A historical fort and UNESCO World Heritage site.", image: "agrafort.jpg", rating: 4.8, extraInfo: "Explore the fort and its beautiful gardens" },
//         { name: "Fatehpur Sikri", description: "A city built by Emperor Akbar, known for its architecture.", image: "FatehputSikri.jpg", rating: 4.7, extraInfo: "Visit the Jama Masjid and Buland Darwaza" },
//         { name: "Mehtab Bagh", description: "A garden with a stunning view of the Taj Mahal.", image: "mehtabbaghagra.jpg", rating: 4.6, extraInfo: "Best place to view the Taj Mahal at sunset" }
//     ],
//     varanasi: [
//         { name: "Kashi Vishwanath Temple", description: "One of the most famous Hindu temples dedicated to Lord Shiva.", image: "kashitemple.jpg", rating: 4.8, extraInfo: "A sacred site for pilgrims" },
//         { name: "Dashashwamedh Ghat", description: "A main ghat famous for Ganga Aarti.", image: "Dashashwamedh Ghat.jpg", rating: 4.7, extraInfo: "Attend the evening Ganga Aarti" },
//         { name: "Sarnath", description: "Where Buddha delivered his first sermon.", image: "sarnath.jpg", rating: 4.6, extraInfo: "Explore the archaeological site and museums" },
//         { name: "Manikarnika Ghat", description: "A sacred ghat known for religious rituals.", image: "Manikarnika-Ghat-varanasi.jpg", rating: 4.9, extraInfo: "Experience the spiritual atmosphere of the ghat" }
//     ],
//     goa: [
//         { name: "Baga Beach", description: "Famous for its nightlife and water sports.", image: "baga-sea-beach.jpg", rating: 4.7, extraInfo: "Enjoy water sports and beach activities" },
//         { name: "Dudhsagar Waterfalls", description: "A majestic four-tiered waterfall.", image: "waterfall.jpg", rating: 4.8, extraInfo: "Trek to the falls or take a jeep ride" },
//         { name: "Basilica of Bom Jesus", description: "A UNESCO World Heritage site in Old Goa.", image: "basilica-of-bom-jesus.jpg", rating: 4.6, extraInfo: "Visit the church and its historical artifacts" },
//         { name: "Fort Aguada", description: "A well-preserved 17th-century Portuguese fort.", image: "Aguada-Fort_600.jpg", rating: 4.7, extraInfo: "Visit the lighthouse and enjoy the panoramic views" }
//     ]
// };

// function loadCitySpots() {
//     const city = document.getElementById('citySelector').value;
//     const spotsContainer = document.getElementById('touristSpots');
//     const extraInfoSection = document.getElementById('extraInfo');
    
//     spotsContainer.innerHTML = '';  // Clear previous content
//     extraInfoSection.innerHTML = '';  // Clear extra info section
    
//     if (city && touristData[city]) {
//         touristData[city].forEach(spot => {
//             const spotCard = document.createElement('div');
//             spotCard.className = 'spot-card';
            
//             spotCard.innerHTML = `
//                 <img src="images/${spot.image}" alt="${spot.name}">
//                 <h3>${spot.name}</h3>
//                 <p>${spot.description}</p>
//                 <div class="rating">⭐ ${spot.rating}</div>
//                 <div class="extra-info" onclick="showMoreInfo('${spot.extraInfo}')">More Info</div>
//             `;
            
//             spotsContainer.appendChild(spotCard);
//         });

//         // Add extra information
//         extraInfoSection.innerHTML = `
//             <h2>Things to Do in ${city.charAt(0).toUpperCase() + city.slice(1)}</h2>
//             <ul>
//                 <li>Shopping at local markets</li>
//                 <li>Try local cuisine</li>
//                 <li>Take a boat ride (if applicable)</li>
//                 <li>Visit nearby historical landmarks</li>
//             </ul>
//         `;
//     } else {
//         spotsContainer.innerHTML = '<p>Please select a city to view tourist spots.</p>';
//     }
// }

// function showMoreInfo(info) {
//     alert(info); // Display extra information
// }
