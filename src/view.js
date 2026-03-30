/**
 * WordPress dependencies
 */
import { getContext, store } from "@wordpress/interactivity";

const { state } = store("interactiv-quiz", {
  state: {
    get themeText() {
      return state.isDark ? state.darkText : state.lightText;
    },
  },
  actions: {
    guessAttempt: (e) => {
      const context = getContext();
      //  console.log(context.main_context);
      if (!context.solved) {
        if (context.index === context.correctAnswer) {
          context.showCongrats = true;
          context.solved = true;
        } else {
          context.showSorry = true;
          setTimeout(() => {
            context.showSorry = false;
          }, 2600);
        }
      }

      //***************** */
    },
  },
  callbacks: {
    logIsOpen: () => {
      const { isOpen } = getContext();
      // Log the value of `isOpen` each time it changes.
      console.log(`Is open: ${isOpen}`);
    },
  },
});
