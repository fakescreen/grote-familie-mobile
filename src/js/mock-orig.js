// Example data
const mock = {
    "id": "7SZkRIwPBcbSeuyPmCM4",
    "mode": "light",
    "lockscreen": "images/default/wallpaper-1.jpg",
    "background": "images/default/wallpaper-1.jpg",
    "lockEnabled": true,
    "i18n": "en",
    "displayIcons": true,
    "init": "lockscreen",
    "title": "Sleep test",
    "autoStart": false,
    "lockscreenTime": false,
    "playing": true,
    "nickname": "Father",
    "actions": [
        {
            "id": "5ggCr3MU68alPS3Lui7o",
            "text": "I'm trying to call you",
            "answerDelay": "2",
            "ending": false,
            "videocall": false,
            "responseText": "okay",
            "info": "I'm trying to call you",
            "proximity": true,
            "type": "notification",
            "timerInterval": "10",
            "opponent": "Cat",
            "answer": false,
            "appType": "messages",
            "timer": false,
            "endingDelay": "10",
            "timeout": false,
            "timeoutInterval": "4",
            "leading": "contact",
            "audioDuration": 4,
            "segment": "text",
            "response": true,
            "leadingKeypad": "",
            "order": 0,
            "interval": 0,
            "animated": false,
            "background": "images/default/wallpaper-2.jpg",
            "avatar": ""
        },
        {
            "id": "TgijADOGqxWijyXgGB4q",
            "videocall": false,
            "audioDuration": 4,
            "leading": "contact",
            "timerInterval": "10",
            "proximity": true,
            "timeout": true,
            "leadingKeypad": "",
            "responseText": "okay",
            "response": true,
            "ending": false,
            "info": "From Cat",
            "order": 1,
            "appType": "messages",
            "type": "call",
            "opponent": "Cat",
            "timer": false,
            "endingDelay": "10",
            "segment": "incoming",
            "text": "I'm trying to call you",
            "answerDelay": "2",
            "answer": false,
            "timeoutInterval": "4",
            "interval": 0,
            "animated": false,
            "background": "images/default/wallpaper-2.jpg",
            "avatar": ""
        }

    
    ]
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