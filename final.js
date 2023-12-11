let localArtworks = []; 
//setup function
const setUp = () => {
    $(".artworks").hide();
    $(".create-artwork-form").hide();
    $("#login").on("click", login);
    $("#create-artwork-button").on("click", createArtwork); 
    getArtworkData();
};

//login 
const authOK = (userName, userPasscode) => {
    return userName === "name" && userPasscode === "pass";
};

const login = () => {
    console.log("Logging in");
    let userName = $("#id_Name").val();
    let userPasscode = $("#id_Passcode").val();
    console.log(userName, userPasscode);
    if (authOK(userName, userPasscode)) {
        let nameStr = $(`<h3>Welcome, ${userName} account handler!</h3>`);
        $("header").append(nameStr);
        $(".access").hide();
        $(".artworks").show();
        $(".create-artwork-form").show();
    getArtworkData();
    displayArtworks();

    } else {
        console.log("Authentication failed");
    }
    $(".artworks").on("click", createArtwork);
};

//get data from api using AJAX
const getArtworkData = () => {
    localArtworks = []; // Clear the array before fetching new data
    $.ajax({
        url: 'https://api.artic.edu/api/v1/artworks?limit=5',
        method: 'GET',
        success: function(response) {
            localArtworks = response.data; // Store the new artworks
            console.log("Fetched Artworks: ", localArtworks); // Debugging
            displayArtworks(); // Refresh the display
        },
        error: function() {
            $('.artworks').append('<p>Error loading artworks.</p>');
        }
    });
};

//Display Data
const displayArtworks = () => {
    $(".artwork-list").empty();
    localArtworks.forEach((artwork, index) => {
        const artworkDiv = $('<div class="artwork-item"></div>');
        artworkDiv.append(`<h3>${artwork.title}</h3>`);
        artworkDiv.append(`<div class="artwork-info" style="display: none;"></div>`); 
        artworkDiv.append(`<button class='view-button' data-index='${index}'>View</button>`);
        artworkDiv.append(`<button class='update-button' data-index='${index}'>Update</button>`);
        artworkDiv.append(`<button class='delete-button' data-index='${index}'>Delete</button>`);
        $(".artwork-list").append(artworkDiv);
    });
    attachEventListeners();
};

//
const viewHandler = (index) => {
    let info = $(".artwork-item").eq(index).find(".artwork-info");
    let artwork = localArtworks[index];
    
    info.html(`
        Artist: ${artwork.artist_title}<br>
        Place of Origin: ${artwork.place_of_origin}
        <button class="close-info">Close</button>
    `);

    info.show(); // Show the details

    info.find(".close-info").on("click", () => {
        info.hide(); // Hide the details
    });
};


//the create in CRUD
const createArtwork = () => {
    const title = $("#newTitle").val();
    const placeOfOrigin = $("#newOrigin").val();
    const artistTitle = $("#newArtist").val();

    if (title && placeOfOrigin && artistTitle) {
        const newArtwork = {
            title: title,
            place_of_origin: placeOfOrigin,
            artist_title: artistTitle
        };

        localArtworks.push(newArtwork);
        displayArtworks();

        $("#newTitle").val('');
        $("#newOrigin").val('');
        $("#newArtist").val('');
    } else {
    }
};
//Update
const updateHandler = (index) => {
    let artwork = localArtworks[index];
    let updateForm = $(`<div class="updateForm">
        Title: <input type="text" class="update_title" value="${artwork.title}" size="10"/>
        Artist: <input type="text" class="update_artist" value="${artwork.artist_title}" size="10"/>
        Origin: <input type="text" class="update_origin" value="${artwork.place_of_origin}" size="10"/>
        <button class="saveUpdate">Save</button>
    </div>`);
    $(".artwork-item:eq(" + index + ")").append(updateForm);
    $(".saveUpdate").on("click", () => saveUpdateHandler(index));
};

const saveUpdateHandler = (index) => {
    let updatedArtwork = {
        title: $(".update_title").val(),
        artist_title: $(".update_artist").val(),
        place_of_origin: $(".update_origin").val()
    };
    localArtworks[index] = updatedArtwork;
    // Refresh the display
    displayArtworks();
};

//Delete
const deleteArtwork = (index) => {
    if (index > -1 && index < localArtworks.length) {
        // Animate the item before deleting
        $(".artwork-item").eq(index).fadeOut("slow", function() {
            localArtworks.splice(index, 1); // Remove the item from the array
            displayArtworks(); // Refresh the display
        });
    } else {
        alert("Invalid artwork index.");
    }
};

//view
const viewArtwork = (index) => {
    const artworkItem = $(".artwork-item").eq(index);
    artworkItem.find(".artist-info, .origin-info").toggle(); 
};


const attachEventListeners = () => {
    $(".view-button").off("click").on("click", function() {
        const index = $(this).data("index");
        viewHandler(index);
    });

    $(".update-button").off("click").on("click", function() {
        const index = $(this).data("index");
        updateHandler(index); 
    });

    $(".delete-button").off("click").on("click", function() {
        const index = $(this).data("index");
        deleteArtwork(index);
    });

};


$(document).ready(setUp);









