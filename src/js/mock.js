// Example data
const mock = {
    // Scene information
    "title": "SC4.16", // The custom identifier
    "i18n": "en", // Interface language
    "mode": "light", // light or dark mode
    "init": "action", // initial position of the animation (lockscreen, sleep, first action)
    "lockscreenTime": false, // Display clock or battery graphic on lockscreen
    "lockEnabled": false, // Enable return to lockscreen
    "autoStart": true,

    // Main character ("owner")
    "nickname":"Jake",
    "background":"images/default/wallpaper-2.jpg",

    "actions": [
        {
            // App styles
            "type": "app", // Custom app action type
            "segment": "messages", // Action subtype
            "custom": true,
            "id": "KjDtR1ODjVv2PpWKHrCY",
            "interval": 0.1,

            "opponent": "Joy", // Antagonist callname
            "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544", // Antagonist Avatar

        }
    ],

    /* Techncial data
    "autoStart":false,
    "deviceRef":"accounts/jonnydepony/devices/9AC87B64-8416-4032-88A3-ACE432C9E83B",
    "playing":true,
    "timestamp":"2025-12-19T10:53:42Z",
    "cleared":true,
    "sceneRef":"accounts/jonnydepony/productions/3krIIsh6fZ8Bjc2iWxRR/scenes/vGgX9YRHDQ6ky5qr0qUX",
    */
};

/* 
// Notification
    {
        "type": "notification", // action type
        "segment": "text", // text or audio subtype
        "id": "LR1HdqVBGwVT9WJpvqFj",

        // Owner
        "background": "images/default/wallpaper-2.jpg",
        
        // Opponent
        "opponent": "Jazz", // callname
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544", // avatar
        
        // Notification
        "text": "Is it actor-proof? 🧐", // message
        "appType": "call", // app icon
        "timeout": true, // hide after timout, when positioned on top (not lockscreen)
        "timer": false, // action trigger count-down

        // Expanded interaction
        "response": true, // allow response expanse
        "responseText": "Let's make a very long text here so we can test...", // response message
        "audioDuration": 4, // when audio message, duration of the audio file in seconds
    },

//Video call example data
    {
        "animated": false,
        "timer": false,
        "id": "eU1ietHsettitFOU7FNW",
        "background": "images/default/wallpaper-2.jpg",
        "interval": 0,
        "timerInterval": "10",
        "marker": "cross",
        "type": "external",
        "info": "capture",
        "order": 0,
        "target": "capture",
        "segment": "takeover",
        "url": "https://admin.set-ops.com/videocall"
    },

// Emergency call
    {
        "timeout": true,
        "title": "",
        "background": "images/default/wallpaper-2.jpg",
        "order": 0,
        "id": "QIhpetZa4voT15Ot5w9P",
        "image": "",
        "clock": "12:00",
        "mode": "photo",
        "timerInterval": "3",
        "flash": true,
        "timeoutInterval": "2",
        "timer": true,
        "footer": "",
        "interval": 1,
        "segment": "emergency",
        "info": "Animated",
        "type": "special",
        "animated": true,
        "frontfacing": false,
        "scrollable": false,
        "theme": ""
    },

// Single Image
    {
        "theme": "browser",
        "background": false,
        "id": "kdThBMwOLxmpijf8Lp3F",
        "scrollable": true,
        "title": " Image",
        "order": 2,
        "mode": "photo",
        "interval": 1,
        "animated": false,
        "type": "single",
        "flash": true,
        "info": "Selected image",
        "frontfacing": false,
        "segment": "image",
        "image": "",
        "timer": true
    },

// Camera mode
    {
        "type": "single", // picture action type
        "segment": "camera", // action subtype
        "custom": false, // toggle to access custom html
        "id": "GUMz6kNJEmDa0QRwTvBn",

        "flash": true, // simulate camera flash when taking picture

        // Owner
        "background": "images/default/wallpaper-2.jpg",
    },

// Incoming call
    {
        "id": "tQx3CFWsA7Nd09A4im0D",
        "opponent": "Cowie",
        "timer": true,
        "timeoutInterval": "5",
        "answer": false,
        "timerInterval": "1",
        "order": 0,
        "proximity": true,
        "info": "From Cowie",
        "ending": false,
        "segment": "incoming",
        "answerDelay": "2",
        "endingDelay": "10",
        "type": "call",
        "timeout": true,
        "interval": 1,
        "animated": false,
        "background": "images/default/wallpaper-4.jpg",
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2F1VN5vg9sAncmIxHhIrUYcMzjpy12-1751299527119?alt=media&token=e5cfbd39-01ee-4129-896b-f01a532ab9e2"
    },

// Outgoing call
    {
        "type": "call", // call action type
        "segment": "outgoing", // action subtype
        "custom": true, // use custom html for this action: ./html/custom/sc1-call.html
        "id": "C1q9H0klIbf84NdP0ndr",

        // Owner
        "background": "images/default/wallpaper-2.jpg",
        
        // Opponent
        "opponent": "Father",
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca", // avatar

        "proximity": true, // darken screen when proximity sensor is covered
    },

// Keypad
    {
        "type": "keypad",
        "keypad": "911",
        "id": "keypad-0",
        "info": "Leading action",
        "clickable": true
    }

// Contact detail
    {
        "type": "contact",
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2F1VN5vg9sAncmIxHhIrUYcMzjpy12-1751299527119?alt=media&token=e5cfbd39-01ee-4129-896b-f01a532ab9e2",
        "nickname": "Cowie",
        "firstname": "",
        "name": "",
        "phone": "",
        "email": "",
        "id": "contact-0",
        "info": "Leading action",
        "clickable": true
    },
    
*/

