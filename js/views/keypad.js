class Keypad {

    typedKeypad = "";
    nextIndex = 0;
    fontSize = 64;

     constructor(action, i18n) { 
         this.action = action;
     }

     appendNextCharacter() {
        
        if (this.nextIndex < this.action.keypad.length) {

            //patchBack({key:'typedKeypad', value: this.typedKeypad + this.action.keypad[this.nextIndex]});
            
            this.typedKeypad = this.typedKeypad + this.action.keypad[this.nextIndex];
            this.nextIndex++

            this.fontSize = this.typedKeypad && this.typedKeypad.length > 8? Math.round( 64 *(8/this.typedKeypad.length)) : 64;
        }
    }
 }