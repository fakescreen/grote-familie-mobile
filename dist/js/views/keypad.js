class Keypad {

    typedKeypad = "";
    nextIndex = 0;
    fontSize = 64;

     constructor(action, i18n) { 
         this.action = action;
     }

     call() {
        
        const patch = (!this.action.keypad && this.typedKeypad)? {keypad: this.typedKeypad}: null;
        
        evaluateNextAction(this.action.id, ['call'], patch);
     }

     appendNextCharacter(char) {

        if (this.action.keypad && this.nextIndex < this.action.keypad.length) {

            this.typedKeypad = this.typedKeypad + this.action.keypad[this.nextIndex];
            this.nextIndex++
        } 
        else if(!this.action.keypad) {
            this.typedKeypad += char;
        }

        this.fontSize = this.typedKeypad && this.typedKeypad.length > 8? Math.round( 64 *(8/this.typedKeypad.length)) : 64;
        
    }
 }