// -- ARCHIVE --

/* Data SC3.31
{
    // Scene information
    "title": "SC3.31",
    "i18n": "en",
    "mode": "light",
    "init": "action",
    "lockscreenTime": false,
    "lockEnabled": false,
    "autoStart":true,
    "nickname":"Patience",
    "background":"images/default/wallpaper-2.jpg",

    "actions":[
        // Single Image Action
        {
            // App styles
            "type": "single",
            "segment": "image",
            "custom": true,
            "id": "KjDtR1ODjVv2PpWKHrCY",
            "interval": 0.1
            
        }
    ],
};*/

/* Data SC4.31 
{
    // Scene information
    "title": "SC4.31", // The custom identifier
    "i18n": "en", // Interface language
    "mode": "light", // light or dark mode
    "init": "action", // initial position of the animation (lockscreen, sleep, first action)
    "lockscreenTime": false, // Display clock or battery graphic on lockscreen
    "lockEnabled": false, // Enable return to lockscreen
    "autoStart": true,

    // Main character ("owner")
    "nickname": "Patience",
    "background": "images/default/wallpaper-2.jpg",

    "actions": [
        // Single Image Action - Search Results
        {
            "type": "single",
            "segment": "image",
            "custom": true,
            "id": "KjDtR1ODjVv2PpWKHrCY",
            "interval": 0.15,
            "title": "Search",
            "footer": "",
            "theme": "",
            "scrollable": true,
            "image": "images/custom/result-benny.png"
        },
        // Single Image Action - Benny Profile
        {
            "type": "single",
            "segment": "image",
            "id": "bennyProfileAction",
            "title": "",
            "footer": "",
            "theme": "",
            "scrollable": true,
            "image": "images/custom/benny-profile.png"
        }
    ],
}*/

/* Data SC5.09
{
    "title": "SC5.09",
    "i18n": "en",
    "mode": "light",
    "init": "lockscreen",
    "lockscreenTime": false,
    "lockEnabled": true,
    "nickname":"Patience",
    "background":"images/default/wallpaper-2.jpg",
    "actions":[
        {
            "type": "single",
            "segment": "image",
            "custom": true,
            "id": "KjDtR1ODjVv2PpWKHrCY",
            "title": "Search",
            "footer": "",
            "theme": "",
            "scrollable": true, // allow to scroll when image is larger than screen
            "image": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2Fhappy-duck%2Fproductions%2F1HYlhH6aGeJGFEtdfhFY%2F1771867800873?alt=media&token=84904706-53cc-4f33-9108-980a87450c6f",
        }
    ]
};
*/