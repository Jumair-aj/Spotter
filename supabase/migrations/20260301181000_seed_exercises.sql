-- Seed: comprehensive exercise library
-- Difficulty tiers:
--   Beginner    = easy, foundational movements
--   Intermediate = standard gym staples everyone should know
--   Advanced     = harder variations, needs good form
--   Legend        = rare / unique exercises most people never do

INSERT INTO public.exercises (name, muscle_group, equipment, difficulty) VALUES

-- ═══════════════════════════════════════
-- CHEST
-- ═══════════════════════════════════════
-- Beginner
('Push-Up',                      'Chest', 'Bodyweight', 'Beginner'),
('Dumbbell Bench Press',         'Chest', 'Dumbbell',   'Beginner'),
('Machine Chest Press',          'Chest', 'Machine',    'Beginner'),
('Incline Dumbbell Press',       'Chest', 'Dumbbell',   'Beginner'),
('Knee Push-Up',                 'Chest', 'Bodyweight', 'Beginner'),
-- Intermediate
('Barbell Bench Press',          'Chest', 'Barbell',    'Intermediate'),
('Incline Barbell Bench Press',  'Chest', 'Barbell',    'Intermediate'),
('Cable Fly',                    'Chest', 'Cable',      'Intermediate'),
('Dumbbell Fly',                 'Chest', 'Dumbbell',   'Intermediate'),
('Decline Barbell Bench Press',  'Chest', 'Barbell',    'Intermediate'),
('Chest Dips',                   'Chest', 'Bodyweight', 'Intermediate'),
('Pec Deck Machine',             'Chest', 'Machine',    'Intermediate'),
-- Advanced
('Weighted Chest Dips',          'Chest', 'Bodyweight', 'Advanced'),
('Landmine Press',               'Chest', 'Barbell',    'Advanced'),
('Decline Dumbbell Fly',         'Chest', 'Dumbbell',   'Advanced'),
('Close-Grip Dumbbell Press',    'Chest', 'Dumbbell',   'Advanced'),
-- Legend
('Svend Press',                  'Chest', 'Dumbbell',   'Legend'),
('Guillotine Press',             'Chest', 'Barbell',    'Legend'),
('Barbell Floor Press',          'Chest', 'Barbell',    'Legend'),
('Ring Push-Up',                 'Chest', 'Bodyweight', 'Legend'),
('Hex Press',                    'Chest', 'Dumbbell',   'Legend'),

-- ═══════════════════════════════════════
-- BACK
-- ═══════════════════════════════════════
-- Beginner
('Lat Pulldown',                 'Back', 'Cable',      'Beginner'),
('Seated Cable Row',             'Back', 'Cable',      'Beginner'),
('Dumbbell Row',                 'Back', 'Dumbbell',   'Beginner'),
('Machine Row',                  'Back', 'Machine',    'Beginner'),
('Assisted Pull-Up',             'Back', 'Machine',    'Beginner'),
-- Intermediate
('Barbell Row',                  'Back', 'Barbell',    'Intermediate'),
('Pull-Up',                      'Back', 'Bodyweight', 'Intermediate'),
('T-Bar Row',                    'Back', 'Barbell',    'Intermediate'),
('Face Pull',                    'Back', 'Cable',      'Intermediate'),
('Straight-Arm Pulldown',        'Back', 'Cable',      'Intermediate'),
('Chin-Up',                      'Back', 'Bodyweight', 'Intermediate'),
('Cable Pullover',               'Back', 'Cable',      'Intermediate'),
-- Advanced
('Weighted Pull-Up',             'Back', 'Bodyweight', 'Advanced'),
('Pendlay Row',                  'Back', 'Barbell',    'Advanced'),
('Chest-Supported Dumbbell Row', 'Back', 'Dumbbell',   'Advanced'),
('Single-Arm Cable Row',         'Back', 'Cable',      'Advanced'),
-- Legend
('Meadows Row',                  'Back', 'Barbell',    'Legend'),
('Seal Row',                     'Back', 'Dumbbell',   'Legend'),
('Archer Pull-Up',               'Back', 'Bodyweight', 'Legend'),
('Dead Stop Barbell Row',        'Back', 'Barbell',    'Legend'),
('Kroc Row',                     'Back', 'Dumbbell',   'Legend'),

