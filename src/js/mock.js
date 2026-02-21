// Example data
const mock = {
    "title":"SC1",
    "autoStart":false,
    "deviceRef":"accounts/jonnydepony/devices/9AC87B64-8416-4032-88A3-ACE432C9E83B",
    "nickname":"Cow",
    "i18n":"nl",
    "playing":true,
    "background":"images/default/wallpaper-2.jpg",
    "opponent":"Unknown",
    "actions":[

        {
            "answerDelay": "2",
            "appType": "call",
            "response": true,
            "answer": "Let's give it a try",
            "text": "Is it actor-proof? 🧐",
            "timerInterval": "2",
            "background": "images/default/wallpaper-2.jpg",
            "info": "Is it actor-proof? 🧐",
            "order": 1,
            "timeout": true,
            "animated": false,
            "timer": false,
            "interval": 0,
            "audioDuration": 4,
            "type": "notification",
            "leadingKeypad": "",
            "timeoutInterval": "2",
            "opponent": "Jazz",
            "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            "segment": "text",
            "proximity": false,
            "answerInterval": "10",
            "responseText": "Let's make a very long text here so we can test...",
            "leading": "contact",
            "id": "LR1HdqVBGwVT9WJpvqFj"
        },
        
        
        {
            "id": "call-outgoing",
            "type": "call",
            "segment": "outgoing",
            "leading": "keypad",
            "keypad": null,
            "proximity": true,
            "custom": true
        },
        {
        "id": "single-camera",
        "type": "single",
        "segment": "camera",
        "flash": true
        }
    ],
    "mode":"light",
    "timestamp":"2025-12-19T10:53:42Z",
    "displayIcons":true,
    "lockscreen":
    "images/default/wallpaper-2.jpg",
    "forceClick":false,
    "cleared":true,
    "sceneRef":"accounts/jonnydepony/productions/3krIIsh6fZ8Bjc2iWxRR/scenes/vGgX9YRHDQ6ky5qr0qUX",
    "init":"lockscreen",
    "lockscreenTime":false
};

/* 
// Notification
    {
        "answerDelay": "2",
        "appType": "call",
        "response": false,
        "answer": false,
        "text": "Is it actor-proof? 🧐",
        "timerInterval": "2",
        "background": "images/default/wallpaper-2.jpg",
        "info": "Is it actor-proof? 🧐",
        "order": 1,
        "timeout": true,
        "animated": false,
        "timer": false,
        "interval": 0,
        "audioDuration": 4,
        "type": "notification",
        "leadingKeypad": "",
        "timeoutInterval": "2",
        "opponent": "Jazz",
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
        "segment": "text",
        "proximity": false,
        "answerInterval": "10",
        "responseText": "hello",
        "leading": "contact",
        "id": "LR1HdqVBGwVT9WJpvqFj"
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
        "id": "x7zDoo8Jx1h2P5FdSl7n",
        "segment": "camera",
        "footer": "",
        "scrollable": false,
        "theme": "",
        "frontfacing": false,
        "image": "",
        "title": "",
        "flash": true,
        "info": "Selected image",
        "type": "single",
        "order": 0,
        "mode": "photo",
        "interval": 0,
        "animated": false,
        "background": "images/default/wallpaper-5.jpg"
    }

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
        "id": "cbVy68HlLlKRi9xTsCje",
        "answer": false,
        "timeout": 2,
        "answerDelay": "2",
        "timerInterval": "3",
        "ending": false,
        "proximity": true,
        "segment": "outgoing",
        "opponent": "Father",
        "type": "call",
        "endingDelay": "10",
        "videocall": false,
        "info": "",
        "leadingKeypad": "",
        "timer": false,
        "leading": "contact",
        "timeoutInterval": "2",
        "order": 0,
        "interval": 0,
        "animated": false,
        "background": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fproductions%2F1%2F1768397627519?alt=media",
        "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca"
    }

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