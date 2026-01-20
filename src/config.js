// ============================================================
// APP CONFIGURATION
// Voice Performance Trainer - Engaging storytelling for reading to kids
// ============================================================

export const config = {
  // App identity
  title: 'Voice Performance Trainer',
  subtitle: 'Engaging storytelling for reading to kids',

  // localStorage key - use unique name per project to avoid conflicts
  storageKey: 'voice-trainer-progress',

  // Theme colors (Tailwind classes)
  theme: {
    // Main accent color for headers, buttons
    primary: 'purple',        // purple for expressive/creative theme
    // Background
    bgDark: 'slate-900',
    bgMedium: 'slate-800',
    bgLight: 'slate-700',
    // Module type colors (used in dashboard chips and visualizations)
    dataflow: '#8b5cf6',    // purple - for processes
    conceptmap: '#22c55e',  // green - for techniques/categories
    faulttree: '#f59e0b',   // amber - for troubleshooting
  },

  // Keyboard shortcuts (customize if needed)
  shortcuts: {
    quickReview: 'q',
    reference: 'r',
    export: 'e',           // requires ctrl
    print: 'p',            // requires ctrl
    help: '?',
    back: 'Escape',
    next: 'j',
    prev: 'k',
    select: 'Enter',
  },

  // Feature flags - turn off features you don't need
  features: {
    reference: true,        // Reference panel (R key)
    quickReview: true,      // Quick review modal (Q key)
    notes: true,            // Per-module notes
    bookmarks: true,        // Bookmark reveals
    export: true,           // Markdown export
    print: true,            // Print styles
  },
};

// ============================================================
// REFERENCE DATA
// Character voice recipes and quick reference guides
// ============================================================