-- ═══════════════════════════════════════
-- SHOULDERS
-- ═══════════════════════════════════════
-- Beginner
('Dumbbell Shoulder Press',      'Shoulders', 'Dumbbell',   'Beginner'),
('Dumbbell Lateral Raise',       'Shoulders', 'Dumbbell',   'Beginner'),
('Machine Shoulder Press',       'Shoulders', 'Machine',    'Beginner'),
('Dumbbell Front Raise',         'Shoulders', 'Dumbbell',   'Beginner'),
-- Intermediate
('Overhead Press',               'Shoulders', 'Barbell',    'Intermediate'),
('Arnold Press',                 'Shoulders', 'Dumbbell',   'Intermediate'),
('Cable Lateral Raise',          'Shoulders', 'Cable',      'Intermediate'),
('Reverse Dumbbell Fly',         'Shoulders', 'Dumbbell',   'Intermediate'),
('Upright Row',                  'Shoulders', 'Barbell',    'Intermediate'),
('Dumbbell Rear Delt Fly',       'Shoulders', 'Dumbbell',   'Intermediate'),
-- Advanced
('Push Press',                   'Shoulders', 'Barbell',    'Advanced'),
('Single-Arm Dumbbell Press',    'Shoulders', 'Dumbbell',   'Advanced'),
('Behind-the-Neck Press',        'Shoulders', 'Barbell',    'Advanced'),
('Viking Press',                 'Shoulders', 'Barbell',    'Advanced'),
-- Legend
('Lu Raise',                     'Shoulders', 'Dumbbell',   'Legend'),
('Bradford Press',               'Shoulders', 'Barbell',    'Legend'),
('Scott Press',                  'Shoulders', 'Dumbbell',   'Legend'),
('Handstand Push-Up',            'Shoulders', 'Bodyweight', 'Legend'),
('Javelin Press',                'Shoulders', 'Barbell',    'Legend'),

-- ═══════════════════════════════════════
-- TRICEPS
-- ═══════════════════════════════════════
-- Beginner
('Tricep Pushdown',              'Triceps', 'Cable',      'Beginner'),
('Overhead Dumbbell Extension',  'Triceps', 'Dumbbell',   'Beginner'),
('Tricep Dip Machine',           'Triceps', 'Machine',    'Beginner'),
('Diamond Push-Up',              'Triceps', 'Bodyweight', 'Beginner'),
-- Intermediate
('Skull Crusher',                'Triceps', 'Barbell',    'Intermediate'),
('Cable Overhead Extension',     'Triceps', 'Cable',      'Intermediate'),
('Dumbbell Kickback',            'Triceps', 'Dumbbell',   'Intermediate'),
('Close-Grip Bench Press',       'Triceps', 'Barbell',    'Intermediate'),
('Rope Pushdown',                'Triceps', 'Cable',      'Intermediate'),
-- Advanced
('Weighted Bench Dip',           'Triceps', 'Bodyweight', 'Advanced'),
('Single-Arm Tricep Pushdown',   'Triceps', 'Cable',      'Advanced'),
('Tate Press',                   'Triceps', 'Dumbbell',   'Advanced'),
-- Legend
('JM Press',                     'Triceps', 'Barbell',    'Legend'),
('California Press',             'Triceps', 'Barbell',    'Legend'),
('Tiger Bend Push-Up',           'Triceps', 'Bodyweight', 'Legend'),

-- ═══════════════════════════════════════
-- BICEPS
-- ═══════════════════════════════════════
-- Beginner
('Dumbbell Curl',                'Biceps', 'Dumbbell',   'Beginner'),
('Hammer Curl',                  'Biceps', 'Dumbbell',   'Beginner'),
('Cable Curl',                   'Biceps', 'Cable',      'Beginner'),
('Machine Preacher Curl',        'Biceps', 'Machine',    'Beginner'),
-- Intermediate
('Barbell Curl',                 'Biceps', 'Barbell',    'Intermediate'),
('Preacher Curl',                'Biceps', 'Dumbbell',   'Intermediate'),
('Incline Dumbbell Curl',        'Biceps', 'Dumbbell',   'Intermediate'),
('Concentration Curl',           'Biceps', 'Dumbbell',   'Intermediate'),
('EZ-Bar Curl',                  'Biceps', 'Barbell',    'Intermediate'),
-- Advanced
('Spider Curl',                  'Biceps', 'Dumbbell',   'Advanced'),
('Drag Curl',                    'Biceps', 'Barbell',    'Advanced'),
('Bayesian Cable Curl',          'Biceps', 'Cable',      'Advanced'),
-- Legend
('Zottman Curl',                 'Biceps', 'Dumbbell',   'Legend'),
('Waiter Curl',                  'Biceps', 'Dumbbell',   'Legend'),
('Crucifix Curl',                'Biceps', 'Cable',      'Legend'),

