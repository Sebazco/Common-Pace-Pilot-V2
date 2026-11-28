// Common Pace pilot: shared sample data for testers.
// 5 sample athletes and 5 sample campaigns. Names in [brackets] are placeholders, not real people or businesses.
// Photos are free Unsplash photos (see README for credits), loaded from images.unsplash.com.
// Deals a tester makes are saved only in their own browser (localStorage key "cpDeals").
(function () {
  var photo = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=70'; };

  var athletes = [
    {
      id: 'maya', name: '[Maya R.]', bib: '0147', sport: 'Running', findSport: 'Run', city: '[Neighborhood A], [City]', area: '[Neighborhood A]',
      followers: '2.4k', style: 'Gear reviews', fit: [3, 3, 3, 2], peaks: [0.2, 0.35, 0.6, 0.9], findRace: 'cm', findGoal: 'Sub-4:00',
      photo: photo('1518214598173-1666bc921d66'), photoAlt: 'A runner on a hilltop trail, seen from a distance',
      head: 'Back-of-the-pack marathoner, front-of-the-pack optimist.',
      bio: 'I review every shoe I train in, good and bad, and I film the long runs nobody else shows. Two years ago I broke my foot. Now I am chasing the race my dad ran.',
      tone: ['Funny', 'Honest'],
      apart: [{ t: 'Comeback from injury', d: 'Broke my foot in 2024. Racing again by spring 2025.' }, { t: 'Races in a cape', d: "My dad's old superhero cape. He got me into running." }],
      moments: [{ y: '2019', l: "Couldn't run a mile" }, { y: '2024', l: 'Broke my foot three weeks before my first marathon' }, { y: '2026', l: 'Chasing sub-4 at the race my dad ran' }],
      interests: ['Gear reviews', 'Recovery'],
      results: [{ name: 'Fall 10K', date: '2026-09-14', result: '51:42' }, { name: 'City Half Marathon', date: '2026-10-04', result: '1:52:10' }],
      races: [{ name: 'City Marathon', date: '2026-11-23', goal: 'Sub-4:00', why: 'My dad ran City Marathon in 1994 in 4:02. I want to beat his time.' }, { name: 'Spring Trail 50K', date: '2027-04-10', goal: 'First ultra', why: 'I want to find out what is past 26.2.' }],
      offer: { title: 'Sub-4:00 at City Marathon', goal: 'Sub-4:00', race: 'City Marathon', dateText: 'Nov 23', weeks: '2 weeks out', stations: [['Training check-in video featuring your product', 'Nov 12'], ['Honest gear notes from a long run', 'Nov 16'], ['Race-week story', 'Nov 19'], ['Race-day post with official result', 'Nov 23']] }
    },
    {
      id: 'dee', name: '[Dee K.]', bib: '0212', sport: 'Running', findSport: 'Run', city: '[Neighborhood B], [City]', area: '[Neighborhood B]',
      followers: '1.1k', style: 'First-timers', fit: [3, 2, 3, 3], peaks: [0.3, 0.6], findRace: 'cm', findGoal: 'First marathon finish',
      photo: photo('1486218119243-13883505764c'), photoAlt: 'A runner on an open road beside a grass field',
      head: 'Parent of three, training for my first marathon one stroller mile at a time.',
      bio: 'I post the real version of training with kids: 5 a.m. runs, school-run strides and what we eat on long-run Sundays. Most of my followers are parents who are just getting started.',
      tone: ['Honest', 'Calm'],
      apart: [{ t: 'Parent runner', d: 'Three kids under ten. Long runs happen before anyone wakes up.' }],
      moments: [{ y: '2022', l: 'Ran my first 5K pushing a double stroller' }, { y: '2025', l: 'First half marathon, with the kids at mile 12' }, { y: '2026', l: 'Training for my first marathon' }],
      interests: ['Nutrition', 'Local clubs'],
      results: [{ name: 'Fall 10K', date: '2026-09-14', result: '58:20' }],
      races: [{ name: 'City Marathon', date: '2026-11-23', goal: 'First marathon finish', why: 'I want my kids to see me finish something hard.' }],
      offer: { title: 'First marathon finish at City Marathon', goal: 'Finish', race: 'City Marathon', dateText: 'Nov 23', weeks: '2 weeks out', stations: [['Family long-run Sunday story featuring your product', 'Nov 15'], ['What we eat the week before', 'Nov 18'], ['Race-week story', 'Nov 20'], ['Finish-line post with official result', 'Nov 23']] }
    },
    {
      id: 'sam', name: '[Sam O.]', bib: '0605', sport: 'Running', findSport: 'Run', city: '[Neighborhood C], [City]', area: '[Neighborhood C]',
      followers: '12k', style: 'Storytellers', fit: [2, 3, 3, 2], peaks: [0.15, 0.4, 0.6], findRace: 'jh', findGoal: 'Sub-1:45 half',
      photo: photo('1759674804375-3d0c038a0a6a'), photoAlt: 'Runners in a race, blurred with motion',
      head: 'Started running at 42. Getting faster at 47.',
      bio: 'I make short films about training after 40: the data, the recovery days and the races. My audience is mostly runners over 35 who want to keep improving.',
      tone: ['Inspiring', 'Nerdy about data'],
      apart: [{ t: 'Started after 40', d: 'First race at 42. Five years later, still setting personal bests.' }],
      moments: [{ y: '2021', l: 'First 5K at 42' }, { y: '2024', l: 'First marathon, 4:12' }, { y: '2026', l: 'Chasing my fastest half yet' }],
      interests: ['Coaching', 'Recovery'],
      results: [{ name: 'Fall 10K', date: '2026-09-14', result: '47:55' }, { name: 'City Half Marathon', date: '2026-10-04', result: '1:48:30' }],
      races: [{ name: 'Jingle Half', date: '2026-12-13', goal: 'Sub-1:45', why: 'I ran my first race at 42. At 47 I want my fastest half.' }],
      offer: { title: 'Sub-1:45 at Jingle Half', goal: 'Sub-1:45', race: 'Jingle Half', dateText: 'Dec 13', weeks: '5 weeks out', stations: [['Training film featuring your product', 'Nov 22'], ['Recovery-day routine', 'Dec 1'], ['Race-week story', 'Dec 10'], ['Race-day post with official result', 'Dec 13']] }
    },
    {
      id: 'ana', name: '[Ana P.]', bib: '0094', sport: 'Running', findSport: 'Run', city: '[Neighborhood A], [City]', area: '[Neighborhood A]',
      followers: '640', style: 'First-timers', fit: [2, 3, 3, 3], peaks: [0.5, 0.62], findRace: 'tt', findGoal: 'Pace the 30-minute group',
      photo: photo('1552674605-db6ffd4facb5'), photoAlt: 'Three runners in silhouette on a road at sunset',
      head: 'Run club captain. I get beginners to their first finish line.',
      bio: 'I lead a Saturday run club of about 40 people, most of them new to running. I post our routes, our wins and the snacks after. Small audience, very local, very loyal.',
      tone: ['Funny', 'Inspiring'],
      apart: [{ t: 'Run club captain', d: 'I run a Saturday club of about 40 runners, most of them beginners.' }],
      moments: [{ y: '2020', l: 'Started running alone in lockdown' }, { y: '2023', l: 'Started a Saturday run club with five friends' }, { y: '2026', l: 'Our club has 40 regulars' }],
      interests: ['Local clubs', 'Coaching'],
      results: [{ name: 'Fall 10K', date: '2026-09-14', result: '55:10' }],
      races: [{ name: 'Turkey Trot 5K', date: '2026-11-26', goal: 'Pace the 30-minute group', why: 'Half our club is racing their first 5K. I will get them there.' }],
      offer: { title: 'Pacing the 30-minute group at Turkey Trot 5K', goal: 'Group under 30:00', race: 'Turkey Trot 5K', dateText: 'Nov 26', weeks: '2 weeks out', stations: [['Club run featuring your product', 'Nov 14'], ['Beginner tips story', 'Nov 18'], ['Race-week club meetup', 'Nov 22'], ['Race-day post with official results', 'Nov 26']] }
    },
    {
      id: 'jo', name: '[Jo T.]', bib: '0451', sport: 'Trail', findSport: 'Trail', city: '[Neighborhood E], [City]', area: '[Neighborhood E]',
      followers: '3.2k', style: 'Storytellers', fit: [3, 2, 2, 3], peaks: [0.4, 0.95], findRace: 'sm', findGoal: 'First ultra finish',
      photo: photo('1594882645126-14020914d58d'), photoAlt: 'A runner in silhouette on a rocky trail against a low sun',
      head: 'Four years sober. Trails gave me my mornings back.',
      bio: 'I film long days on the trail and talk openly about recovery, both kinds. I am training for my first ultra this spring.',
      tone: ['Honest', 'Gritty'],
      apart: [{ t: 'Sober and running', d: 'Four years sober. Running is how I start every day.' }],
      moments: [{ y: '2022', l: 'Got sober and went for my first run' }, { y: '2024', l: 'First trail half marathon' }, { y: '2027', l: 'First ultra, Spring Trail 50K' }],
      interests: ['Recovery', 'Travel races'],
      results: [{ name: 'Fall Trail Half', date: '2026-10-18', result: '2:21:05' }],
      races: [{ name: 'Winter Trail 30K', date: '2027-02-07', goal: 'Finish strong', why: 'A tune-up before the big one.' }, { name: 'Spring Trail 50K', date: '2027-04-10', goal: 'First ultra finish', why: 'Four years sober. Running gave me my mornings back.' }],
      offer: { title: 'First ultra finish at Spring Trail 50K', goal: 'Finish before the cutoff', race: 'Spring Trail 50K', dateText: 'Apr 10', weeks: '22 weeks out', stations: [['Long-run film featuring your product', 'Jan 10'], ['Trail gear notes', 'Mar 28'], ['Race-day story', 'Apr 10'], ['Finish-line post with official result', 'Apr 11']] }
    }
  ];

  var std = [
    { k: 'Payment', v: 'Handled outside Common Pace for now' },
    { k: 'Disclosure', v: 'Label each post as a paid partnership' },
    { k: 'Cancellation', v: 'Either side can cancel before work starts. After that, both agree in writing on what is owed.' },
    { k: 'If something goes wrong', v: 'Use Report a problem. Common Pace is not a party to the deal, but reviews every report.' }
  ];

  var campaigns = [
    { id: 1, biz: '[Local running store]', bizLocation: '[Neighborhood A], [City, State]', title: 'Fall long-run series: honest shoe reviews', sports: ['Running', 'Trail'], comp: 'Product + cash', compKeys: ['Cash', 'Product'], compDetail: '$300 plus one pair of shoes', location: '[City, State]', due: 'Dec 20', deliver: '2 videos, 3 stories', usage: 'Store may repost for 90 days', match: 'Strong',
      photo: photo('1590333748338-d629e4564ad9'), photoAlt: 'Runners on an asphalt road in daylight',
      reasons: [{ k: 'Content fit', v: 'Strong. Gear reviews on your profile.' }, { k: 'Audience fit', v: 'Strong. Recreational runners.' }, { k: 'Location fit', v: 'Strong. Same city.' }, { k: 'Timing fit', v: 'Runs through your marathon build.' }],
      items: [{ name: 'Video 1: first impressions', due: 'Dec 6' }, { name: 'Story set 1', due: 'Dec 8' }, { name: 'Story set 2', due: 'Dec 14' }, { name: 'Video 2: 40-mile review', due: 'Dec 20' }] },
    { id: 2, biz: '[Recovery studio]', bizLocation: '[Neighborhood B], [City, State]', title: 'Marathon recovery week', sports: ['Running'], comp: 'Product', compKeys: ['Product'], compDetail: 'Three recovery sessions (about $180 value)', location: '[City, State]', due: 'Dec 5', deliver: '1 video, 2 stories', usage: 'Studio may repost for 60 days', match: 'Good',
      photo: photo('1519824145371-296894a0daa9'), photoAlt: 'A massage therapist working on a client’s back',
      reasons: [{ k: 'Content fit', v: 'Good. Recovery posts on your profile.' }, { k: 'Audience fit', v: 'Good. Marathon training audience.' }, { k: 'Location fit', v: 'Strong. Same city.' }, { k: 'Timing fit', v: 'Starts the week after your race.' }],
      items: [{ name: 'Session 1 story', due: 'Nov 26' }, { name: 'Recovery video', due: 'Dec 1' }, { name: 'Session 3 story', due: 'Dec 5' }] },
    { id: 3, biz: '[Sports nutrition company]', bizLocation: '[City, State] \u00b7 Ships nationwide', title: 'Race-week fueling diary', sports: ['Running', 'Triathlon'], comp: 'Cash + product', compKeys: ['Cash', 'Product'], compDetail: '$200 plus a month of fuel', location: 'Remote', due: 'Jan 15', deliver: '4 stories, 1 post', usage: 'Company may repost for 30 days', match: 'Good',
      photo: photo('1519703936-c4a3b3eb88e4'), photoAlt: 'Black and white photo of runners in a marathon',
      reasons: [{ k: 'Content fit', v: 'Good. Race recaps on your profile.' }, { k: 'Audience fit', v: 'Good. Endurance audience.' }, { k: 'Location fit', v: 'Not location-specific.' }, { k: 'Timing fit', v: 'Fits your next race week.' }],
      items: [{ name: 'Story: what I eat 3 days out', due: 'Dec 10' }, { name: 'Story: race-morning breakfast', due: 'Dec 13' }, { name: 'Story: mid-race fueling', due: 'Dec 13' }, { name: 'Story: recovery meal', due: 'Dec 14' }, { name: 'Post: full fueling recap', due: 'Jan 15' }] },
    { id: 4, biz: '[Neighborhood coffee shop]', bizLocation: '[Neighborhood A], [City, State]', title: 'Saturday run club host', sports: ['Running'], comp: 'Cash', compKeys: ['Cash'], compDetail: '$100 a month plus coffee for the club', location: '[Neighborhood A], [City]', due: 'Feb 28', deliver: '4 group runs, 1 post a month', usage: 'Shop may repost for 30 days', match: 'Good',
      photo: photo('1495474472287-4d71bcdd2085'), photoAlt: 'Three people holding coffee cups',
      reasons: [{ k: 'Content fit', v: 'Good. Community posts on your profile.' }, { k: 'Audience fit', v: 'Strong. Local runners.' }, { k: 'Location fit', v: 'Strong. Same neighborhood.' }, { k: 'Timing fit', v: 'Saturdays, December to February.' }],
      items: [{ name: 'December club run from the shop', due: 'Dec 13' }, { name: 'December post', due: 'Dec 31' }, { name: 'January club run from the shop', due: 'Jan 10' }, { name: 'January post', due: 'Jan 31' }] },
    { id: 5, biz: '[Trail shoe company]', bizLocation: '[City, State] \u00b7 Ships nationwide', title: 'Winter trail test', sports: ['Trail'], comp: 'Product + cash', compKeys: ['Cash', 'Product'], compDetail: '$250 plus one pair of trail shoes', location: 'Remote', due: 'Feb 28', deliver: '1 review video, race-day post', usage: 'Company may repost for 90 days', match: 'Fair',
      photo: photo('1530143311094-34d807799e8f'), photoAlt: 'A runner on a mountain trail',
      reasons: [{ k: 'Content fit', v: 'Fair. Few trail posts yet.' }, { k: 'Audience fit', v: 'Fair. Trail overlap unknown.' }, { k: 'Location fit', v: 'Not location-specific.' }, { k: 'Timing fit', v: 'Winter trail season.' }],
      items: [{ name: 'First-run impressions story', due: 'Jan 10' }, { name: 'Review video after 50 miles', due: 'Feb 7' }, { name: 'Race-day post', due: 'Feb 28' }] }
  ];
  campaigns.forEach(function (c) {
    c.initial = c.biz.replace(/[\[\]]/g, '').trim().charAt(0).toUpperCase();
    c.where = c.location === 'Remote' ? 'Remote, any city' : 'In person, ' + c.location;
    c.terms = [{ k: 'Compensation', v: c.compDetail }, { k: 'Deliverables', v: c.deliver }, { k: 'Deadline', v: c.due }, { k: 'Usage rights', v: c.usage }].concat(std);
  });

  var KEY = 'cpDeals';
  var read = function () { try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  window.CP_DATA = {
    athletes: athletes,
    athlete: function (id) { for (var i = 0; i < athletes.length; i++) if (athletes[i].id === id) return athletes[i]; return null; },
    campaigns: campaigns,
    campaign: function (id) { for (var i = 0; i < campaigns.length; i++) if (String(campaigns[i].id) === String(id)) return campaigns[i]; return null; },
    standardTerms: std,
    deals: read,
    addDeal: function (d) { var all = read(); d.key = 'd' + Date.now(); d.createdAt = Date.now(); all.unshift(d); try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} return d; }
  };
})();
