export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
}

export interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  equipment: string;
  days: WorkoutDay[];
}

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'abs-core',
    title: 'Abs & Core Strength',
    description: 'Build a strong, functional core with targeted exercises that improve posture, stability, and overall strength.',
    difficulty: 'Beginner',
    duration: '7 days',
    equipment: 'Bodyweight, Optional: Resistance band',
    days: [
      {
        day: 'Day 1: Foundation Building',
        exercises: [
          { name: 'Plank Hold', sets: '3', reps: '20-30 seconds', notes: 'Keep body straight, engage core' },
          { name: 'Dead Bug', sets: '3', reps: '10 each side', notes: 'Slow, controlled movement' },
          { name: 'Glute Bridge', sets: '3', reps: '15', notes: 'Squeeze glutes at top' },
          { name: 'Modified Bicycle Crunches', sets: '3', reps: '10 each side', notes: 'Focus on form over speed' },
          { name: 'Wall Sit', sets: '2', reps: '20-30 seconds', notes: 'Back against wall, thighs parallel to floor' }
        ]
      },
      {
        day: 'Day 2: Active Recovery',
        exercises: [
          { name: 'Cat-Cow Stretches', sets: '2', reps: '10', notes: 'Gentle spinal mobility' },
          { name: 'Bird Dog', sets: '2', reps: '8 each side', notes: 'Hold for 3 seconds each rep' },
          { name: 'Standing Core Marches', sets: '2', reps: '10 each leg', notes: 'Maintain upright posture' },
          { name: 'Gentle Twists', sets: '2', reps: '10 each side', notes: 'Seated or standing' },
          { name: 'Deep Breathing', sets: '1', reps: '5 deep breaths', notes: 'Focus on diaphragm expansion' }
        ]
      },
      {
        day: 'Day 3: Strength Building',
        exercises: [
          { name: 'Plank Hold', sets: '3', reps: '25-35 seconds', notes: 'Progress from Day 1' },
          { name: 'Russian Twists (Beginner)', sets: '3', reps: '15 each side', notes: 'Feet on ground, lean back slightly' },
          { name: 'Single-Leg Glute Bridge', sets: '3', reps: '8 each leg', notes: 'Challenge balance and stability' },
          { name: 'Mountain Climbers (Slow)', sets: '3', reps: '10 each leg', notes: 'Focus on form, not speed' },
          { name: 'Side Plank (Knees Down)', sets: '2', reps: '15-20 seconds each side', notes: 'Build up gradually' }
        ]
      },
      {
        day: 'Day 4: Cardio Core',
        exercises: [
          { name: 'Marching in Place', sets: '3', reps: '30 seconds', notes: 'Engage core while marching' },
          { name: 'Standing Crunches', sets: '3', reps: '15', notes: 'Bring knee to elbow' },
          { name: 'Alternating Heel Touches', sets: '3', reps: '20 total', notes: 'Lying on back, reach for heels' },
          { name: 'Modified Jumping Jacks', sets: '3', reps: '15', notes: 'Step out instead of jumping if needed' },
          { name: 'Standing Hip Circles', sets: '2', reps: '10 each direction', notes: 'Hands on hips, engage core' }
        ]
      },
      {
        day: 'Day 5: Power & Stability',
        exercises: [
          { name: 'Plank Hold', sets: '3', reps: '30-40 seconds', notes: 'Longest hold yet!' },
          { name: 'Reverse Crunches', sets: '3', reps: '12', notes: 'Bring knees to chest, lower slowly' },
          { name: 'Plank Shoulder Taps', sets: '3', reps: '10 each arm', notes: 'Minimize hip movement' },
          { name: 'Superman Hold', sets: '3', reps: '15 seconds', notes: 'Lift chest and legs off ground' },
          { name: 'Standing Core Twist with Arms', sets: '3', reps: '15 each side', notes: 'Engage obliques' }
        ]
      },
      {
        day: 'Day 6: Challenge Day',
        exercises: [
          { name: 'Plank to Downward Dog', sets: '3', reps: '10', notes: 'Flow between positions' },
          { name: 'Bicycle Crunches', sets: '3', reps: '15 each side', notes: 'Full range of motion' },
          { name: 'Single-Leg Deadlift (Bodyweight)', sets: '3', reps: '8 each leg', notes: 'Balance challenge' },
          { name: 'Bear Crawl Hold', sets: '3', reps: '15 seconds', notes: 'Hover knees 2 inches off ground' },
          { name: 'Plank Jacks (Modified)', sets: '3', reps: '10', notes: 'Step feet out and in during plank' }
        ]
      },
      {
        day: 'Day 7: Recovery & Assessment',
        exercises: [
          { name: 'Gentle Yoga Flow', sets: '1', reps: '5 minutes', notes: 'Focus on breathing and stretching' },
          { name: 'Plank Hold Test', sets: '1', reps: 'Max time', notes: 'See your progress from Day 1!' },
          { name: 'Core Breathing', sets: '3', reps: '10 breaths', notes: 'Hand on chest, one on belly' },
          { name: 'Gentle Spinal Twists', sets: '2', reps: '5 each side', notes: 'Seated or lying down' },
          { name: 'Gratitude Moment', sets: '1', reps: '2 minutes', notes: 'Reflect on your week of progress' }
        ]
      }
    ]
  },
  {
    id: 'chest-arms',
    title: 'Chest & Arms Power',
    description: 'Develop upper body strength and definition with exercises targeting chest, shoulders, and arms.',
    difficulty: 'Intermediate',
    duration: '7 days',
    equipment: 'Dumbbells (5-15 lbs), Resistance band',
    days: [
      {
        day: 'Day 1: Foundation Push',
        exercises: [
          { name: 'Wall Push-ups', sets: '3', reps: '12-15', notes: 'Start here if new to push-ups' },
          { name: 'Dumbbell Chest Press', sets: '3', reps: '10-12', notes: 'Lying on back or bench' },
          { name: 'Arm Circles', sets: '2', reps: '15 each direction', notes: 'Forward and backward' },
          { name: 'Dumbbell Rows', sets: '3', reps: '10-12', notes: 'Bent over or supported' },
          { name: 'Tricep Dips (Chair)', sets: '3', reps: '8-10', notes: 'Use sturdy chair or couch' }
        ]
      },
      {
        day: 'Day 2: Active Recovery',
        exercises: [
          { name: 'Arm Swings', sets: '2', reps: '15 each direction', notes: 'Gentle dynamic stretching' },
          { name: 'Shoulder Blade Squeezes', sets: '3', reps: '15', notes: 'Improve posture' },
          { name: 'Chest Stretches', sets: '2', reps: '30 seconds', notes: 'Doorway or corner stretch' },
          { name: 'Gentle Neck Rolls', sets: '2', reps: '5 each direction', notes: 'Slow and controlled' },
          { name: 'Deep Breathing', sets: '1', reps: '5 minutes', notes: 'Hands on chest, feel expansion' }
        ]
      },
      {
        day: 'Day 3: Strength Building',
        exercises: [
          { name: 'Incline Push-ups', sets: '3', reps: '10-12', notes: 'Hands on chair or couch' },
          { name: 'Dumbbell Flyes', sets: '3', reps: '10-12', notes: 'Control the movement' },
          { name: 'Overhead Press', sets: '3', reps: '10-12', notes: 'Standing or seated' },
          { name: 'Bicep Curls', sets: '3', reps: '12-15', notes: 'Slow on the way down' },
          { name: 'Tricep Extensions', sets: '3', reps: '10-12', notes: 'One or two dumbbells overhead' }
        ]
      },
      {
        day: 'Day 4: Cardio Arms',
        exercises: [
          { name: 'Boxing Punches', sets: '4', reps: '30 seconds', notes: 'Light weights or no weights' },
          { name: 'Arm Pulses Up', sets: '3', reps: '15', notes: 'Arms straight out to sides' },
          { name: 'Push-up to T-Reach', sets: '3', reps: '6-8', notes: 'Add rotation after push-up' },
          { name: 'High Knees with Arms', sets: '3', reps: '30 seconds', notes: 'Pump arms while marching' },
          { name: 'Resistance Band Pulls', sets: '3', reps: '15', notes: 'Various angles and directions' }
        ]
      },
      {
        day: 'Day 5: Power & Definition',
        exercises: [
          { name: 'Standard Push-ups', sets: '3', reps: '8-12', notes: 'Progress to full push-ups' },
          { name: 'Dumbbell Pullovers', sets: '3', reps: '10-12', notes: 'Great for chest expansion' },
          { name: 'Lateral Raises', sets: '3', reps: '12-15', notes: 'Light weights, control the movement' },
          { name: 'Hammer Curls', sets: '3', reps: '10-12', notes: 'Palms facing each other' },
          { name: 'Diamond Push-ups (Modified)', sets: '2', reps: '5-8', notes: 'Hands in diamond shape' }
        ]
      },
      {
        day: 'Day 6: Challenge Day',
        exercises: [
          { name: 'Push-up Variations', sets: '3', reps: '8 total', notes: 'Mix wide, normal, and narrow' },
          { name: 'Arnold Press', sets: '3', reps: '10', notes: 'Rotating dumbbell press' },
          { name: 'Chest Squeeze Press', sets: '3', reps: '12', notes: 'Hold dumbbells together while pressing' },
          { name: '21s Bicep Curls', sets: '1', reps: '21 total', notes: '7 bottom half, 7 top half, 7 full' },
          { name: 'Tricep Push-ups', sets: '2', reps: '6-10', notes: 'Elbows close to body' }
        ]
      },
      {
        day: 'Day 7: Recovery & Test',
        exercises: [
          { name: 'Gentle Arm Stretches', sets: '1', reps: '3 minutes', notes: 'Hold each stretch 30 seconds' },
          { name: 'Push-up Test', sets: '1', reps: 'Max reps', notes: 'See your improvement!' },
          { name: 'Light Resistance Band Work', sets: '2', reps: '15', notes: 'Easy pulls and stretches' },
          { name: 'Shoulder Mobility', sets: '2', reps: '10', notes: 'Gentle circles and stretches' },
          { name: 'Progress Photos', sets: '1', reps: 'Optional', notes: 'Document your journey!' }
        ]
      }
    ]
  },
  {
    id: 'back-shoulders',
    title: 'Back & Shoulder Strength',
    description: 'Improve posture and build a strong, defined back and shoulders with targeted exercises.',
    difficulty: 'Intermediate',
    duration: '7 days',
    equipment: 'Dumbbells, Resistance band, Pull-up bar (optional)',
    days: [
      {
        day: 'Day 1: Foundation',
        exercises: [
          { name: 'Band Pull-Aparts', sets: '3', reps: '15', notes: 'Focus on squeezing shoulder blades' },
          { name: 'Bent-Over Dumbbell Rows', sets: '3', reps: '10-12', notes: 'Hinge at hips, keep back straight' },
          { name: 'Wall Angels', sets: '3', reps: '15', notes: 'Back against wall, move arms up and down' },
          { name: 'Reverse Flyes', sets: '3', reps: '12', notes: 'Light weights, squeeze shoulder blades' },
          { name: 'Prone Y-Raises', sets: '2', reps: '10', notes: 'Lying face down, lift arms in Y shape' }
        ]
      },
      {
        day: 'Day 2: Mobility & Recovery',
        exercises: [
          { name: 'Shoulder Rolls', sets: '2', reps: '15 each direction', notes: 'Slow and controlled' },
          { name: 'Cat-Cow Stretches', sets: '2', reps: '10', notes: 'Focus on upper back movement' },
          { name: 'Doorway Chest Stretch', sets: '2', reps: '30 seconds', notes: 'Open tight chest muscles' },
          { name: 'Neck Side Stretches', sets: '2', reps: '20 seconds each side', notes: 'Gentle ear to shoulder' },
          { name: 'Upper Trap Stretch', sets: '2', reps: '20 seconds each side', notes: 'Hand behind back, tilt head' }
        ]
      },
      {
        day: 'Day 3: Strength Building',
        exercises: [
          { name: 'Single-Arm Rows', sets: '3', reps: '10 each arm', notes: 'Support yourself with one hand' },
          { name: 'Upright Rows', sets: '3', reps: '10-12', notes: 'Pull elbows high and wide' },
          { name: 'Rear Delt Flyes', sets: '3', reps: '12-15', notes: 'Bent over, light weights' },
          { name: 'Face Pulls (Band)', sets: '3', reps: '15', notes: 'Pull to face level, elbows high' },
          { name: 'Superman Lifts', sets: '3', reps: '12', notes: 'Lift chest and arms off ground' }
        ]
      },
      {
        day: 'Day 4: Functional Movement',
        exercises: [
          { name: 'Bear Crawls', sets: '3', reps: '10 steps forward/back', notes: 'Keep core engaged' },
          { name: 'Band High Pulls', sets: '3', reps: '12', notes: 'Pull band from low to high' },
          { name: 'Scapular Wall Slides', sets: '3', reps: '12', notes: 'Back against wall, slide arms up/down' },
          { name: 'Plank to Downward Dog', sets: '3', reps: '8', notes: 'Flow between positions' },
          { name: 'Bird Dog', sets: '3', reps: '8 each side', notes: 'Opposite arm and leg' }
        ]
      },
      {
        day: 'Day 5: Power & Definition',
        exercises: [
          { name: 'Wide-Grip Rows', sets: '3', reps: '10-12', notes: 'Wider grip targets different muscles' },
          { name: 'Lateral Raises', sets: '3', reps: '12-15', notes: 'Light weights, controlled movement' },
          { name: 'Shrugs', sets: '3', reps: '15', notes: 'Lift shoulders toward ears' },
          { name: 'Prone T-Raises', sets: '3', reps: '10', notes: 'Arms out to sides in T shape' },
          { name: 'Assisted Pull-ups', sets: '2', reps: '5-8', notes: 'Use band or partner assistance' }
        ]
      },
      {
        day: 'Day 6: Advanced Challenge',
        exercises: [
          { name: 'Renegade Rows', sets: '3', reps: '6 each arm', notes: 'Plank position, row one arm at a time' },
          { name: 'Pike Push-ups', sets: '3', reps: '8-10', notes: 'Downward dog position, press up' },
          { name: 'Band-Resisted Rows', sets: '3', reps: '12', notes: 'Add band resistance to rows' },
          { name: 'Handstand Prep', sets: '2', reps: '15 seconds', notes: 'Feet up on wall' },
          { name: 'Archer Rows', sets: '2', reps: '6 each side', notes: 'Row to one side, then the other' }
        ]
      },
      {
        day: 'Day 7: Recovery & Assessment',
        exercises: [
          { name: 'Full Back Stretch Routine', sets: '1', reps: '5 minutes', notes: 'Hold each stretch 30 seconds' },
          { name: 'Posture Check', sets: '1', reps: '2 minutes', notes: 'Practice perfect posture' },
          { name: 'Light Band Work', sets: '2', reps: '15', notes: 'Easy pulls and stretches' },
          { name: 'Shoulder Blade Mobility', sets: '2', reps: '10', notes: 'Circles and squeezes' },
          { name: 'Progress Reflection', sets: '1', reps: '5 minutes', notes: 'How does your back feel?' }
        ]
      }
    ]
  },
  {
    id: 'legs-glutes',
    title: 'Legs & Glutes Power',
    description: 'Build strong, shapely legs and glutes with exercises that improve functional strength and power.',
    difficulty: 'Intermediate',
    duration: '7 days',
    equipment: 'Dumbbells, Resistance band, Bodyweight',
    days: [
      {
        day: 'Day 1: Foundation Building',
        exercises: [
          { name: 'Bodyweight Squats', sets: '3', reps: '15', notes: 'Focus on form, sit back into heels' },
          { name: 'Glute Bridges', sets: '3', reps: '15', notes: 'Squeeze glutes at the top' },
          { name: 'Walking Lunges', sets: '3', reps: '10 each leg', notes: 'Step forward, 90-degree angles' },
          { name: 'Calf Raises', sets: '3', reps: '20', notes: 'Rise up on toes, slow descent' },
          { name: 'Wall Sit', sets: '2', reps: '30 seconds', notes: 'Back against wall, thighs parallel' }
        ]
      },
      {
        day: 'Day 2: Active Recovery',
        exercises: [
          { name: 'Leg Swings', sets: '2', reps: '15 each direction', notes: 'Front/back and side to side' },
          { name: 'Hip Circles', sets: '2', reps: '10 each direction', notes: 'Hands on hips, make circles' },
          { name: 'Gentle Stretching', sets: '1', reps: '5 minutes', notes: 'Focus on hamstrings and quads' },
          { name: 'Foam Rolling', sets: '1', reps: '5 minutes', notes: 'Or use tennis ball for tight spots' },
          { name: 'Walking', sets: '1', reps: '10 minutes', notes: 'Light walk or marching in place' }
        ]
      },
      {
        day: 'Day 3: Strength & Power',
        exercises: [
          { name: 'Goblet Squats', sets: '3', reps: '12', notes: 'Hold dumbbell at chest level' },
          { name: 'Single-Leg Glute Bridges', sets: '3', reps: '10 each leg', notes: 'More challenging than regular bridges' },
          { name: 'Reverse Lunges', sets: '3', reps: '10 each leg', notes: 'Step back, easier on knees' },
          { name: 'Sumo Squats', sets: '3', reps: '12', notes: 'Wide stance, toes pointed out' },
          { name: 'Standing Hip Abductions', sets: '3', reps: '15 each leg', notes: 'Lift leg to side' }
        ]
      },
      {
        day: 'Day 4: Cardio Legs',
        exercises: [
          { name: 'Jump Squats (Modified)', sets: '3', reps: '10', notes: 'Small jump or just rise on toes' },
          { name: 'High Knees', sets: '3', reps: '30 seconds', notes: 'Marching or running in place' },
          { name: 'Butt Kickers', sets: '3', reps: '30 seconds', notes: 'Heel to glute kicks' },
          { name: 'Lateral Steps', sets: '3', reps: '15 each direction', notes: 'Step side to side' },
          { name: 'Squat Pulses', sets: '3', reps: '15', notes: 'Small pulses at bottom of squat' }
        ]
      },
      {
        day: 'Day 5: Glute Focus',
        exercises: [
          { name: 'Hip Thrusts', sets: '3', reps: '15', notes: 'Back on couch/chair, thrust hips up' },
          { name: 'Clamshells', sets: '3', reps: '15 each side', notes: 'Side-lying, open and close leg' },
          { name: 'Fire Hydrants', sets: '3', reps: '12 each leg', notes: 'On hands and knees, lift leg to side' },
          { name: 'Glute Kickbacks', sets: '3', reps: '12 each leg', notes: 'On hands and knees, kick heel up' },
          { name: 'Band Walks', sets: '3', reps: '15 steps each direction', notes: 'Band around ankles or knees' }
        ]
      },
      {
        day: 'Day 6: Challenge Day',
        exercises: [
          { name: 'Bulgarian Split Squats', sets: '3', reps: '8 each leg', notes: 'Back foot elevated on chair' },
          { name: 'Single-Leg Deadlifts', sets: '3', reps: '8 each leg', notes: 'Balance challenge, hinge at hip' },
          { name: 'Jump Lunges', sets: '3', reps: '6 each leg', notes: 'Switch legs in air or step switch' },
          { name: 'Curtsy Lunges', sets: '3', reps: '10 each leg', notes: 'Step back and across' },
          { name: 'Squat Jumps', sets: '3', reps: '8', notes: 'Full jump or rise on toes' }
        ]
      },
      {
        day: 'Day 7: Recovery & Test',
        exercises: [
          { name: 'Deep Stretching', sets: '1', reps: '10 minutes', notes: 'Focus on all leg muscles' },
          { name: 'Squat Test', sets: '1', reps: 'Max reps', notes: 'See your improvement!' },
          { name: 'Gentle Yoga Flow', sets: '1', reps: '5 minutes', notes: 'Warrior poses and stretches' },
          { name: 'Foam Rolling', sets: '1', reps: '5 minutes', notes: 'Release tight muscles' },
          { name: 'Goal Setting', sets: '1', reps: '5 minutes', notes: 'Plan your next week!' }
        ]
      }
    ]
  },
  {
    id: 'calisthenics',
    title: 'Calisthenics Mastery',
    description: 'Master bodyweight movements for functional strength, flexibility, and body control.',
    difficulty: 'Advanced',
    duration: '7 days',
    equipment: 'Bodyweight only, Pull-up bar (optional)',
    days: [
      {
        day: 'Day 1: Movement Foundation',
        exercises: [
          { name: 'Hollow Body Hold', sets: '3', reps: '20-30 seconds', notes: 'Press lower back to floor' },
          { name: 'Pike Push-ups', sets: '3', reps: '8-10', notes: 'Downward dog position' },
          { name: 'Deep Squat Hold', sets: '3', reps: '30 seconds', notes: 'Heels down, open hips' },
          { name: 'Scapular Pull-ups', sets: '3', reps: '10', notes: 'Hang and shrug shoulders' },
          { name: 'Bear Crawl', sets: '3', reps: '10 steps each direction', notes: 'Knees hover 2 inches' }
        ]
      },
      {
        day: 'Day 2: Flow & Mobility',
        exercises: [
          { name: 'Sun Salutation Flow', sets: '3', reps: '1 complete flow', notes: 'Yoga-style movement sequence' },
          { name: 'Hip Flow Sequence', sets: '2', reps: '1 minute', notes: 'Hip circles and stretches' },
          { name: 'Shoulder Mobility', sets: '2', reps: '15 each direction', notes: 'Arm circles and stretches' },
          { name: 'Spinal Wave', sets: '2', reps: '8', notes: 'Roll up and down through spine' },
          { name: 'Dynamic Stretching', sets: '1', reps: '5 minutes', notes: 'Full body movement prep' }
        ]
      },
      {
        day: 'Day 3: Strength Skills',
        exercises: [
          { name: 'Archer Push-ups', sets: '3', reps: '5 each side', notes: 'Shift weight side to side' },
          { name: 'Pistol Squat Progression', sets: '3', reps: '5 each leg', notes: 'Use assistance as needed' },
          { name: 'L-Sit Progression', sets: '3', reps: '10-15 seconds', notes: 'On parallel bars or floor' },
          { name: 'Handstand Progression', sets: '3', reps: '15 seconds', notes: 'Against wall for support' },
          { name: 'Human Flag Progression', sets: '2', reps: '10 seconds', notes: 'Side plank on pole/door' }
        ]
      },
      {
        day: 'Day 4: Power & Plyometrics',
        exercises: [
          { name: 'Clapping Push-ups', sets: '3', reps: '5-8', notes: 'Explosive push, clap hands' },
          { name: 'Jump Squats', sets: '4', reps: '10', notes: 'Maximum height jumps' },
          { name: 'Burpees', sets: '3', reps: '8', notes: 'Full body explosive movement' },
          { name: 'Plyo Lunges', sets: '3', reps: '6 each leg', notes: 'Jump and switch legs' },
          { name: 'Mountain Climber Sprints', sets: '3', reps: '20 seconds', notes: 'Fast as possible' }
        ]
      },
      {
        day: 'Day 5: Core Integration',
        exercises: [
          { name: 'Dragon Flag Progression', sets: '3', reps: '5', notes: 'Lower body slowly with control' },
          { name: 'Planche Progression', sets: '3', reps: '10 seconds', notes: 'Lean forward in push-up position' },
          { name: 'Front Lever Progression', sets: '3', reps: '10 seconds', notes: 'Hang and lift legs parallel' },
          { name: 'Human Flag Holds', sets: '2', reps: '8 seconds', notes: 'Side body parallel to ground' },
          { name: 'Muscle-up Progression', sets: '3', reps: '3-5', notes: 'Transition from pull-up to dip' }
        ]
      },
      {
        day: 'Day 6: Skill Integration',
        exercises: [
          { name: 'Flow Sequence 1', sets: '3', reps: '1 complete flow', notes: 'Burpee to handstand flow' },
          { name: 'Flow Sequence 2', sets: '3', reps: '1 complete flow', notes: 'Squat to pistol flow' },
          { name: 'Balance Challenges', sets: '3', reps: '30 seconds each', notes: 'Single leg stands, eyes closed' },
          { name: 'Coordination Drills', sets: '3', reps: '10 each', notes: 'Complex movement patterns' },
          { name: 'Freestyle Practice', sets: '1', reps: '5 minutes', notes: 'Create your own movements' }
        ]
      },
      {
        day: 'Day 7: Mastery Test',
        exercises: [
          { name: 'Skill Assessment', sets: '1', reps: 'Test each skill', notes: 'Record your best attempts' },
          { name: 'Max Hold Challenge', sets: '1', reps: 'Max time', notes: 'Handstand, plank, L-sit' },
          { name: 'Flow Performance', sets: '1', reps: '3 minutes', notes: 'Combine all skills smoothly' },
          { name: 'Gentle Recovery', sets: '1', reps: '10 minutes', notes: 'Stretching and breathing' },
          { name: 'Goal Planning', sets: '1', reps: '10 minutes', notes: 'Set next challenges' }
        ]
      }
    ]
  }
];