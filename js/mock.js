// Example data
const mock = {
    "id": "7SZkRIwPBcbSeuyPmCM4",
    "init": "sleep",
    "mode": "light",
    "nickname": "Father",
    "title": "Sleep test",
    "forceClick": false,
    "i18n": "en",
    "opponent": "Unknown",
    "displayIcons": true,
    "actions": [
        {
            "type": "notification",
            "timerInterval": "10",
            "segment": "text",
            "timer": false,
            "info": "Hello Daddy",
            "response": false,
            "order": 0,
            "avatar": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_creative_grungy_instagram_avatar_made_by_a_teenag_09488974-5646-4f02-af95-3c13981e58d5.png-1710854365795?alt=media&token=6a13883e-f8fb-436d-8eb7-b87a4ef32dc9",
            "responseText": "",
            "background": "images/default/wallpaper-2.jpg",
            "timeout": false,
            "text": "Hello Daddy",
            "id": "k2Qqd63SHy7GcNjlDn5O",
            "appType": "messages",
            "animated": false,
            "audioDuration": 4,
            "opponent": "Miss K.",
            "interval": 0
        }
    ],
    "playing": true,
    "background": "images/default/wallpaper-2.jpg",
    "autoStart": false,
    "lockscreenTime": false,
    "lockscreen": "images/default/wallpaper-2.jpg"
};

const mockManual = {
    "autoStart": false,
    "id": 1,
    "init":"sleep",
    "opponent":"Unknown",
    "title":"Scene 1",
    "nickname":"D Jay",
    "i18n":"nl",
    "mode":"light",
    "displayIcons": true,
    "background": "images/default/wallpaper-0.jpg",
    "playing": false,
    "actions":[
        {
            "info":"That's ok",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            "id":"message-2",
            "type":"notification",
            "segment":"text",
            "text":"Hello Daddy 🥰",
            "responseText": "please call me Dad.",
            "appType": "contact",
            "response": false,
            "opponent":"Fred",
            "interval": 2,
            "timeout": 0
        },

        {
            "id":"1",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            "opponent":"Father",
            "type":"call",
            "info":"From Father",
            "segment":"incoming", // ended, incoming, missed, ongoing, outgoing
            "timeout": 3,
            "ongoing": false,
            "sos": false,
            "interval": 0
        },

        {
            "clickable": true,
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            
            "firstname": "Jamie",
            "id":"contact-0",
            "name": "Laster",
            "nickname": "Jazz",
            "phone": "-",
            "type": "contact",
        },

        {
            "info":"That's ok",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            
            "id":"message-1",
            "type":"notification",
            "segment":"audio",
            "text":"🎤 Voice message",
            "appType": "messages",
            "response": true,
            "audioDuration": "3",
            "opponent":"Fredo",
            "interval": 0,
            "timeout": 0
        },
        

        /* Call */
        

        
        /* Special - Emergency 
        { 
            "animated": false,
            "type":"special",
            "segment":"emergency",
            "id":"X0",
            "info":"Emergency",
            "background": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fheadphonesjeff_awesome_graffiti_art_that_says_Drip_Drop_46404883-7c62-466d-96d6-89f48f1a95fa.png-1709999266950?alt=media&token=e87ef772-41eb-41af-93f8-319ee2f60c14"
        },*/
        /* Special - Alarm 
        {
            "interval":0,
            "type":"special",
            "segment":"alarm",
            "clock": "12:04",
            "id":"X0",
            "info":"Alarm Clock",
            "background": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fheadphonesjeff_awesome_graffiti_art_that_says_Drip_Drop_46404883-7c62-466d-96d6-89f48f1a95fa.png-1709999266950?alt=media&token=e87ef772-41eb-41af-93f8-319ee2f60c14"
        },*/
        /* Keypad 
        {
            "id":"keypad-0",
            "keypad": "0476858168",
            "type": "keypad",
        },*/
        /* Contact 
        {
            "clickable": true,
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            
            "firstname": "Jamie",
            "id":"contact-0",
            "name": "Laster",
            "nickname": "Jazz",
            "phone": "-",
            "type": "contact",
        },*/
    ]
};