export const referenceData = {
  sections: [
    // --------------------------------------------------------
    // SECTION 1: Age-Based Character Voices
    // --------------------------------------------------------
    {
      id: 'age-based',
      title: 'Age-Based Character Voices',
      content: [
        {
          term: 'Baby/Toddler',
          definition: 'Pitch: High | Pace: Simple, slower | Energy: Soft to moderate | Quality: Breathy, gentle | Physical: Relaxed, small movements | Example: "Mama? Up!" with rising pitch and wonder'
        },
        {
          term: 'Young Child (4-8)',
          definition: 'Pitch: Bright, higher | Pace: Quick, eager | Energy: High, bouncy | Quality: Clear, enthusiastic | Physical: Animated, open | Example: "Can we go to the park? Please please please!" with excitement building'
        },
        {
          term: 'Pre-teen/Teen',
          definition: 'Pitch: Variable (cracking, dramatic) | Pace: Sometimes rushed, sometimes dragging | Energy: Intense or low | Quality: Can be dramatic or flat | Physical: Expressive or withdrawn | Example: "Whatever..." with eye roll energy, or "This is SO cool!" with genuine excitement'
        },
        {
          term: 'Adult',
          definition: 'Pitch: Middle range (your natural range) | Pace: Steady, measured | Energy: Moderate, controlled | Quality: Clear, authoritative or warm | Physical: Grounded, stable | Example: "Let me explain..." with calm confidence'
        },
        {
          term: 'Elderly',
          definition: 'Pitch: Lower, warmer OR higher/thinner | Pace: Slower, deliberate | Energy: Gentle, steady | Quality: Warm, textured | Physical: Settled, economical movements | Example: "In my day..." with nostalgic warmth, or "Listen carefully, dear..." with gentle wisdom'
        },
      ]
    },

    // --------------------------------------------------------
    // SECTION 2: Animal Voices
    // --------------------------------------------------------
    {
      id: 'animals',
      title: 'Animal Voice Recipes',
      content: [
        {
          term: 'Small Creatures (Mouse, Bird, Squirrel)',
          definition: 'Pitch: High, bright | Pace: Quick, fluttery | Energy: High, nervous or excited | Quality: Light, crisp | Physical: Small, quick gestures | Example: "Oh dear oh dear!" with rapid, light quality'
        },
        {
          term: 'Medium Animals (Cat, Dog, Fox)',
          definition: 'Pitch: Mid-range | Pace: Variable | Energy: Alert, expressive | Quality: Can be smooth (cat) or rough (dog) | Physical: Graceful or playful | Example: Cat - "Perhaps..." (smooth, measured), Dog - "Let\'s go!" (enthusiastic, panting quality)'
        },
        {
          term: 'Large Animals (Bear, Elephant, Lion)',
          definition: 'Pitch: Low, deep | Pace: Slow, deliberate | Energy: Powerful but controlled | Quality: Resonant, rumbling | Physical: Strong, grounded | Example: "Who dares enter my forest?" with deep chest resonance'
        },
        {
          term: 'Fantastical Creatures (Dragon, Unicorn, Phoenix)',
          definition: 'Pitch: Variable based on character | Pace: Match the creature\'s nature | Energy: Magical quality | Quality: Add special qualities - Dragons (smoky, rumbling), Unicorns (ethereal, gentle), Phoenix (bright, soaring) | Physical: Majestic, otherworldly | Example: Dragon - "I am ancient..." (deep, echoing), Unicorn - "Follow the light..." (gentle, shimmering)'
        },
      ]
    },

    // --------------------------------------------------------
    // SECTION 3: Supporting Archetypes
    // --------------------------------------------------------
    {
      id: 'archetypes',
      title: 'Supporting Character Archetypes',
      content: [
        {
          term: 'Brave Hero',
          definition: 'Pitch: Confident, steady | Pace: Determined | Energy: Strong, focused | Quality: Clear, ringing | Physical: Tall, open chest | Combines with age: Brave child (higher, eager), Brave adult (grounded, powerful)'
        },
        {
          term: 'Wise Elder',
          definition: 'Pitch: Lower, warm | Pace: Measured, patient | Energy: Calm, knowing | Quality: Rich, thoughtful | Physical: Settled, gentle gestures | Example: "The answer lies within..." with patient warmth'
        },
        {
          term: 'Nervous Worrier',
          definition: 'Pitch: Tends higher when anxious | Pace: Quick, stuttering OR slow, hesitant | Energy: Tense, scattered | Quality: Breathy, trembling | Physical: Tight, fidgety | Example: "But what if... oh no... what if..." with building anxiety'
        },
        {
          term: 'Excitable Friend',
          definition: 'Pitch: Bright, rising | Pace: Fast, tumbling | Energy: Bouncy, infectious | Quality: Warm, open | Physical: Animated, reaching out | Example: "Guess what! You won\'t believe this!" with building excitement'
        },
        {
          term: 'Mischievous Trickster',
          definition: 'Pitch: Variable, playful | Pace: Quick wit, playful pauses | Energy: Sparkling, knowing | Quality: Sly, conspiratorial | Physical: Quirky gestures, winks | Example: "I have an idea..." with conspiratorial grin energy'
        },
      ]
    },

    // --------------------------------------------------------
    // SECTION 4: Quick Reference Guides
    // --------------------------------------------------------
    {
      id: 'quick-ref',
      title: 'Quick Reference',
      content: [
        {
          term: 'Story Pacing Cheat Sheet',
          definition: 'Setup: Moderate pace, clear | Rising Action: Gradually increase pace and energy | Climax: Vary dramatically - can slow down for tension or speed up for action | Resolution: Slow down, settle, warm | Ending: Gentle, conclusive'
        },
        {
          term: 'Tension Building',
          definition: 'Lower volume (they lean in) | Slow down pace | Increase pauses | Drop pitch slightly | Physical stillness | Example: "And then... she heard... a sound..." with deliberate, spaced words'
        },
        {
          term: 'Tension Release',
          definition: 'Return to normal volume | Speed up slightly | Warmer tone | Relax physically | Smile | Example: "It was just the cat!" with relieved, bright energy'
        },
        {
          term: 'Character Voice Quick-Switch',
          definition: 'Use physical shift: Turn head/body slightly for each character | Change posture (tall vs small) | Lead with the key differentiator: pitch OR pace OR quality (don\'t change everything) | Keep one anchor (your gesture, your posture) | Practice transitions: "he said" → shift → "she said" → shift back'
        },
        {
          term: 'Gesture Vocabulary',
          definition: 'Even seated you can: Use hand gestures (up=excitement, out=offering, in=gathering) | Lean forward (engagement) or back (thinking/observing) | Change facial expression (eyes, eyebrows, mouth) | Shift shoulders (shrug, square, slump) | Turn head/gaze (looking at "different characters")'
        },
        {
          term: 'Reading the Room Signals',
          definition: 'Engaged: Leaning forward, eyes on you, smiling, responding | Confused: Furrowed brows, looking away, fidgeting | Restless: Moving around, looking elsewhere, talking | Scared: Tense, hiding, hands over ears → adjust intensity | Fascinated: Completely still, mouth open, eyes wide → lean into it'
        },
      ]
    },
  ],
};
