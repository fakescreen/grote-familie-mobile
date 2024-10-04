// Example data
const mock = {
    "autoStart": true,
    "id": 1,
    "init":"lockscreen",
    "opponent":"Unknown",
    "title":"Scene 1",
    "nickname":"D Jay",
    "i18n":"pt",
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
            "segment":"phone",
            "text":"Missed call (10)",
            "opponent":"Fred",
            "interval": 0,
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
            "interval": 1,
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
            "interval": 1,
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
            "interval": 1,
            "timeout": 4
        },

        /* Call */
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