-- ═══════════════════════════════════════
-- QUADRICEPS
-- ═══════════════════════════════════════
-- Beginner
('Bodyweight Squat',             'Quadriceps', 'Bodyweight', 'Beginner'),
('Leg Press',                    'Quadriceps', 'Machine',    'Beginner'),
('Leg Extension',                'Quadriceps', 'Machine',    'Beginner'),
('Goblet Squat',                 'Quadriceps', 'Dumbbell',   'Beginner'),
-- Intermediate
('Barbell Back Squat',           'Quadriceps', 'Barbell',    'Intermediate'),
('Front Squat',                  'Quadriceps', 'Barbell',    'Intermediate'),
('Walking Lunge',                'Quadriceps', 'Dumbbell',   'Intermediate'),
('Bulgarian Split Squat',        'Quadriceps', 'Dumbbell',   'Intermediate'),
('Hack Squat Machine',           'Quadriceps', 'Machine',    'Intermediate'),
('Smith Machine Squat',          'Quadriceps', 'Machine',    'Intermediate'),
-- Advanced
('Pause Squat',                  'Quadriceps', 'Barbell',    'Advanced'),
('Single-Leg Leg Press',         'Quadriceps', 'Machine',    'Advanced'),
('Box Squat',                    'Quadriceps', 'Barbell',    'Advanced'),
('Barbell Lunge',                'Quadriceps', 'Barbell',    'Advanced'),
-- Legend
('Sissy Squat',                  'Quadriceps', 'Bodyweight', 'Legend'),
('Zercher Squat',                'Quadriceps', 'Barbell',    'Legend'),
('Jefferson Squat',              'Quadriceps', 'Barbell',    'Legend'),

-- ═══════════════════════════════════════
-- HAMSTRINGS
-- ═══════════════════════════════════════
-- Beginner
('Lying Leg Curl',               'Hamstrings', 'Machine',    'Beginner'),
('Seated Leg Curl',              'Hamstrings', 'Machine',    'Beginner'),
('Dumbbell Romanian Deadlift',   'Hamstrings', 'Dumbbell',   'Beginner'),
-- Intermediate
('Barbell Romanian Deadlift',    'Hamstrings', 'Barbell',    'Intermediate'),
('Stiff-Leg Deadlift',           'Hamstrings', 'Barbell',    'Intermediate'),
('Good Morning',                 'Hamstrings', 'Barbell',    'Intermediate'),
('Kettlebell Swing',             'Hamstrings', 'Dumbbell',   'Intermediate'),
-- Advanced
('Nordic Curl',                  'Hamstrings', 'Bodyweight', 'Advanced'),
('Single-Leg Romanian Deadlift', 'Hamstrings', 'Dumbbell',   'Advanced'),
('Sumo Deadlift',                'Hamstrings', 'Barbell',    'Advanced'),
-- Legend
('Glute Ham Raise',              'Hamstrings', 'Bodyweight', 'Legend'),
('Snatch-Grip Romanian Deadlift','Hamstrings', 'Barbell',    'Legend'),
('Inverse Leg Curl',             'Hamstrings', 'Bodyweight', 'Legend'),

-- ═══════════════════════════════════════
-- GLUTES
-- ═══════════════════════════════════════
-- Beginner
('Glute Bridge',                 'Glutes', 'Bodyweight', 'Beginner'),
('Cable Kickback',               'Glutes', 'Cable',      'Beginner'),
('Dumbbell Step-Up',             'Glutes', 'Dumbbell',   'Beginner'),
('Bodyweight Hip Thrust',        'Glutes', 'Bodyweight', 'Beginner'),
-- Intermediate
('Barbell Hip Thrust',           'Glutes', 'Barbell',    'Intermediate'),
('Sumo Dumbbell Squat',          'Glutes', 'Dumbbell',   'Intermediate'),
('Cable Pull Through',           'Glutes', 'Cable',      'Intermediate'),
('Curtsy Lunge',                 'Glutes', 'Dumbbell',   'Intermediate'),
-- Advanced
('Single-Leg Hip Thrust',        'Glutes', 'Barbell',    'Advanced'),
('Deficit Reverse Lunge',        'Glutes', 'Dumbbell',   'Advanced'),
('Frog Pump',                    'Glutes', 'Bodyweight', 'Advanced'),
-- Legend
('B-Stance Hip Thrust',          'Glutes', 'Barbell',    'Legend'),
('Sprinter Lunge',               'Glutes', 'Dumbbell',   'Legend'),
('Banded Barbell Hip Thrust',    'Glutes', 'Barbell',    'Legend'),