/*
{
    "autoStart": true,
    "id": 1,
    "init":"lockscreen", 
    "opponent":"Unknown",
    "title":"Scene 1",
    "forceClick":false,
    "nickname":"D Jay",
    "i18n":"de",
    "mode":"light",
    "background": "images/default/wallpaper-0.jpg",
    "playing": false,
    "ping": {index: 0, playing: false},
    "actions":[
        {
            "interval":0,
            "type":"special",
            "segment":"alarm",
            "clock": "12:04",
            "id":"X0",
            "info":"Alarm Clock",
            "background": "https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fheadphonesjeff_awesome_graffiti_art_that_says_Drip_Drop_46404883-7c62-466d-96d6-89f48f1a95fa.png-1709999266950?alt=media&token=e87ef772-41eb-41af-93f8-319ee2f60c14"
        },
        {
            "info":"That's ok",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            
            "id":"message-2",
            "type":"notification",
            "segment":"phone",
            "text":"Missed call (10)",
            "opponent":"Fred",
            "interval":0,
            "timeout": 4
        },
        {
            "info":"I don't know what to say...",
            "id":"message-1",
            "type":"notification",
            "segment":"phone",
            "text":"Missed call (9)",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            "opponent":"Fred",
            "interval":0,
            "timeout": 4
        },
        {
            "info":"That's ok",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            
            "id":"message-2",
            "type":"notification",
            "segment":"phone",
            "text":"Missed call (10)",
            "opponent":"Fred",
            "interval":0,
            "timeout": 4
        },
        {
            "info":"That's ok",
            "id":"message-3",
            "type":"notification",
            "segment":"phone",
            "text":"Missed call (11)",
            "opponent":"Fred",
            "interval":0,
            "timeout": 4
        },
        {
            "info":"That's ok",
            "id":"message-4",
            "type":"notification",
            "segment":"email",
            "text":"That's ok.",
            "opponent":"Fred",
            "interval":1,
            "timeout": 4
        },
        {
            "id":"1",
            //"avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            "opponent":"Father",
            "type":"call",
            "info":"From Father",
            "segment":"incoming", // ended, incoming, missed, ongoing, outgoing
            "timeout": "40",
            "ongoing": false,
            "sos": false,
            "interval": 3
        },
        {
            "clickable": true,
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            
            "firstname": "Jamie",
            "id":"contact-0",
            "name": "Laster",
            "nickname": "Jazz",
            "phone": "-",
            "type": "contact",
           
        },
        
        
        
        {
            "id":"keypad-0",
            "keypad": "0476858168",
            "type": "keypad",
            "interval": 200
        },
        
        {
            "info":"U do not know me",
            "interval":1,
            "text":"U do not know me",
            "segment":"messages",
            "id":"YiK1d68BK8W6dSsAP8Pt",
            "type":"notification",
            "timeout":5
        },{
            "keypad":"911",
            "type":"keypad",
            "info":"Leading action",
            "id":"keypad-3",
            "clickable":true
        },{
            "timeout":10,
            "segment":"outgoing",
            "keypad":"911",
            "info":"To 911",
            "type":"call",
            "id":"c8d6NkvV2iS3CnI1KafL",
            "interval":0
        },{
            "interval":0,
            "type":"external",
            "segment":"figma",
            "id":"TLiTcGo2NNDvX5YOFlPS",
            "info":"Redirect"
        },{
            "type":"call",
            "interval":0,
            "id":"4SJiSR5aXCIVk5lemD0f",
            "info":"From Unknown",
            "segment":"incoming"
        }
    ]
};*/

/* External actions:
{
    "id": "pPvNOXjQ0MUG6DoIbjyD",
    "lockscreen": "images/default/wallpaper-5.jpg",
    "nickname": "Father",
    "lockscreenTime": false,
    "autoStart": true,
    "actions": [
        {
            "interval": 0,
            "id": "rLTbJMJyanOiFOD0hMtX",
            "info": "protopie",
            "animated": false,
            "segment": "prototype",
            "type": "external",
            "target": "protopie"
        },
        {
            "id": "GjSL3bHTD4diGleuwPFs",
            "type": "external",
            "animated": false,
            "target": "figma",
            "segment": "prototype",
            "interval": 0,
            "info": "figma"
        },
        
        {
            "info": "From Unknown",
            "interval": 0,
            "type": "call",
            "segment": "incoming",
            "id": "y98ViTW8b9BuF9NzkscZ"
        }
    ],
    "background": "images/default/wallpaper-0.jpg",
    "opponent": "Unknown",
    "title": "Actions for Work",
    "mode": "light",
    "init": "lockscreen",
    "displayIcons": true,
    "i18n": "pt",
    "forceClick": false,
    "playing": true
};
*/