-- ═══════════════════════════════════════
-- CALVES
-- ═══════════════════════════════════════
-- Beginner
('Standing Calf Raise Machine',  'Calves', 'Machine',    'Beginner'),
('Seated Calf Raise',            'Calves', 'Machine',    'Beginner'),
('Bodyweight Calf Raise',        'Calves', 'Bodyweight', 'Beginner'),
-- Intermediate
('Dumbbell Calf Raise',          'Calves', 'Dumbbell',   'Intermediate'),
('Leg Press Calf Raise',         'Calves', 'Machine',    'Intermediate'),
('Smith Machine Calf Raise',     'Calves', 'Machine',    'Intermediate'),
-- Advanced
('Single-Leg Calf Raise',        'Calves', 'Dumbbell',   'Advanced'),
('Donkey Calf Raise',            'Calves', 'Machine',    'Advanced'),
-- Legend
('Deficit Calf Raise',           'Calves', 'Dumbbell',   'Legend'),
('Tibia Raise',                  'Calves', 'Bodyweight', 'Legend'),

-- ═══════════════════════════════════════
-- LEGS (Compound)
-- ═══════════════════════════════════════
-- Beginner
('Dumbbell Lunge',               'Legs', 'Dumbbell',   'Beginner'),
('Wall Sit',                     'Legs', 'Bodyweight', 'Beginner'),
-- Intermediate
('Conventional Deadlift',        'Legs', 'Barbell',    'Intermediate'),
('Trap Bar Deadlift',            'Legs', 'Barbell',    'Intermediate'),
('Dumbbell Thruster',            'Legs', 'Dumbbell',   'Intermediate'),
-- Advanced
('Power Clean',                  'Legs', 'Barbell',    'Advanced'),
('Barbell Thruster',             'Legs', 'Barbell',    'Advanced'),
-- Legend
('Pistol Squat',                 'Legs', 'Bodyweight', 'Legend'),
('Cossack Squat',                'Legs', 'Bodyweight', 'Legend'),
('Clean and Jerk',               'Legs', 'Barbell',    'Legend'),

-- ═══════════════════════════════════════
-- CORE / ABS
-- ═══════════════════════════════════════
-- Beginner
('Plank',                        'Core', 'Bodyweight', 'Beginner'),
('Crunch',                       'Core', 'Bodyweight', 'Beginner'),
('Dead Bug',                     'Core', 'Bodyweight', 'Beginner'),
('Mountain Climber',             'Core', 'Bodyweight', 'Beginner'),
('Forearm Plank',                'Abs',  'Bodyweight', 'Beginner'),
-- Intermediate
('Hanging Leg Raise',            'Core', 'Bodyweight', 'Intermediate'),
('Cable Crunch',                 'Core', 'Cable',      'Intermediate'),
('Ab Rollout',                   'Core', 'Bodyweight', 'Intermediate'),
('Russian Twist',                'Core', 'Dumbbell',   'Intermediate'),
('Bicycle Crunch',               'Core', 'Bodyweight', 'Intermediate'),
('Hanging Knee Raise',           'Core', 'Bodyweight', 'Intermediate'),
-- Advanced
('Dragon Flag',                  'Core', 'Bodyweight', 'Advanced'),
('Pallof Press',                 'Core', 'Cable',      'Advanced'),
('L-Sit Hold',                   'Core', 'Bodyweight', 'Advanced'),
('Weighted Hanging Leg Raise',   'Core', 'Bodyweight', 'Advanced'),
-- Legend
('Standing Ab Wheel Rollout',    'Core', 'Bodyweight', 'Legend'),
('Windshield Wiper',             'Core', 'Bodyweight', 'Legend'),
('Human Flag Hold',              'Core', 'Bodyweight', 'Legend'),

-- Abs aliases (same muscle, different tag for engine compatibility)
('Sit-Up',                       'Abs', 'Bodyweight', 'Beginner'),
('Flutter Kick',                 'Abs', 'Bodyweight', 'Beginner'),
('Toe Touch Crunch',             'Abs', 'Bodyweight', 'Intermediate'),
('Cable Woodchop',               'Abs', 'Cable',      'Intermediate'),
('V-Up',                         'Abs', 'Bodyweight', 'Advanced'),
('Toes to Bar',                  'Abs', 'Bodyweight', 'Legend')

ON CONFLICT (name) DO NOTHING;
